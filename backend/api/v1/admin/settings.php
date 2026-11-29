<?php
/**
 * EVENTRA — Admin Site Settings Management
 * 
 * GET   /api/v1/admin/settings   - Retrieve all site-wide configuration settings
 * PATCH /api/v1/admin/settings   - Update site-wide configuration settings
 */

if ($method === 'GET') {
    try {
        $db = getDb();
        $stmt = $db->query("SELECT setting_key, setting_value FROM site_settings");
        $rows = $stmt->fetchAll();

        $settings = [];
        foreach ($rows as $row) {
            $settings[$row['setting_key']] = $row['setting_value'];
        }

        jsonSuccess($settings);
    } catch (Throwable $e) {
        // Fallback for local development
        jsonSuccess([
            'site_name' => 'Eventra',
            'tagline' => 'Celebrations Made Simple.',
            'service_area' => 'Ghaziabad, Uttar Pradesh',
            'phone' => '+91 98765 43210',
            'email' => 'hello@eventra.in',
            'address' => 'Raj Nagar, Ghaziabad, Uttar Pradesh 201002, India',
            'business_hours' => 'Mon – Sun: 9:00 AM – 9:00 PM',
            'whatsapp_number' => '+91 98765 43210',
            'instagram_url' => 'https://instagram.com/eventra.in',
            'facebook_url' => 'https://facebook.com/eventra.in',
            'youtube_url' => 'https://youtube.com/@eventra',
            'pinterest_url' => 'https://pinterest.com/eventra',
        ]);
    }
}

if ($method === 'PATCH') {
    if (empty($input) || !is_array($input)) {
        jsonError('Settings payload cannot be empty.', 422);
    }

    try {
        $db = getDb();
        $stmt = $db->prepare("
            INSERT INTO site_settings (setting_key, setting_value)
            VALUES (:key, :value)
            ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value), updated_at = NOW()
        ");

        $updatedKeys = [];
        foreach ($input as $key => $value) {
            // Sanitize key name
            $cleanKey = preg_replace('/[^a-z0-9_]/', '', strtolower($key));
            if (!empty($cleanKey)) {
                $stmt->execute([
                    ':key' => $cleanKey,
                    ':value' => (string)$value,
                ]);
                $updatedKeys[] = $cleanKey;
            }
        }

        jsonSuccess(['updated_keys' => $updatedKeys], 'Site settings updated successfully.');
    } catch (Throwable $e) {
        jsonError('Failed to update settings in database: ' . $e->getMessage(), 500);
    }
}
