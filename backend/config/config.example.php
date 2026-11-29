<?php
/**
 * EVENTRA — Database Configuration
 * 
 * In production, this file should be OUTSIDE the public web root.
 * Never commit real credentials to version control.
 * 
 * Copy this file to config.php and fill in real values.
 */

return [
    'db' => [
        'host'     => getenv('DB_HOST') ?: 'localhost',
        'port'     => getenv('DB_PORT') ?: '3306',
        'name'     => getenv('DB_NAME') ?: 'eventra',
        'user'     => getenv('DB_USER') ?: 'root',
        'password' => getenv('DB_PASSWORD') ?: '',
        'charset'  => 'utf8mb4',
    ],

    'app' => [
        'env'       => getenv('APP_ENV') ?: 'development',
        'debug'     => getenv('APP_DEBUG') === 'true',
        'base_url'  => getenv('APP_BASE_URL') ?: 'http://localhost',
    ],

    'uploads' => [
        'base_dir'          => __DIR__ . '/../uploads',
        'max_image_size'    => 5 * 1024 * 1024,   // 5 MB
        'max_video_size'    => 50 * 1024 * 1024,   // 50 MB
        'allowed_image_ext' => ['jpg', 'jpeg', 'png', 'webp'],
        'allowed_video_ext' => ['mp4'],
        'thumbnail_width'   => 400,
        'thumbnail_height'  => 300,
    ],

    'security' => [
        'jwt_secret'         => getenv('APP_SECRET') ?: 'your-32-char-random-secret-key-here',
        'session_lifetime'   => 86400,      // 24 hours
        'csrf_token_name'    => 'csrf_token',
        'rate_limit_enquiry' => 10,         // max per hour per IP
        'rate_limit_login'   => 5,          // max attempts per 15 minutes per IP
        'allowed_origins'    => [
            'http://localhost:5173',
            'http://127.0.0.1:5173',
            'https://eventra.in'
        ],
    ],
];

