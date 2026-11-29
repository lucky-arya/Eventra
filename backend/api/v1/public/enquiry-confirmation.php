<?php
/**
 * EVENTRA — Public Enquiry Confirmation API Endpoint
 * 
 * GET /api/v1/public/enquiries/confirmation/{token}
 * 
 * Securely retrieves minimal confirmation data using the opaque one-time token.
 * Never exposes database IDs, internal notes, or raw credentials.
 */

$token = $_ROUTE_PARAMS['token'] ?? '';

if (empty($token) || strlen($token) !== 64) {
    jsonError('Invalid or malformed confirmation token.', 400, 'INVALID_TOKEN');
}

$tokenHash = hash('sha256', $token);

try {
    $db = getDb();

    $stmt = $db->prepare('
        SELECT 
            e.public_reference,
            e.customer_name,
            e.customer_email,
            e.event_type,
            e.preferred_date,
            e.event_location,
            e.guest_count,
            e.guest_range,
            e.budget_min,
            e.budget_max,
            e.message,
            e.submitted_at,
            p.name AS package_name
        FROM `enquiries` e
        LEFT JOIN `packages` p ON e.package_id = p.id
        WHERE e.public_token_hash = :hash
        LIMIT 1
    ');

    $stmt->execute([':hash' => $tokenHash]);
    $enquiry = $stmt->fetch();

    if (!$enquiry) {
        jsonNotFound('No enquiry found matching this confirmation token or the link has expired.');
    }

    // Fetch associated service categories
    $catStmt = $db->prepare('
        SELECT sc.name 
        FROM `enquiry_services` es
        JOIN `service_categories` sc ON es.category_id = sc.id
        JOIN `enquiries` e ON es.enquiry_id = e.id
        WHERE e.public_token_hash = :hash
        ORDER BY sc.display_order ASC
    ');
    $catStmt->execute([':hash' => $tokenHash]);
    $services = $catStmt->fetchAll(PDO::FETCH_COLUMN);

    // Mask email for privacy: e.g. "j***e@domain.com"
    $maskedEmail = null;
    if (!empty($enquiry['customer_email'])) {
        $parts = explode('@', $enquiry['customer_email']);
        if (count($parts) === 2) {
            $namePart = $parts[0];
            $domainPart = $parts[1];
            $maskedName = mb_substr($namePart, 0, 1) . str_repeat('*', max(1, mb_strlen($namePart) - 2)) . (mb_strlen($namePart) > 1 ? mb_substr($namePart, -1) : '');
            $maskedEmail = $maskedName . '@' . $domainPart;
        }
    }

    $confirmationData = [
        'reference'          => $enquiry['public_reference'],
        'enquiry_reference'  => $enquiry['public_reference'],
        'customer_name'      => $enquiry['customer_name'],
        'customer_email'     => $maskedEmail,
        'customer_phone'     => $enquiry['customer_phone'] ?? '',
        'event_type'         => $enquiry['event_type'],
        'preferred_date'     => $enquiry['preferred_date'],
        'event_location'     => $enquiry['event_location'],
        'guest_count'        => $enquiry['guest_count'],
        'guest_range'        => $enquiry['guest_range'],
        'selected_services'  => $services,
        'services'           => array_map(fn($s) => ['name' => $s], $services),
        'package_name'       => $enquiry['package_name'],
        'message'            => $enquiry['message'],
        'customer_message'   => $enquiry['message'],
        'submitted_at'       => $enquiry['submitted_at'],
    ];

    jsonSuccess($confirmationData, 'Enquiry retrieved successfully.');

} catch (Throwable $e) {
    error_log('[Eventra Confirmation Error] ' . $e->getMessage());

    jsonError('Unable to retrieve enquiry details at this time.', 500, 'DATABASE_ERROR');
}

