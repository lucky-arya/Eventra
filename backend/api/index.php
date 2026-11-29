<?php
/**
 * EVENTRA — API Router
 * 
 * Single entry point for all /api/v1/* requests.
 * Routes are matched by HTTP method + path pattern.
 */

// Prevent direct access errors
error_reporting(E_ALL);
ini_set('display_errors', '0'); // Never show errors to client in production

// Load core libraries
require_once __DIR__ . '/../lib/database.php';
require_once __DIR__ . '/../lib/response.php';
require_once __DIR__ . '/../lib/validation.php';
require_once __DIR__ . '/../lib/auth.php';
require_once __DIR__ . '/../lib/ratelimit.php';

$configFile = __DIR__ . '/../config/config.php';
$config = require file_exists($configFile) ? $configFile : (__DIR__ . '/../config/config.example.php');

// ─── 1. Security & Hardened CORS Headers ────────────────────────────────
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('Referrer-Policy: strict-origin-when-cross-origin');
header('X-XSS-Protection: 1; mode=block');
header('Permissions-Policy: geolocation=(), microphone=(), camera=()');

$allowedOrigins = $config['security']['allowed_origins'] ?? ['http://localhost:5173'];
$httpOrigin = $_SERVER['HTTP_ORIGIN'] ?? '';

$originAllowed = in_array($httpOrigin, $allowedOrigins, true);
if (!$originAllowed && (!empty($config['app']['debug']) || ($config['app']['env'] ?? '') === 'development')) {
    // In dev, allow any localhost or 127.0.0.1 port
    if (preg_match('#^https?://(localhost|127\.0\.0\.1)(:\d+)?$#', $httpOrigin)) {
        $originAllowed = true;
    }
}

if ($originAllowed && !empty($httpOrigin)) {
    header("Access-Control-Allow-Origin: $httpOrigin");
    header('Access-Control-Allow-Credentials: true');
} else {
    header("Access-Control-Allow-Origin: " . ($allowedOrigins[0] ?? 'http://localhost:5173'));
}
header('Access-Control-Allow-Methods: GET, POST, PATCH, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Authorization, X-CSRF-Token, X-Requested-With');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

// Parse the request
$method = $_SERVER['REQUEST_METHOD'];
$uri = $_SERVER['REQUEST_URI'];

// Strip query string and /api/v1 prefix
$path = parse_url($uri, PHP_URL_PATH);
$path = preg_replace('#^/api/v1#', '', $path);
$path = rtrim($path, '/') ?: '/';

// Read JSON body for POST/PATCH/PUT
$input = [];
if (in_array($method, ['POST', 'PATCH', 'PUT'])) {
    $raw = file_get_contents('php://input');
    if (!empty($raw)) {
        $decoded = json_decode($raw, true);
        if (is_array($decoded)) {
            $input = $decoded;
        }
    }
    // Fallback to $_POST for multipart/form-data or form-urlencoded
    if (empty($input) && !empty($_POST)) {
        $input = $_POST;
    }
}

// ─── 2. Rate Limiting Middleware ─────────────────────────────────────────
// Rate limit public enquiry submissions
if ($method === 'POST' && $path === '/public/enquiries') {
    $enquiryLimit = $config['security']['rate_limit_enquiry'] ?? 10;
    checkRateLimit('enquiry_submit', $enquiryLimit, 3600);
}
// Rate limit login attempts to prevent brute-force attacks (5 attempts per 15 min)
elseif ($method === 'POST' && ($path === '/admin/auth/login' || $path === '/provider/auth/login')) {
    $loginLimit = $config['security']['rate_limit_login'] ?? 5;
    checkRateLimit('auth_login', $loginLimit, 900);
}
// Rate limit partner registrations (5 per hour)
elseif ($method === 'POST' && $path === '/provider/auth/register') {
    checkRateLimit('provider_register', 5, 3600);
}

// ─── 3. Centralized Route Authentication & RBAC Guards ───────────────────
$currentAdmin = null;
if (str_starts_with($path, '/admin/') && $path !== '/admin/auth/login') {
    // RBAC: Require 'super_admin' role for modifying core system settings
    $requiredRole = ($path === '/admin/settings' && in_array($method, ['PATCH', 'PUT', 'DELETE'])) ? 'super_admin' : null;
    $currentAdmin = requireAdminAuth($requiredRole);
}

$currentProvider = null;
if (str_starts_with($path, '/provider/') && !in_array($path, ['/provider/auth/login', '/provider/auth/register'])) {
    $currentProvider = requireProviderAuth();
}

$_AUTH_USER = $currentAdmin ?? $currentProvider;

// ─── Route definitions ──────────────────────────────────────────────────

// Public routes
if ($method === 'GET' && ($path === '/public/health' || $path === '/health')) {
    require __DIR__ . '/v1/public/health.php';
}
elseif ($method === 'GET' && $path === '/public/settings') {
    require __DIR__ . '/v1/public/settings.php';
}
elseif ($method === 'GET' && $path === '/public/categories') {
    require __DIR__ . '/v1/public/categories.php';
}
elseif ($method === 'GET' && $path === '/public/packages') {
    require __DIR__ . '/v1/public/packages.php';
}
elseif ($method === 'GET' && preg_match('#^/public/packages/([a-z0-9-]+)$#', $path, $m)) {
    $_ROUTE_PARAMS = ['slug' => $m[1]];
    require __DIR__ . '/v1/public/package-detail.php';
}
elseif ($method === 'GET' && $path === '/public/gallery/albums') {
    require __DIR__ . '/v1/public/gallery-albums.php';
}
elseif ($method === 'GET' && preg_match('#^/public/gallery/albums/([a-z0-9-]+)$#', $path, $m)) {
    $_ROUTE_PARAMS = ['slug' => $m[1]];
    require __DIR__ . '/v1/public/gallery-album-detail.php';
}
elseif ($method === 'POST' && $path === '/public/enquiries') {
    require __DIR__ . '/v1/public/enquiry-submit.php';
}
elseif ($method === 'GET' && preg_match('#^/public/enquiries/confirmation/([a-zA-Z0-9_-]+)$#', $path, $m)) {
    $_ROUTE_PARAMS = ['token' => $m[1]];
    require __DIR__ . '/v1/public/enquiry-confirmation.php';
}

// Admin routes (Milestone 8 & CMS)
elseif ($method === 'POST' && $path === '/admin/auth/login') {
    require __DIR__ . '/v1/admin/auth-login.php';
}
elseif ($method === 'GET' && $path === '/admin/auth/me') {
    require __DIR__ . '/v1/admin/auth-me.php';
}
elseif ($method === 'GET' && $path === '/admin/dashboard/stats') {
    require __DIR__ . '/v1/admin/dashboard-stats.php';
}
elseif ($method === 'GET' && $path === '/admin/enquiries') {
    require __DIR__ . '/v1/admin/enquiries.php';
}
elseif (in_array($method, ['GET', 'PATCH']) && preg_match('#^/admin/enquiries/([0-9]+)$#', $path, $m)) {
    $_ROUTE_PARAMS = ['id' => (int)$m[1]];
    require __DIR__ . '/v1/admin/enquiry-detail.php';
}
// Admin Packages CMS
elseif (in_array($method, ['GET', 'POST']) && $path === '/admin/packages') {
    require __DIR__ . '/v1/admin/packages.php';
}
elseif (in_array($method, ['GET', 'PATCH', 'DELETE']) && preg_match('#^/admin/packages/([0-9]+)$#', $path, $m)) {
    $_ROUTE_PARAMS = ['id' => (int)$m[1]];
    require __DIR__ . '/v1/admin/package-detail.php';
}
// Admin Gallery CMS
elseif (in_array($method, ['GET', 'POST']) && $path === '/admin/gallery/albums') {
    require __DIR__ . '/v1/admin/gallery-albums.php';
}
elseif (in_array($method, ['GET', 'PATCH', 'DELETE']) && preg_match('#^/admin/gallery/albums/([0-9]+)$#', $path, $m)) {
    $_ROUTE_PARAMS = ['id' => (int)$m[1]];
    require __DIR__ . '/v1/admin/gallery-album-detail.php';
}
// Admin Media Upload (Server-side photo/video pipeline)
elseif ($method === 'POST' && $path === '/admin/media/upload') {
    require __DIR__ . '/v1/admin/media-upload.php';
}
// Admin Provider Management & Approval
elseif ($method === 'GET' && $path === '/admin/providers') {
    require __DIR__ . '/v1/admin/providers.php';
}
elseif (in_array($method, ['GET', 'PATCH']) && preg_match('#^/admin/providers/([0-9]+)(?:/status)?$#', $path, $m)) {
    $_ROUTE_PARAMS = ['id' => (int)$m[1]];
    require __DIR__ . '/v1/admin/provider-detail.php';
}
// Admin Site Settings CMS
elseif (in_array($method, ['GET', 'PATCH']) && $path === '/admin/settings') {
    require __DIR__ . '/v1/admin/settings.php';
}
// Admin Categories & Services CMS
elseif ($method === 'GET' && $path === '/admin/categories') {
    require __DIR__ . '/v1/admin/categories.php';
}
elseif ($method === 'PATCH' && preg_match('#^/admin/categories/([0-9]+)$#', $path, $m)) {
    $_ROUTE_PARAMS = ['id' => (int)$m[1]];
    require __DIR__ . '/v1/admin/categories.php';
}

// Provider routes (Milestone 10)
elseif ($method === 'POST' && $path === '/provider/auth/register') {
    require __DIR__ . '/v1/provider/auth-register.php';
}
elseif ($method === 'POST' && $path === '/provider/auth/login') {
    require __DIR__ . '/v1/provider/auth-login.php';
}
elseif ($method === 'GET' && $path === '/provider/auth/me') {
    require __DIR__ . '/v1/provider/auth-me.php';
}
elseif ($method === 'GET' && $path === '/provider/dashboard') {
    require __DIR__ . '/v1/provider/dashboard.php';
}
elseif ($method === 'POST' && $path === '/provider/services') {
    require __DIR__ . '/v1/provider/services-create.php';
}

// 404 — no route matched
else {
    jsonNotFound('API endpoint not found.');
}

