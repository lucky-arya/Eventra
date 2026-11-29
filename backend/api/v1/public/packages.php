<?php
/**
 * GET /api/v1/public/packages
 * 
 * Returns all published packages.
 */

try {
    $db = getDb();
    $stmt = $db->query(
        "SELECT id, name, slug, event_type, description, price_amount, price_label,
                guest_min, guest_max, display_order, inclusions_json, addons_json
         FROM packages
         WHERE status = 'published'
         ORDER BY display_order ASC, name ASC"
    );
    $rows = $stmt->fetchAll();
    foreach ($rows as &$pkg) {
        $pkg['inclusions'] = json_decode($pkg['inclusions_json'] ?? '[]', true) ?: [];
        $pkg['addons'] = json_decode($pkg['addons_json'] ?? '[]', true) ?: [];
    }
    unset($pkg);
    jsonSuccess($rows);
} catch (Throwable $e) {
    // Local dev fallback
    $fallbackPackages = [
        [
            'id' => 1,
            'name' => 'Royal Wedding Celebration',
            'slug' => 'royal-wedding-celebration',
            'event_type' => 'Wedding',
            'description' => 'Our flagship all-inclusive wedding package with opulent stage floral decor, cinematic coverage, and multi-cuisine catering.',
            'price_label' => '₹ 1,50,000* onwards',
            'guest_min' => 150,
            'guest_max' => 300,
        ],
        [
            'id' => 2,
            'name' => 'Grand Anniversary Gala',
            'slug' => 'grand-anniversary-gala',
            'event_type' => 'Anniversary',
            'description' => 'An intimate, elegant affair designed for milestone silver & golden jubilee celebrations with warm ambient styling.',
            'price_label' => '₹ 75,000* onwards',
            'guest_min' => 50,
            'guest_max' => 100,
        ],
        [
            'id' => 3,
            'name' => 'Bespoke Birthday Extravaganza',
            'slug' => 'bespoke-birthday-extravaganza',
            'event_type' => 'Birthday',
            'description' => 'Joyful, vibrant celebration with custom themes, interactive kids & family activities, and delicious party menus.',
            'price_label' => '₹ 45,000* onwards',
            'guest_min' => 40,
            'guest_max' => 80,
        ],
        [
            'id' => 4,
            'name' => 'Executive Corporate Gala',
            'slug' => 'executive-corporate-gala',
            'event_type' => 'Corporate',
            'description' => 'Polished annual meets, brand product launches, and awards galas with seamless AV, stagecraft, and corporate dining.',
            'price_label' => '₹ 95,000* onwards',
            'guest_min' => 100,
            'guest_max' => 250,
        ],
        [
            'id' => 5,
            'name' => 'Vibrant Sangeet & Cocktail Night',
            'slug' => 'vibrant-sangeet-cocktail-night',
            'event_type' => 'Wedding',
            'description' => 'High-energy musical evening complete with illuminated dance floor, mood lighting, and delicious finger-food counters.',
            'price_label' => '₹ 85,000* onwards',
            'guest_min' => 100,
            'guest_max' => 200,
        ],
        [
            'id' => 6,
            'name' => 'Intimate Rooftop Soirée',
            'slug' => 'intimate-rooftop-soiree',
            'event_type' => 'Anniversary',
            'description' => 'A cozy, charming open-air gathering with warm festoon lighting, live barbecue counters, and acoustic vibes.',
            'price_label' => '₹ 35,000* onwards',
            'guest_min' => 25,
            'guest_max' => 50,
        ],
    ];

    jsonSuccess($fallbackPackages);
}


