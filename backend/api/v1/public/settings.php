<?php
/**
 * GET /api/v1/public/settings
 * 
 * Returns public-safe site settings only.
 * Never return secrets, admin credentials, or internal keys.
 */

$db = getDb();

$stmt = $db->query("SELECT setting_key, setting_value FROM site_settings");
$rows = $stmt->fetchAll();

$settings = [];
// Only expose these keys publicly
$publicKeys = [
    'site_name', 'tagline', 'whatsapp_number', 'phone', 'email',
    'address', 'service_area', 'business_hours',
    'instagram_url', 'facebook_url', 'youtube_url', 'pinterest_url',
];

foreach ($rows as $row) {
    if (in_array($row['setting_key'], $publicKeys, true)) {
        $settings[$row['setting_key']] = $row['setting_value'];
    }
}

jsonSuccess($settings);

