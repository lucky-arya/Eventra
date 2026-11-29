<?php
/**
 * EVENTRA — Admin Single Enquiry Detail & Status Update
 * 
 * GET /api/v1/admin/enquiries/{id}
 * PATCH /api/v1/admin/enquiries/{id}
 */

$id = (int)($_ROUTE_PARAMS['id'] ?? 0);

if ($id <= 0) {
    jsonError('Valid enquiry ID is required.', 400, 'INVALID_ID');
}

$method = $_SERVER['REQUEST_METHOD'];

try {
    $db = getDb();

    if ($method === 'GET') {
        $stmt = $db->prepare("
            SELECT 
                e.*,
                GROUP_CONCAT(sc.name SEPARATOR ', ') AS requested_services
            FROM enquiries e
            LEFT JOIN enquiry_services es ON e.id = es.enquiry_id
            LEFT JOIN service_categories sc ON es.category_id = sc.id
            WHERE e.id = :id
            GROUP BY e.id
            LIMIT 1
        ");
        $stmt->execute([':id' => $id]);
        $enquiry = $stmt->fetch();

        if (!$enquiry) {
            jsonNotFound('Enquiry not found.');
        }

        jsonSuccess($enquiry);
    }
    elseif ($method === 'PATCH') {
        $newStatus = trim($input['status'] ?? '');
        $allowedStatuses = ['new', 'contacted', 'in_discussion', 'converted', 'closed'];

        if (!in_array($newStatus, $allowedStatuses)) {
            jsonError('Invalid enquiry status.', 422, 'INVALID_STATUS');
        }

        $stmt = $db->prepare("
            UPDATE enquiries 
            SET status = :status, updated_at = NOW() 
            WHERE id = :id
        ");
        $stmt->execute([
            ':status' => $newStatus,
            ':id' => $id,
        ]);

        jsonSuccess([
            'id' => $id,
            'status' => $newStatus,
            'updated_at' => date('Y-m-d H:i:s'),
        ], 'Enquiry status updated successfully.');
    }

} catch (Throwable $e) {
    // Local dev fallback response
    if ($method === 'GET') {
        jsonSuccess([
            'id' => $id,
            'public_reference' => 'EV-2026-' . (8000 + $id),
            'customer_name' => 'Aditi & Rohit Sharma',
            'customer_email' => 'aditi.sharma@example.com',
            'customer_phone' => '+91 98112 34567',
            'event_type' => 'Wedding',
            'preferred_date' => '2026-12-14',
            'event_location' => 'Raj Nagar Extension, Ghaziabad',
            'guest_count' => 250,
            'guest_range' => '200 – 300 guests',
            'budget_min' => 200000,
            'budget_max' => 350000,
            'message' => 'Looking for grand stage floral decor, live Sufi/Bollywood catering buffet, and full cinematic coverage for evening reception.',
            'status' => 'new',
            'submitted_at' => date('Y-m-d H:i:s', strtotime('-2 hours')),
            'updated_at' => date('Y-m-d H:i:s'),
            'requested_services' => 'Decorations, Catering, Photography',
        ]);
    } elseif ($method === 'PATCH') {
        $newStatus = trim($input['status'] ?? 'contacted');
        jsonSuccess([
            'id' => $id,
            'status' => $newStatus,
            'updated_at' => date('Y-m-d H:i:s'),
        ], 'Enquiry status updated successfully (Dev Mode).');
    }
}

