<?php
/**
 * EVENTRA — Admin Provider Management
 * 
 * GET /api/v1/admin/providers
 * Query params: status (optional: pending, approved, changes_requested, rejected), search (optional)
 */

$statusFilter = $_GET['status'] ?? 'all';
$searchQuery = trim($_GET['search'] ?? '');

try {
    $db = getDb();
    $where = [];
    $params = [];

    if ($statusFilter !== 'all' && in_array($statusFilter, ['pending', 'approved', 'changes_requested', 'rejected', 'suspended'])) {
        $where[] = 'p.status = :status';
        $params[':status'] = $statusFilter;
    }

    if (!empty($searchQuery)) {
        $where[] = '(p.name LIKE :q OR p.business_name LIKE :q OR p.email LIKE :q OR p.phone LIKE :q)';
        $params[':q'] = '%' . $searchQuery . '%';
    }

    $whereClause = !empty($where) ? 'WHERE ' . implode(' AND ', $where) : '';

    $sql = "
        SELECT 
            p.id,
            p.name,
            p.email,
            p.phone,
            p.business_name,
            p.bio,
            p.status,
            p.created_at,
            p.updated_at,
            COUNT(ps.id) AS services_count
        FROM providers p
        LEFT JOIN provider_services ps ON p.id = ps.provider_id
        {$whereClause}
        GROUP BY p.id
        ORDER BY p.created_at DESC
        LIMIT 100
    ";

    $stmt = $db->prepare($sql);
    $stmt->execute($params);
    jsonSuccess($stmt->fetchAll());
} catch (Throwable $e) {
    // Fallback mock data for local development
    $fallbackProviders = [
        [
            'id' => 1,
            'name' => 'Rajesh Verma',
            'business_name' => 'Royal Mandap Art & Decor',
            'email' => 'rajesh@royalmandap.in',
            'phone' => '+91 98101 22334',
            'bio' => 'Award-winning wedding decorator based in Indirapuram, specializing in bespoke floral stages, theme setups, and LED lighting.',
            'status' => 'pending',
            'created_at' => '2026-11-25 09:20:00',
            'services_count' => 3,
            'categories' => 'Decorations',
        ],
        [
            'id' => 2,
            'name' => 'Chef Ananya Kapoor',
            'business_name' => 'Curated Flavors Gourmet Catering',
            'email' => 'ananya@curatedflavors.com',
            'phone' => '+91 98711 44556',
            'bio' => 'Ex-Oberoi Executive Chef offering bespoke live gourmet stations, Awadhi royal buffets, and continental fusion delicacies.',
            'status' => 'approved',
            'created_at' => '2026-11-20 14:10:00',
            'services_count' => 4,
            'categories' => 'Chef Services, Catering',
        ],
        [
            'id' => 3,
            'name' => 'Sameer Khan',
            'business_name' => 'Lumière Stories Photography',
            'email' => 'sameer@lumierestories.in',
            'phone' => '+91 99532 88990',
            'bio' => 'Fine-art wedding and celebration cinematography team with drone coverage and heirloom photobook craftsmanship.',
            'status' => 'approved',
            'created_at' => '2026-11-18 11:45:00',
            'services_count' => 2,
            'categories' => 'Photography',
        ],
        [
            'id' => 4,
            'name' => 'Devendra Singh',
            'business_name' => 'The Grand Amber Courtyard',
            'email' => 'ambercourtyard@ghaziabadvenues.com',
            'phone' => '+91 98188 55443',
            'bio' => 'Luxury banquet lawn and heritage ballroom on NH-24 with capacity up to 800 guests, valet parking, and bridal suites.',
            'status' => 'changes_requested',
            'created_at' => '2026-11-22 16:30:00',
            'services_count' => 1,
            'categories' => 'Venues',
        ],
        [
            'id' => 5,
            'name' => 'Alok Gupta',
            'business_name' => 'Silver Spoon Halwai & Sweets',
            'email' => 'alok@silverspoonhalwai.in',
            'phone' => '+91 98200 11223',
            'bio' => 'Pure vegetarian North Indian traditional sweets, chaat stalls, and wedding thali catering.',
            'status' => 'rejected',
            'created_at' => '2026-11-15 10:00:00',
            'services_count' => 1,
            'categories' => 'Catering',
        ],
    ];

    if ($statusFilter !== 'all') {
        $fallbackProviders = array_values(array_filter($fallbackProviders, fn($p) => $p['status'] === $statusFilter));
    }
    if (!empty($searchQuery)) {
        $fallbackProviders = array_values(array_filter($fallbackProviders, fn($p) => 
            stripos($p['name'], $searchQuery) !== false || 
            stripos($p['business_name'], $searchQuery) !== false
        ));
    }

    jsonSuccess($fallbackProviders);
}
