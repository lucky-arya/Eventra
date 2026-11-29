<?php
/**
 * EVENTRA — JSON Response Helpers
 * 
 * Consistent response envelope for all API endpoints.
 */

/**
 * Send a success JSON response.
 */
function jsonSuccess(mixed $data = null, string $message = 'OK', int $statusCode = 200): void
{
    http_response_code($statusCode);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode([
        'success' => true,
        'data'    => $data,
        'message' => $message,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Send an error JSON response.
 */
function jsonError(
    string $message = 'An error occurred',
    int $statusCode = 400,
    string $errorCode = 'ERROR',
    ?array $fields = null
): void {
    http_response_code($statusCode);
    header('Content-Type: application/json; charset=utf-8');

    $error = [
        'code'    => $errorCode,
        'message' => $message,
    ];
    if ($fields !== null) {
        $error['fields'] = $fields;
    }

    echo json_encode([
        'success' => false,
        'error'   => $error,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * Send a 404 response.
 */
function jsonNotFound(string $message = 'Resource not found'): void
{
    jsonError($message, 404, 'NOT_FOUND');
}

/**
 * Send a 401 response.
 */
function jsonUnauthorized(string $message = 'Authentication required'): void
{
    jsonError($message, 401, 'UNAUTHORIZED');
}

/**
 * Send a 403 response.
 */
function jsonForbidden(string $message = 'Access denied'): void
{
    jsonError($message, 403, 'FORBIDDEN');
}

/**
 * Send a 429 response.
 */
function jsonRateLimited(string $message = 'Too many requests. Please try again later.'): void
{
    jsonError($message, 429, 'RATE_LIMITED');
}

