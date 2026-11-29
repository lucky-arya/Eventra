<?php
/**
 * EVENTRA — Provider Authentication: Login
 * 
 * POST /api/v1/provider/auth/login
 * Body: { email, password }
 */

$email = trim($input['email'] ?? '');
$password = $input['password'] ?? '';

if (empty($email) || empty($password)) {
    jsonError('Email and password are required.', 422, 'VALIDATION_ERROR', [
        'email' => empty($email) ? 'Email is required' : null,
        'password' => empty($password) ? 'Password is required' : null,
    ]);
}

try {
    $db = getDb();
    $stmt = $db->prepare('SELECT id, name, business_name, email, phone, password_hash, bio, status FROM providers WHERE email = :email LIMIT 1');
    $stmt->execute([':email' => $email]);
    $provider = $stmt->fetch();

    if (!$provider || !password_verify($password, $provider['password_hash'])) {
        jsonUnauthorized('Invalid email or password.');
    }

    $token = createAuthToken([
        'type'          => 'provider',
        'id'            => $provider['id'],
        'email'         => $provider['email'],
        'business_name' => $provider['business_name'],
        'status'        => $provider['status'],
    ]);
    unset($provider['password_hash']);

    jsonSuccess([
        'token' => $token,
        'provider' => $provider,
    ], 'Login successful.');
} catch (Throwable $e) {
    // Local dev mock credentials
    if ($email === 'partner@eventra.in' && $password === 'PartnerPassword123!') {
        $mockProvider = [
            'id' => 1,
            'name' => 'Rajesh Verma',
            'business_name' => 'Royal Mandap Art & Decor',
            'email' => 'partner@eventra.in',
            'phone' => '+91 98101 22334',
            'bio' => 'Award-winning wedding decorator based in Indirapuram, specializing in bespoke floral stages, theme setups, and LED lighting.',
            'status' => 'approved',
        ];
        $token = 'mock_provider_token_' . bin2hex(random_bytes(16));
        jsonSuccess([
            'token' => $token,
            'provider' => $mockProvider,
        ], 'Login successful (Dev Mode).');
    }

    jsonUnauthorized('Invalid email or password.');
}
