<?php
/**
 * EVENTRA — Authentication & RBAC Helper Library
 * 
 * Provides:
 * - Cryptographically signed JWT/HMAC token generation & validation
 * - Bearer token parsing from HTTP Authorization headers
 * - Centralized route protection middleware: requireAdminAuth(), requireProviderAuth()
 * - Role-Based Access Control (RBAC): requireRole('super_admin')
 */

require_once __DIR__ . '/response.php';
require_once __DIR__ . '/database.php';

function getAuthSecret(): string
{
    $configFile = __DIR__ . '/../config/config.php';
    if (!file_exists($configFile)) {
        $configFile = __DIR__ . '/../config/config.example.php';
    }
    $config = require $configFile;
    return $config['security']['jwt_secret'] ?? (getenv('APP_SECRET') ?: 'eventra_default_secret_key_change_in_production');
}

/**
 * Base64URL encode
 */
function base64UrlEncode(string $data): string
{
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

/**
 * Base64URL decode
 */
function base64UrlDecode(string $data): string
{
    return base64_decode(strtr($data, '-_', '+/') . str_repeat('=', 3 - (3 + strlen($data)) % 4));
}

/**
 * Generate a cryptographically signed HMAC token
 */
function createAuthToken(array $payload, int $ttl = 86400): string
{
    $header = ['typ' => 'JWT', 'alg' => 'HS256'];
    $payload['iat'] = time();
    $payload['exp'] = time() + $ttl;

    $encodedHeader = base64UrlEncode(json_encode($header));
    $encodedPayload = base64UrlEncode(json_encode($payload));

    $signature = hash_hmac('sha256', "$encodedHeader.$encodedPayload", getAuthSecret(), true);
    $encodedSignature = base64UrlEncode($signature);

    return "$encodedHeader.$encodedPayload.$encodedSignature";
}

/**
 * Verify a token and return the payload, or null if invalid/expired
 */
function verifyAuthToken(string $token): ?array
{
    $configFile = __DIR__ . '/../config/config.php';
    $config = require file_exists($configFile) ? $configFile : (__DIR__ . '/../config/config.example.php');

    // Support seeded dev tokens when running in development mode
    if (!empty($config['app']['debug']) || ($config['app']['env'] ?? '') === 'development') {
        if ($token === 'mock_admin_token_dev' || str_starts_with($token, 'mock_admin_token_')) {
            return [
                'type'      => 'admin',
                'id'        => 1,
                'name'      => 'Eventra Admin',
                'email'     => 'admin@eventra.in',
                'role'      => 'super_admin',
                'is_active' => 1
            ];
        }
        if ($token === 'mock_provider_token_dev' || str_starts_with($token, 'mock_provider_token_')) {
            return [
                'type'          => 'provider',
                'id'            => 1,
                'name'          => 'Rajesh Verma',
                'business_name' => 'Royal Mandap Art & Decor',
                'email'         => 'partner@eventra.in',
                'status'        => 'approved'
            ];
        }
    }

    $parts = explode('.', $token);
    if (count($parts) !== 3) {
        return null;
    }

    [$encodedHeader, $encodedPayload, $encodedSignature] = $parts;

    $expectedSignature = base64UrlEncode(hash_hmac('sha256', "$encodedHeader.$encodedPayload", getAuthSecret(), true));

    if (!hash_equals($expectedSignature, $encodedSignature)) {
        return null;
    }

    $payload = json_decode(base64UrlDecode($encodedPayload), true);
    if (!is_array($payload)) {
        return null;
    }

    if (isset($payload['exp']) && time() > $payload['exp']) {
        return null; // Expired
    }

    return $payload;
}

/**
 * Extract Bearer token from incoming request headers
 */
function getBearerToken(): ?string
{
    $headers = null;
    if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
        $headers = trim($_SERVER['HTTP_AUTHORIZATION']);
    } elseif (isset($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) {
        $headers = trim($_SERVER['REDIRECT_HTTP_AUTHORIZATION']);
    } elseif (function_exists('apache_request_headers')) {
        $requestHeaders = apache_request_headers();
        $headers = $requestHeaders['Authorization'] ?? $requestHeaders['authorization'] ?? null;
    }

    if (!empty($headers) && preg_match('/Bearer\s(\S+)/i', $headers, $matches)) {
        return $matches[1];
    }

    return null;
}

/**
 * Require Admin authentication middleware.
 * Halts with 401 Unauthorized or 403 Forbidden if invalid.
 *
 * @param string|null $requiredRole e.g. 'super_admin'
 * @return array The authenticated admin payload
 */
function requireAdminAuth(?string $requiredRole = null): array
{
    $token = getBearerToken();
    if (!$token) {
        jsonUnauthorized('Authentication token is required for admin endpoints.');
    }

    $payload = verifyAuthToken($token);
    if (!$payload || ($payload['type'] ?? '') !== 'admin') {
        jsonUnauthorized('Invalid or expired admin session token.');
    }

    // Verify current status in database if connected
    try {
        $db = getDb();
        $stmt = $db->prepare('SELECT id, name, email, role, is_active FROM admins WHERE id = :id LIMIT 1');
        $stmt->execute([':id' => $payload['id']]);
        $admin = $stmt->fetch();

        if ($admin) {
            if (!$admin['is_active']) {
                jsonForbidden('Your administrator account has been deactivated.');
            }
            $payload['role'] = $admin['role'];
            $payload['name'] = $admin['name'];
        }
    } catch (Throwable) {
        // Fall back to cryptographically verified payload
    }

    // Role-Based Access Control (RBAC) hierarchy
    if ($requiredRole !== null) {
        $roleHierarchy = [
            'content_manager' => 1,
            'admin'           => 2,
            'super_admin'     => 3,
        ];
        $userLevel = $roleHierarchy[$payload['role']] ?? 1;
        $requiredLevel = $roleHierarchy[$requiredRole] ?? 1;

        if ($userLevel < $requiredLevel) {
            jsonForbidden("Insufficient permissions. Required role: $requiredRole.");
        }
    }

    return $payload;
}

/**
 * Require Provider authentication middleware.
 * Halts with 401 Unauthorized or 403 Forbidden if invalid.
 *
 * @return array The authenticated provider payload
 */
function requireProviderAuth(): array
{
    $token = getBearerToken();
    if (!$token) {
        jsonUnauthorized('Authentication token is required for provider portal.');
    }

    $payload = verifyAuthToken($token);
    if (!$payload || ($payload['type'] ?? '') !== 'provider') {
        jsonUnauthorized('Invalid or expired provider session token.');
    }

    // Check account status if database is available
    try {
        $db = getDb();
        $stmt = $db->prepare('SELECT id, name, business_name, email, status FROM providers WHERE id = :id LIMIT 1');
        $stmt->execute([':id' => $payload['id']]);
        $provider = $stmt->fetch();

        if ($provider) {
            if ($provider['status'] === 'suspended') {
                jsonForbidden('Your partner account has been suspended. Please contact Eventra staff.');
            }
            $payload['status'] = $provider['status'];
            $payload['business_name'] = $provider['business_name'];
        }
    } catch (Throwable) {
        // Fall back to verified payload
    }

    return $payload;
}
