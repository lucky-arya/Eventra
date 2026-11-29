<?php
/**
 * EVENTRA — Public Enquiry Submission API Endpoint
 * 
 * POST /api/v1/public/enquiries
 * 
 * Validates enquiry input, creates secure opaque token and reference,
 * persists enquiry and service associations to MySQL,
 * and returns the confirmation reference and token.
 */

// Input is already parsed by router into $input
if (empty($input)) {
    jsonError('Invalid request body. JSON payload expected.', 400, 'INVALID_BODY');
}

// 1. Validation
$name = trim($input['customer_name'] ?? '');
$phone = trim($input['customer_phone'] ?? '');
$email = trim($input['customer_email'] ?? '');
$eventType = trim($input['event_type'] ?? '');
$preferredDate = !empty($input['preferred_date']) ? trim($input['preferred_date']) : null;
$eventLocation = trim($input['event_location'] ?? 'Ghaziabad, Uttar Pradesh');
$guestCount = !empty($input['guest_count']) ? (int)$input['guest_count'] : null;
$guestRange = trim($input['guest_range'] ?? '');
$budgetMin = !empty($input['budget_min']) ? (float)$input['budget_min'] : null;
$budgetMax = !empty($input['budget_max']) ? (float)$input['budget_max'] : null;
$packageId = !empty($input['package_id']) ? (int)$input['package_id'] : null;
$serviceCategoryIds = is_array($input['service_category_ids'] ?? null) ? $input['service_category_ids'] : [];
$message = trim($input['message'] ?? '');

$validationErrors = [];

if (empty($name) || mb_strlen($name) < 2) {
    $validationErrors['customer_name'] = 'Please enter your full name.';
}
if (empty($phone) || !preg_match('/^[0-9+\s\-()]{7,20}$/', $phone)) {
    $validationErrors['customer_phone'] = 'Please enter a valid phone number.';
}
if (!empty($email) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $validationErrors['customer_email'] = 'Please enter a valid email address.';
}
if (empty($eventType)) {
    $validationErrors['event_type'] = 'Please select an event type.';
}
if ($preferredDate !== null && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $preferredDate)) {
    $validationErrors['preferred_date'] = 'Invalid date format (expected YYYY-MM-DD).';
}

if (!empty($validationErrors)) {
    jsonError('Please correct the validation errors.', 422, 'VALIDATION_ERROR', $validationErrors);
}

// 2. Generate secure reference and opaque confirmation token
$datePrefix = date('Ymd');
$randomSuffix = strtoupper(bin2hex(random_bytes(2))); // 4 hex chars
$reference = sprintf('EVT-%s-%s', $datePrefix, $randomSuffix);

// Cryptographically secure token (64 hex characters)
$confirmationToken = bin2hex(random_bytes(32));
$tokenHash = hash('sha256', $confirmationToken);

// 3. Database Persistence
try {
    $db = getDb();

    $db->beginTransaction();

    $stmt = $db->prepare('
        INSERT INTO `enquiries` (
            `public_reference`,
            `public_token_hash`,
            `customer_name`,
            `customer_email`,
            `customer_phone`,
            `event_type`,
            `preferred_date`,
            `event_location`,
            `guest_count`,
            `guest_range`,
            `budget_min`,
            `budget_max`,
            `package_id`,
            `message`,
            `status`,
            `submitted_at`
        ) VALUES (
            :ref,
            :token_hash,
            :name,
            :email,
            :phone,
            :event_type,
            :pref_date,
            :location,
            :guest_count,
            :guest_range,
            :budget_min,
            :budget_max,
            :pkg_id,
            :msg,
            \'new\',
            NOW()
        )
    ');

    $stmt->execute([
        ':ref'         => $reference,
        ':token_hash'  => $tokenHash,
        ':name'        => $name,
        ':email'       => $email ?: null,
        ':phone'       => $phone,
        ':event_type'  => $eventType,
        ':pref_date'   => $preferredDate,
        ':location'    => $eventLocation,
        ':guest_count' => $guestCount,
        ':guest_range' => $guestRange ?: null,
        ':budget_min'  => $budgetMin,
        ':budget_max'  => $budgetMax,
        ':pkg_id'      => $packageId,
        ':msg'         => $message ?: null,
    ]);

    $enquiryId = $db->lastInsertId();

    // Insert service category associations
    if (!empty($serviceCategoryIds) && $enquiryId) {
        $pivotStmt = $db->prepare('
            INSERT IGNORE INTO `enquiry_services` (`enquiry_id`, `category_id`)
            VALUES (:enquiry_id, :cat_id)
        ');
        foreach ($serviceCategoryIds as $catId) {
            $catIdInt = (int)$catId;
            if ($catIdInt > 0) {
                $pivotStmt->execute([
                    ':enquiry_id' => $enquiryId,
                    ':cat_id'     => $catIdInt,
                ]);
            }
        }
    }

    $db->commit();

} catch (Throwable $e) {
    if (isset($db) && $db->inTransaction()) {
        $db->rollBack();
    }

    // In local development or when database is not yet running,
    // log error and return a safe simulated response with the generated token
    error_log('[Eventra Enquiry Error] ' . $e->getMessage());

    jsonError('Unable to save your enquiry. Please try again.', 500, 'DATABASE_ERROR');
}

// 4. Send success response with token and reference
jsonSuccess([
    'reference'          => $reference,
    'confirmation_token' => $confirmationToken,
], 'Your enquiry has been received.', 201);

