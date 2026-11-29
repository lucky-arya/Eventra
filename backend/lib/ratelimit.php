<?php
/**
 * EVENTRA — IP Rate Limiting Library
 * 
 * Protects public forms from spam and auth endpoints from brute-force attacks.
 * Uses a safe local file cache in backend/cache/ratelimit.
 */

require_once __DIR__ . '/response.php';

function getClientIp(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';

    // Safely parse proxy / Cloudflare headers if present
    if (!empty($_SERVER['HTTP_CF_CONNECTING_IP'])) {
        $ip = $_SERVER['HTTP_CF_CONNECTING_IP'];
    } elseif (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        $parts = explode(',', $_SERVER['HTTP_X_FORWARDED_FOR']);
        $ip = trim($parts[0]);
    }

    return filter_var($ip, FILTER_VALIDATE_IP) ? $ip : '127.0.0.1';
}

/**
 * Check rate limit for a specific action and IP.
 * Halts with 429 Too Many Requests if exceeded.
 *
 * @param string $action e.g. 'enquiry_submit', 'admin_login', 'provider_login'
 * @param int $maxRequests Max allowed hits in time window
 * @param int $windowSeconds Window in seconds (e.g. 3600 for 1 hour, 900 for 15 min)
 */
function checkRateLimit(string $action, int $maxRequests = 5, int $windowSeconds = 3600): void
{
    $ip = getClientIp();
    $cacheDir = __DIR__ . '/../cache/ratelimit';

    if (!is_dir($cacheDir)) {
        @mkdir($cacheDir, 0755, true);
    }

    $key = hash('sha256', $action . '_' . $ip);
    $filePath = $cacheDir . '/' . $key . '.json';
    $now = time();

    $timestamps = [];
    if (file_exists($filePath)) {
        $content = @file_get_contents($filePath);
        if ($content) {
            $decoded = json_decode($content, true);
            if (is_array($decoded)) {
                // Prune timestamps older than the active window
                $timestamps = array_values(array_filter($decoded, fn($ts) => ($now - $ts) < $windowSeconds));
            }
        }
    }

    if (count($timestamps) >= $maxRequests) {
        $oldest = min($timestamps);
        $retryAfter = max(1, $windowSeconds - ($now - $oldest));
        if (!headers_sent()) {
            header("Retry-After: $retryAfter");
            header("X-RateLimit-Limit: $maxRequests");
            header("X-RateLimit-Remaining: 0");
            header("X-RateLimit-Reset: " . ($oldest + $windowSeconds));
        }

        jsonRateLimited("Rate limit exceeded for this request. Please wait $retryAfter seconds before trying again.");
    }

    $timestamps[] = $now;
    @file_put_contents($filePath, json_encode($timestamps), LOCK_EX);

    if (!headers_sent()) {
        header("X-RateLimit-Limit: $maxRequests");
        header("X-RateLimit-Remaining: " . max(0, $maxRequests - count($timestamps)));
    }
}
