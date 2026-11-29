<?php
/**
 * EVENTRA — Provider Authentication: Current User
 * 
 * GET /api/v1/provider/auth/me
 * Header: Authorization: Bearer <token>
 */

$provider = requireProviderAuth();

jsonSuccess([
    'id'            => $provider['id'],
    'name'          => $provider['name'] ?? 'Partner Provider',
    'business_name' => $provider['business_name'] ?? 'Eventra Partner',
    'email'         => $provider['email'] ?? 'partner@eventra.in',
    'status'        => $provider['status'] ?? 'approved',
]);
