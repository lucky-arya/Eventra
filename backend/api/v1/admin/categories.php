<?php
/**
 * EVENTRA — Admin Service Categories Management
 * 
 * GET   /api/v1/admin/categories        - List categories with services count
 * PATCH /api/v1/admin/categories/:id    - Update category description, status, order
 */

$categoryId = $_ROUTE_PARAMS['id'] ?? null;

if ($method === 'GET') {
    try {
        $db = getDb();
        $stmt = $db->query("
            SELECT sc.id, sc.name, sc.slug, sc.short_description, sc.display_order, sc.status,
                   COUNT(s.id) AS services_count
            FROM service_categories sc
            LEFT JOIN services s ON sc.id = s.category_id
            GROUP BY sc.id
            ORDER BY sc.display_order ASC, sc.id ASC
        ");
        $categories = $stmt->fetchAll();
        jsonSuccess($categories);
    } catch (Throwable $e) {
        // Fallback for local development
        jsonSuccess([
            [
                'id' => 1,
                'name' => 'Decorations',
                'slug' => 'decorations',
                'short_description' => 'Transform spaces with opulent floral mandaps, crystal chandeliers, fairy light tunnels, and bespoke celebration themes.',
                'display_order' => 1,
                'status' => 'published',
                'services_count' => 6,
            ],
            [
                'id' => 2,
                'name' => 'Chef Services',
                'slug' => 'chef-services',
                'short_description' => 'Celebrity and master chefs crafting bespoke live cooking stations, royal Awadhi buffets, and artisan dining.',
                'display_order' => 2,
                'status' => 'published',
                'services_count' => 5,
            ],
            [
                'id' => 3,
                'name' => 'Photography',
                'slug' => 'photography',
                'short_description' => 'Candid editorial wedding portraiture, aerial drone cinematography, and heirloom family album creations.',
                'display_order' => 3,
                'status' => 'published',
                'services_count' => 4,
            ],
            [
                'id' => 4,
                'name' => 'Catering',
                'slug' => 'catering',
                'short_description' => 'Multi-cuisine feasts, artisan dessert grazing counters, live chaat stalls, and luxury tableware coordination.',
                'display_order' => 4,
                'status' => 'published',
                'services_count' => 5,
            ],
            [
                'id' => 5,
                'name' => 'Venues',
                'slug' => 'venues',
                'short_description' => 'Curated heritage banquets, open-air garden lawns, and ballroom destinations across Ghaziabad NCR.',
                'display_order' => 5,
                'status' => 'published',
                'services_count' => 4,
            ],
        ]);
    }
}

if ($method === 'PATCH') {
    if (!$categoryId) {
        jsonError('Category ID is required.', 400);
    }

    $shortDescription = trim($input['short_description'] ?? '');
    $status = in_array($input['status'] ?? '', ['published', 'draft']) ? $input['status'] : null;
    $displayOrder = isset($input['display_order']) ? (int)$input['display_order'] : null;

    $updates = [];
    $params = [':id' => $categoryId];

    if ($shortDescription !== '') {
        $updates[] = 'short_description = :short_description';
        $params[':short_description'] = $shortDescription;
    }
    if ($status !== null) {
        $updates[] = 'status = :status';
        $params[':status'] = $status;
    }
    if ($displayOrder !== null) {
        $updates[] = 'display_order = :display_order';
        $params[':display_order'] = $displayOrder;
    }

    if (empty($updates)) {
        jsonError('No fields to update.', 422);
    }

    try {
        $db = getDb();
        $sql = "UPDATE service_categories SET " . implode(', ', $updates) . ", updated_at = NOW() WHERE id = :id";
        $stmt = $db->prepare($sql);
        $stmt->execute($params);
        jsonSuccess(['id' => $categoryId], 'Service category updated successfully.');
    } catch (Throwable $e) {
        jsonError('Failed to update service category: ' . $e->getMessage(), 500);
    }
}
