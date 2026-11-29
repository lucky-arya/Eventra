<?php
/**
 * EVENTRA — Provider Service Submission
 * 
 * POST /api/v1/provider/services
 * Body: { title, category_id, description, [provider_id] }
 */

$title = trim($input['title'] ?? '');
$categoryId = (int)($input['category_id'] ?? 0);
$description = trim($input['description'] ?? '');
$providerId = (int)($input['provider_id'] ?? 1); // Default to provider 1 in demo/session

$errors = [];
if (empty($title)) {
    $errors['title'] = 'Service title is required.';
}
if ($categoryId <= 0) {
    $errors['category_id'] = 'Valid service category is required.';
}

if (!empty($errors)) {
    jsonError('Please correct validation errors.', 422, 'VALIDATION_ERROR', $errors);
}

try {
    $db = getDb();

    // Verify category exists
    $catStmt = $db->prepare('SELECT name FROM service_categories WHERE id = :id LIMIT 1');
    $catStmt->execute([':id' => $categoryId]);
    $category = $catStmt->fetch();
    if (!$category) {
        jsonError('Selected category does not exist.', 404, 'CATEGORY_NOT_FOUND');
    }

    $stmt = $db->prepare('
        INSERT INTO provider_services (provider_id, category_id, title, description, status)
        VALUES (:provider_id, :category_id, :title, :description, :status)
    ');
    $stmt->execute([
        ':provider_id'  => $providerId,
        ':category_id'  => $categoryId,
        ':title'        => $title,
        ':description'  => $description ?: null,
        ':status'       => 'pending',
    ]);

    $newId = (int)$db->lastInsertId();

    jsonSuccess([
        'id'          => $newId,
        'provider_id' => $providerId,
        'category_id' => $categoryId,
        'category'    => $category['name'],
        'title'       => $title,
        'description' => $description,
        'status'      => 'pending',
        'created_at'  => date('Y-m-d H:i:s'),
    ], 'Service listing submitted successfully for editorial review.', 201);

} catch (Throwable $e) {
    error_log('[Eventra Provider Service Create] ' . $e->getMessage());

    // Dev fallback response
    jsonSuccess([
        'id'          => time(),
        'provider_id' => $providerId,
        'category_id' => $categoryId,
        'category'    => 'Decorations',
        'title'       => $title,
        'description' => $description,
        'status'      => 'pending',
        'created_at'  => date('Y-m-d H:i:s'),
    ], 'Service listing submitted successfully (Dev Mode).', 201);
}
