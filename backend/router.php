<?php
/**
 * EVENTRA — Local PHP Development Server Router
 * 
 * Usage: php -S localhost:8000 backend/router.php
 * 
 * Routes incoming API requests to backend/api/index.php while serving
 * static files (like uploaded images) if they exist.
 */

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Serve static uploaded files directly if requested
if (str_starts_with($path, '/uploads/')) {
    $filePath = __DIR__ . $path;
    if (file_exists($filePath) && !is_dir($filePath)) {
        return false; // Let PHP's built-in server serve the static file
    }
}

// Route all API requests to the index.php router
require_once __DIR__ . '/api/index.php';
