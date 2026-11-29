<?php
/**
 * EVENTRA — Database Healthcheck & Migration Runner (CLI)
 * 
 * Verifies PDO MySQL connectivity, table existence, row counts,
 * and seeds for local development and shared hosting deployment.
 * 
 * Usage: php database/verify_db.php [--migrate]
 */

echo "========================================================\n";
echo " EVENTRA — Database Healthcheck & Table Verification\n";
echo "========================================================\n\n";

require_once __DIR__ . '/../backend/lib/database.php';

$autoMigrate = in_array('--migrate', $argv ?? []);

try {
    $db = getDb();
    echo "[✓] Database Connection: SUCCESS\n";
    $version = $db->query("SELECT VERSION()")->fetchColumn();
    echo "[✓] MySQL Server Version: {$version}\n\n";
} catch (Throwable $e) {
    echo "[✗] Database Connection FAILED: " . $e->getMessage() . "\n";
    echo "Tip: Ensure MySQL is running and backend/config/config.php credentials match.\n";
    exit(1);
}

function runSqlStatements(PDO $db, string $filePath): void
{
    $sql = file_get_contents($filePath);
    // Remove multi-line comments
    $sql = preg_replace('!/\*.*?\*/!s', '', $sql);
    
    $lines = explode("\n", $sql);
    $currentQuery = '';

    foreach ($lines as $line) {
        $trimmed = trim($line);
        // Skip single line comments
        if (str_starts_with($trimmed, '--') || str_starts_with($trimmed, '#') || empty($trimmed)) {
            continue;
        }

        $currentQuery .= ' ' . $trimmed;

        if (str_ends_with($trimmed, ';')) {
            try {
                $db->exec($currentQuery);
            } catch (Throwable $e) {
                echo "[!] SQL Notice: " . $e->getMessage() . "\n";
            }
            $currentQuery = '';
        }
    }
}

if ($autoMigrate) {
    echo "[*] Applying schema migration 001_initial_schema.sql...\n";
    runSqlStatements($db, __DIR__ . '/migrations/001_initial_schema.sql');
    echo "[✓] Schema migration completed.\n";

    if (file_exists(__DIR__ . '/seeds/001_initial_seed.sql')) {
        echo "[*] Applying initial seed data 001_initial_seed.sql...\n";
        runSqlStatements($db, __DIR__ . '/seeds/001_initial_seed.sql');
        echo "[✓] Seed data migration completed.\n\n";
    }
}

$requiredTables = [
    'admins',
    'providers',
    'media',
    'service_categories',
    'services',
    'packages',
    'enquiries',
    'enquiry_services',
    'gallery_albums',
    'gallery_album_media',
    'provider_services',
    'site_settings',
    'enquiry_notes'
];

$existingTables = [];
$missingTables = [];

foreach ($requiredTables as $table) {
    try {
        $stmt = $db->query("SELECT COUNT(*) FROM `{$table}`");
        $count = $stmt->fetchColumn();
        $existingTables[$table] = $count;
    } catch (Throwable $e) {
        $missingTables[] = $table;
    }
}

echo "Database Tables Status:\n";
echo str_pad("Table Name", 25) . " | " . str_pad("Status", 10) . " | Row Count\n";
echo str_repeat("-", 50) . "\n";

foreach ($requiredTables as $table) {
    if (isset($existingTables[$table])) {
        echo str_pad($table, 25) . " | " . str_pad("EXISTS", 10) . " | " . $existingTables[$table] . "\n";
    } else {
        echo str_pad($table, 25) . " | " . str_pad("MISSING", 10) . " | 0\n";
    }
}

echo "\n";

if (!empty($missingTables)) {
    echo "[!] " . count($missingTables) . " required table(s) are missing.\n";
    echo "Tip: Run `php database/verify_db.php --migrate` to create and seed all missing tables.\n";
} else {
    echo "[✓] All 13 core schema tables are present and verified!\n";
}

echo "\n========================================================\n";
