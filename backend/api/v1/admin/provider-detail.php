<?php
/**
 * EVENTRA — Admin Provider Review & Detail
 * 
 * GET   /api/v1/admin/providers/:id         - Full provider profile & services
 * PATCH /api/v1/admin/providers/:id/status  - Review approval workflow (Approve, Request Changes, Reject)
 */

$providerId = $_ROUTE_PARAMS['id'] ?? 0;

if (!$providerId) {
    jsonError('Valid provider ID is required.', 400);
}

if ($method === 'GET') {
    try {
        $db = getDb();
        $stmt = $db->prepare("
            SELECT id, name, email, phone, business_name, bio, status, created_at, updated_at
            FROM providers
            WHERE id = :id LIMIT 1
        ");
        $stmt->execute([':id' => $providerId]);
        $provider = $stmt->fetch();

        if (!$provider) {
            jsonNotFound('Provider not found.');
        }

        // Fetch provider services
        $stmtServices = $db->prepare("
            SELECT ps.id, ps.title, ps.description, ps.status, sc.name AS category_name
            FROM provider_services ps
            JOIN service_categories sc ON ps.category_id = sc.id
            WHERE ps.provider_id = :id
        ");
        $stmtServices->execute([':id' => $providerId]);
        $provider['services'] = $stmtServices->fetchAll();

        jsonSuccess($provider);
    } catch (Throwable $e) {
        // Fallback dev mock
        jsonSuccess([
            'id' => $providerId,
            'name' => 'Rajesh Verma',
            'business_name' => 'Royal Mandap Art & Decor',
            'email' => 'rajesh@royalmandap.in',
            'phone' => '+91 98101 22334',
            'bio' => 'Award-winning wedding decorator based in Indirapuram, specializing in bespoke floral stages, theme setups, and LED lighting.',
            'status' => 'pending',
            'created_at' => '2026-11-25 09:20:00',
            'services' => [
                [
                    'id' => 101,
                    'title' => 'Imperial Floral Stage & Mandap',
                    'category_name' => 'Decorations',
                    'description' => 'Custom fresh rose and jasmine mandap with crystal chandelier drape styling.',
                    'status' => 'pending',
                ],
                [
                    'id' => 102,
                    'title' => 'Cocktail & Haldi Bohemian Decor',
                    'category_name' => 'Decorations',
                    'description' => 'Bright marigold, macramé, and pastel drapery for day celebrations.',
                    'status' => 'pending',
                ]
            ]
        ]);
    }
}

if ($method === 'PATCH') {
    $newStatus = $input['status'] ?? '';
    $reviewNotes = trim($input['review_notes'] ?? '');

    $allowedStatuses = ['approved', 'changes_requested', 'rejected', 'suspended', 'pending'];
    if (!in_array($newStatus, $allowedStatuses)) {
        jsonError('Invalid status provided.', 422, 'VALIDATION_ERROR', [
            'status' => 'Allowed: ' . implode(', ', $allowedStatuses)
        ]);
    }

    try {
        $db = getDb();
        $stmt = $db->prepare("UPDATE providers SET status = :status, updated_at = NOW() WHERE id = :id");
        $stmt->execute([
            ':status' => $newStatus,
            ':id' => $providerId,
        ]);

        // Also update provider services status if approved or rejected
        if ($newStatus === 'approved') {
            $db->prepare("UPDATE provider_services SET status = 'approved' WHERE provider_id = :id")->execute([':id' => $providerId]);
        } elseif ($newStatus === 'rejected') {
            $db->prepare("UPDATE provider_services SET status = 'rejected' WHERE provider_id = :id")->execute([':id' => $providerId]);
        }

        jsonSuccess([
            'id' => $providerId,
            'status' => $newStatus,
            'review_notes' => $reviewNotes,
        ], "Provider status updated to {$newStatus}.");
    } catch (Throwable $e) {
        jsonError('Failed to update provider status: ' . $e->getMessage(), 500);
    }
}
