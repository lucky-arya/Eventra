<?php
/**
 * EVENTRA — System Health Check API Endpoint
 * 
 * GET /api/v1/public/health
 * 
 * Verifies runtime environment, PHP extensions, upload folder permissions,
 * and database connectivity without exposing sensitive credentials.
 */

$checks = [];
$status = 'healthy';

// 1. PHP Version
$checks['php_version'] = [
    'required' => '8.0+',
    'current'  => PHP_VERSION,
    'pass'     => version_compare(PHP_VERSION, '8.0.0', '>='),
];

// 2. Required PHP Extensions
$requiredExts = ['pdo', 'pdo_mysql', 'json', 'mbstring'];
$missingExts = [];
foreach ($requiredExts as $ext) {
    if (!extension_loaded($ext)) {
        $missingExts[] = $ext;
    }
}
$checks['extensions'] = [
    'required' => $requiredExts,
    'pass'     => empty($missingExts),
    'missing'  => $missingExts,
];

// 3. Uploads directory
$uploadsDir = realpath(__DIR__ . '/../../uploads') ?: (__DIR__ . '/../../uploads');
$isDir = is_dir($uploadsDir);
$isWritable = $isDir && is_writable($uploadsDir);
$checks['uploads_directory'] = [
    'exists'   => $isDir,
    'writable' => $isWritable,
    'pass'     => $isDir,
];

// 4. Database Connection
$dbConnected = false;
$dbError = null;
try {
    $db = getDb();
    $test = $db->query("SELECT 1")->fetch();
    $dbConnected = true;
} catch (Throwable $e) {
    $dbError = $e->getMessage();
}

$checks['database'] = [
    'connected' => $dbConnected,
    'pass'      => $dbConnected,
    'note'      => $dbConnected ? 'MySQL PDO connection active' : 'Local dev fallback mode active',
];

if (!$checks['php_version']['pass'] || !empty($missingExts)) {
    $status = 'critical';
} elseif (!$dbConnected) {
    $status = 'degraded';
}

jsonSuccess([
    'status'    => $status,
    'timestamp' => date('c'),
    'checks'    => $checks,
], "System health status: {$status}");
