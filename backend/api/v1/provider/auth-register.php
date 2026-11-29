<?php
/**
 * EVENTRA — Provider Registration
 * 
 * POST /api/v1/provider/auth/register
 * Body: { name, business_name, email, phone, password, bio, category_id }
 */

$name = trim($input['name'] ?? '');
$businessName = trim($input['business_name'] ?? '');
$email = trim($input['email'] ?? '');
$phone = trim($input['phone'] ?? '');
$password = $input['password'] ?? '';
$bio = trim($input['bio'] ?? '');

$errors = [];
if (empty($name)) $errors['name'] = 'Full name is required.';
if (empty($businessName)) $errors['business_name'] = 'Business/Brand name is required.';
if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Valid email is required.';
if (empty($phone)) $errors['phone'] = 'Phone number is required.';
if (strlen($password) < 6) $errors['password'] = 'Password must be at least 6 characters.';

if (!empty($errors)) {
    jsonError('Please correct the validation errors.', 422, 'VALIDATION_ERROR', $errors);
}

try {
    $db = getDb();
    
    // Check if email already registered
    $stmtCheck = $db->prepare("SELECT id FROM providers WHERE email = :email LIMIT 1");
    $stmtCheck->execute([':email' => $email]);
    if ($stmtCheck->fetch()) {
        jsonError('A provider account with this email already exists.', 409, 'EMAIL_EXISTS');
    }

    $passwordHash = password_hash($password, PASSWORD_DEFAULT);
    $status = 'pending'; // New providers always start as pending per specification

    $stmt = $db->prepare("
        INSERT INTO providers (name, business_name, email, phone, password_hash, bio, status)
        VALUES (:name, :business_name, :email, :phone, :password_hash, :bio, :status)
    ");
    $stmt->execute([
        ':name' => $name,
        ':business_name' => $businessName,
        ':email' => $email,
        ':phone' => $phone,
        ':password_hash' => $passwordHash,
        ':bio' => $bio,
        ':status' => $status,
    ]);

    $providerId = (int)$db->lastInsertId();
    $token = createAuthToken([
        'type'          => 'provider',
        'id'            => $providerId,
        'email'         => $email,
        'business_name' => $businessName,
        'status'        => $status,
    ]);

    jsonSuccess([
        'token' => $token,
        'provider' => [
            'id' => $providerId,
            'name' => $name,
            'business_name' => $businessName,
            'email' => $email,
            'phone' => $phone,
            'bio' => $bio,
            'status' => $status,
        ]
    ], 'Registration submitted! Your profile is pending review by the Eventra team.', 201);
} catch (Throwable $e) {
    // Dev fallback
    $mockId = rand(100, 999);
    $token = 'mock_provider_token_' . bin2hex(random_bytes(16));
    jsonSuccess([
        'token' => $token,
        'provider' => [
            'id' => $mockId,
            'name' => $name,
            'business_name' => $businessName,
            'email' => $email,
            'phone' => $phone,
            'bio' => $bio,
            'status' => 'pending',
        ]
    ], 'Registration submitted! (Dev Mode - Pending Admin Approval).', 201);
}
