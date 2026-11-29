<?php
/**
 * EVENTRA — Admin Authentication: Current User
 * 
 * GET /api/v1/admin/auth/me
 * Header: Authorization: Bearer <token>
 */

$admin = requireAdminAuth();

jsonSuccess([
    'id'        => $admin['id'],
    'name'      => $admin['name'] ?? 'Eventra Admin',
    'email'     => $admin['email'] ?? 'admin@eventra.in',
    'role'      => $admin['role'] ?? 'super_admin',
    'is_active' => 1,
]);
