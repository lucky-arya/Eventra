<?php
/**
 * EVENTRA — Admin Enquiries List
 * 
 * GET /api/v1/admin/enquiries
 * Query params: status (optional), search (optional)
 */

$statusFilter = $_GET['status'] ?? 'all';
$searchQuery = trim($_GET['search'] ?? '');

try {
    $db = getDb();

    $where = [];
    $params = [];

    if ($statusFilter !== 'all' && in_array($statusFilter, ['new', 'contacted', 'in_discussion', 'converted', 'closed'])) {
        $where[] = 'e.status = :status';
        $params[':status'] = $statusFilter;
    }

    if (!empty($searchQuery)) {
        $where[] = '(e.customer_name LIKE :q OR e.customer_phone LIKE :q OR e.customer_email LIKE :q OR e.public_reference LIKE :q)';
        $params[':q'] = '%' . $searchQuery . '%';
    }

    $whereClause = !empty($where) ? 'WHERE ' . implode(' AND ', $where) : '';

    $sql = "
        SELECT 
            e.id,
            e.public_reference,
            e.customer_name,
            e.customer_email,
            e.customer_phone,
            e.event_type,
            e.preferred_date,
            e.event_location,
            e.guest_count,
            e.guest_range,
            e.budget_min,
            e.budget_max,
            e.message,
            e.status,
            e.submitted_at,
            e.updated_at,
            GROUP_CONCAT(sc.name SEPARATOR ', ') AS requested_services
        FROM enquiries e
        LEFT JOIN enquiry_services es ON e.id = es.enquiry_id
        LEFT JOIN service_categories sc ON es.category_id = sc.id
        {$whereClause}
        GROUP BY e.id
        ORDER BY e.submitted_at DESC
        LIMIT 100
    ";

    $stmt = $db->prepare($sql);
    $stmt->execute($params);
    $enquiries = $stmt->fetchAll();

    jsonSuccess($enquiries);

} catch (Throwable $e) {
    // Local dev mock enquiries
    $mockEnquiries = [
        [
            'id' => 1,
            'public_reference' => 'EV-2026-8910',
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
            'updated_at' => date('Y-m-d H:i:s', strtotime('-2 hours')),
            'requested_services' => 'Decorations, Catering, Photography',
        ],
        [
            'id' => 2,
            'public_reference' => 'EV-2026-7842',
            'customer_name' => 'Vikram Singhania',
            'customer_email' => 'vikram.s@apextech.com',
            'customer_phone' => '+91 99580 87654',
            'event_type' => 'Corporate',
            'preferred_date' => '2026-12-20',
            'event_location' => 'Indirapuram Habitat Center, Ghaziabad',
            'guest_count' => 150,
            'guest_range' => '100 – 200 attendees',
            'budget_min' => 100000,
            'budget_max' => 180000,
            'message' => 'Annual corporate summit & leadership awards gala. Need LED wall AV system, stage podium, and executive high-tea & dinner buffet.',
            'status' => 'contacted',
            'submitted_at' => date('Y-m-d H:i:s', strtotime('-1 day')),
            'updated_at' => date('Y-m-d H:i:s', strtotime('-18 hours')),
            'requested_services' => 'Chef Services, Catering, Venues',
        ],
        [
            'id' => 3,
            'public_reference' => 'EV-2026-6519',
            'customer_name' => 'Pooja & Sameer Verma',
            'customer_email' => 'pooja.verma@example.com',
            'customer_phone' => '+91 98710 43219',
            'event_type' => 'Anniversary',
            'preferred_date' => '2027-01-08',
            'event_location' => 'Vasundhara Sector 14, Ghaziabad',
            'guest_count' => 75,
            'guest_range' => '50 – 100 guests',
            'budget_min' => 75000,
            'budget_max' => 120000,
            'message' => 'Silver jubilee celebration for parents. Warm candlelit floral arch, live acoustic violin/guitarist, and customized 3-course chef menu.',
            'status' => 'in_discussion',
            'submitted_at' => date('Y-m-d H:i:s', strtotime('-3 days')),
            'updated_at' => date('Y-m-d H:i:s', strtotime('-1 day')),
            'requested_services' => 'Decorations, Chef Services, Photography',
        ],
        [
            'id' => 4,
            'public_reference' => 'EV-2026-5412',
            'customer_name' => 'Kavita Mehrotra',
            'customer_email' => 'kavita.m@gmail.com',
            'customer_phone' => '+91 97188 23901',
            'event_type' => 'Birthday',
            'preferred_date' => '2026-12-28',
            'event_location' => 'Vaishali Sector 4, Ghaziabad',
            'guest_count' => 50,
            'guest_range' => '40 – 60 guests',
            'budget_min' => 45000,
            'budget_max' => 70000,
            'message' => 'First birthday celebration. Pastel balloon arch with neon light backdrop, street food chaat counter, and kids party photographer.',
            'status' => 'converted',
            'submitted_at' => date('Y-m-d H:i:s', strtotime('-5 days')),
            'updated_at' => date('Y-m-d H:i:s', strtotime('-2 days')),
            'requested_services' => 'Decorations, Catering, Photography',
        ],
        [
            'id' => 5,
            'public_reference' => 'EV-2026-4201',
            'customer_name' => 'Harsh Malhotra',
            'customer_email' => 'harsh.malhotra@rediff.com',
            'customer_phone' => '+91 98101 99220',
            'event_type' => 'Wedding',
            'preferred_date' => '2026-11-20',
            'event_location' => 'Crossing Republik, Ghaziabad',
            'guest_count' => 180,
            'guest_range' => '150 – 200 guests',
            'budget_min' => 150000,
            'budget_max' => 200000,
            'message' => 'Sangeet night with dance floor and sound setup.',
            'status' => 'closed',
            'submitted_at' => date('Y-m-d H:i:s', strtotime('-10 days')),
            'updated_at' => date('Y-m-d H:i:s', strtotime('-4 days')),
            'requested_services' => 'Decorations, Venues',
        ],
    ];

    // Filter by status if requested
    if ($statusFilter !== 'all') {
        $mockEnquiries = array_values(array_filter($mockEnquiries, fn($e) => $e['status'] === $statusFilter));
    }

    // Filter by search query if requested
    if (!empty($searchQuery)) {
        $q = strtolower($searchQuery);
        $mockEnquiries = array_values(array_filter($mockEnquiries, function($e) use ($q) {
            return str_contains(strtolower($e['customer_name']), $q)
                || str_contains(strtolower($e['customer_phone']), $q)
                || str_contains(strtolower($e['public_reference']), $q)
                || str_contains(strtolower($e['event_type']), $q);
        }));
    }

    jsonSuccess($mockEnquiries);
}

