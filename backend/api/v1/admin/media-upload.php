<?php
/**
 * EVENTRA — Admin Media Upload Handler
 * 
 * POST /api/v1/admin/media/upload
 * Accepts multipart/form-data with file ('file'), optional 'album_id', 'alt_text', 'is_cover'.
 * Enforces strict MIME checks, size limits, randomized filenames, and automatic GD thumbnailing.
 */

if ($method !== 'POST') {
    jsonError('Method not allowed', 405);
}

// 1. Validate File Presence & Upload Status
if (!isset($_FILES['file']) || !is_array($_FILES['file'])) {
    jsonError('No file was uploaded. Please provide a "file" field in your form data.', 400);
}

$file = $_FILES['file'];

if ($file['error'] !== UPLOAD_ERR_OK) {
    $uploadErrors = [
        UPLOAD_ERR_INI_SIZE   => 'The uploaded file exceeds the upload_max_filesize directive in php.ini.',
        UPLOAD_ERR_FORM_SIZE  => 'The uploaded file exceeds the MAX_FILE_SIZE directive specified in the HTML form.',
        UPLOAD_ERR_PARTIAL    => 'The uploaded file was only partially uploaded.',
        UPLOAD_ERR_NO_FILE    => 'No file was uploaded.',
        UPLOAD_ERR_NO_TMP_DIR => 'Missing a temporary folder on the server.',
        UPLOAD_ERR_CANT_WRITE => 'Failed to write file to server disk.',
        UPLOAD_ERR_EXTENSION  => 'A PHP extension stopped the file upload.',
    ];
    $msg = $uploadErrors[$file['error']] ?? 'Unknown file upload error (code: ' . $file['error'] . ')';
    jsonError($msg, 400);
}

// 2. Load Configuration & Thresholds
$configFile = __DIR__ . '/../../../config/config.php';
$config = require file_exists($configFile) ? $configFile : (__DIR__ . '/../../../config/config.example.php');
$uploadsConfig = $config['uploads'] ?? [];

$maxImageSize = $uploadsConfig['max_image_size'] ?? (5 * 1024 * 1024);   // 5 MB default
$maxVideoSize = $uploadsConfig['max_video_size'] ?? (50 * 1024 * 1024);  // 50 MB default
$thumbWidth   = $uploadsConfig['thumbnail_width'] ?? 400;
$thumbHeight  = $uploadsConfig['thumbnail_height'] ?? 300;

// 3. Inspect Binary Magic Bytes via finfo
$tmpPath = $file['tmp_name'];
$mimeType = null;

if (function_exists('finfo_open')) {
    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    if ($finfo) {
        $mimeType = finfo_file($finfo, $tmpPath);
        finfo_close($finfo);
    }
}

if (!$mimeType && function_exists('mime_content_type')) {
    $mimeType = mime_content_type($tmpPath);
}

// Fallback to getimagesize if finfo is unavailable
if (!$mimeType && function_exists('getimagesize')) {
    $imgInfo = @getimagesize($tmpPath);
    if ($imgInfo && !empty($imgInfo['mime'])) {
        $mimeType = $imgInfo['mime'];
    }
}

if (!$mimeType) {
    jsonError('Unable to determine the file type securely.', 400);
}

// 4. Validate Allowed MIME & Classify Media Type
$mimeToExt = [
    'image/jpeg' => 'jpg',
    'image/pjpeg' => 'jpg',
    'image/png'  => 'png',
    'image/webp' => 'webp',
    'video/mp4'  => 'mp4',
];

if (!array_key_exists($mimeType, $mimeToExt)) {
    jsonError("Unsupported file type ({$mimeType}). Allowed formats: JPG, PNG, WebP, and MP4.", 422);
}

$ext = $mimeToExt[$mimeType];
$mediaType = str_starts_with($mimeType, 'video/') ? 'video' : 'image';
$fileSize = $file['size'];

if ($mediaType === 'image' && $fileSize > $maxImageSize) {
    jsonError('Image exceeds the maximum allowed size of ' . round($maxImageSize / (1024 * 1024)) . ' MB.', 422);
}

if ($mediaType === 'video' && $fileSize > $maxVideoSize) {
    jsonError('Video exceeds the maximum allowed size of ' . round($maxVideoSize / (1024 * 1024)) . ' MB.', 422);
}

// 5. Generate Safe Stored Filename & Target Paths
$storedName = bin2hex(random_bytes(16)) . '.' . $ext;
$baseDir    = rtrim($uploadsConfig['base_dir'] ?? (__DIR__ . '/../../../uploads'), '/\\');
$subDir     = ($mediaType === 'video') ? 'videos' : 'images';
$targetDir  = $baseDir . DIRECTORY_SEPARATOR . $subDir;
$thumbDir   = $baseDir . DIRECTORY_SEPARATOR . 'thumbnails';

if (!is_dir($targetDir)) {
    @mkdir($targetDir, 0755, true);
}
if (!is_dir($thumbDir)) {
    @mkdir($thumbDir, 0755, true);
}

$destinationPath = $targetDir . DIRECTORY_SEPARATOR . $storedName;

if (!move_uploaded_file($tmpPath, $destinationPath)) {
    jsonError('Failed to save uploaded file to local server storage.', 500);
}

// 6. Extract Dimensions & Generate Optimized Thumbnail (for images)
$width = null;
$height = null;
$relativePath = 'uploads/' . $subDir . '/' . $storedName;
$thumbRelativePath = null;

if ($mediaType === 'image') {
    $imgDetails = @getimagesize($destinationPath);
    if ($imgDetails) {
        $width = $imgDetails[0];
        $height = $imgDetails[1];
    }

    // Attempt thumbnail generation with GD if available
    if (extension_loaded('gd') && $width && $height) {
        $thumbStoredName = 'thumb_' . $storedName;
        $thumbDestination = $thumbDir . DIRECTORY_SEPARATOR . $thumbStoredName;

        // Calculate proportional dimensions
        $aspectRatio = $width / $height;
        $targetRatio = $thumbWidth / $thumbHeight;

        if ($width <= $thumbWidth && $height <= $thumbHeight) {
            // Already small enough, copy directly
            @copy($destinationPath, $thumbDestination);
            $thumbRelativePath = 'uploads/thumbnails/' . $thumbStoredName;
        } else {
            if ($aspectRatio > $targetRatio) {
                $newWidth = $thumbWidth;
                $newHeight = (int)round($thumbWidth / $aspectRatio);
            } else {
                $newHeight = $thumbHeight;
                $newWidth = (int)round($thumbHeight * $aspectRatio);
            }

            $srcImage = null;
            if ($ext === 'jpg') {
                $srcImage = @imagecreatefromjpeg($destinationPath);
            } elseif ($ext === 'png') {
                $srcImage = @imagecreatefrompng($destinationPath);
            } elseif ($ext === 'webp' && function_exists('imagecreatefromwebp')) {
                $srcImage = @imagecreatefromwebp($destinationPath);
            }

            if ($srcImage) {
                $thumbImage = imagecreatetruecolor($newWidth, $newHeight);

                // Preserve alpha transparency for PNG and WebP
                if ($ext === 'png' || $ext === 'webp') {
                    imagealphablending($thumbImage, false);
                    imagesavealpha($thumbImage, true);
                    $transparent = imagecolorallocatealpha($thumbImage, 255, 255, 255, 127);
                    imagefilledrectangle($thumbImage, 0, 0, $newWidth, $newHeight, $transparent);
                }

                imagecopyresampled($thumbImage, $srcImage, 0, 0, 0, 0, $newWidth, $newHeight, $width, $height);

                $saved = false;
                if ($ext === 'jpg') {
                    $saved = @imagejpeg($thumbImage, $thumbDestination, 85);
                } elseif ($ext === 'png') {
                    $saved = @imagepng($thumbImage, $thumbDestination, 8);
                } elseif ($ext === 'webp' && function_exists('imagewebp')) {
                    $saved = @imagewebp($thumbImage, $thumbDestination, 85);
                }

                imagedestroy($srcImage);
                imagedestroy($thumbImage);

                if ($saved) {
                    $thumbRelativePath = 'uploads/thumbnails/' . $thumbStoredName;
                }
            }
        }
    }

    if (!$thumbRelativePath) {
        $thumbRelativePath = $relativePath;
    }
}

// 7. Persist Metadata in MySQL Media Table
$originalName = preg_replace('/[^\w\.\-\s]/', '_', basename($file['name']));
$altText = !empty($_POST['alt_text']) ? trim(substr($_POST['alt_text'], 0, 255)) : null;
$uploadedById = $currentAdmin['id'] ?? 1;

try {
    $db = getDb();
    $sql = "INSERT INTO media (
                original_name, stored_name, relative_path, thumbnail_path,
                media_type, mime_type, size_bytes, width, height,
                alt_text, uploaded_by_type, uploaded_by_id, approval_status, created_at
            ) VALUES (
                :original_name, :stored_name, :relative_path, :thumbnail_path,
                :media_type, :mime_type, :size_bytes, :width, :height,
                :alt_text, 'admin', :uploaded_by_id, 'approved', NOW()
            )";

    $stmt = $db->prepare($sql);
    $stmt->execute([
        ':original_name'   => $originalName,
        ':stored_name'     => $storedName,
        ':relative_path'   => $relativePath,
        ':thumbnail_path'  => $thumbRelativePath,
        ':media_type'      => $mediaType,
        ':mime_type'       => $mimeType,
        ':size_bytes'      => $fileSize,
        ':width'           => $width,
        ':height'          => $height,
        ':alt_text'        => $altText,
        ':uploaded_by_id'  => $uploadedById,
    ]);

    $mediaId = (int)$db->lastInsertId();

    // 8. Optional Album Link & Cover Update
    $albumId = !empty($_POST['album_id']) ? (int)$_POST['album_id'] : null;
    $isCover = !empty($_POST['is_cover']) && ($_POST['is_cover'] === '1' || $_POST['is_cover'] === 'true');

    if ($albumId) {
        // Link to album
        $linkStmt = $db->prepare("INSERT IGNORE INTO gallery_album_media (album_id, media_id, display_order) VALUES (:album_id, :media_id, 0)");
        $linkStmt->execute([
            ':album_id' => $albumId,
            ':media_id' => $mediaId,
        ]);

        if ($isCover) {
            $coverStmt = $db->prepare("UPDATE gallery_albums SET cover_media_id = :media_id WHERE id = :album_id");
            $coverStmt->execute([
                ':media_id' => $mediaId,
                ':album_id' => $albumId,
            ]);
        }
    }

    $baseUrl = rtrim($config['app']['base_url'] ?? '', '/');
    $url = $baseUrl . '/' . $relativePath;
    $thumbUrl = $thumbRelativePath ? ($baseUrl . '/' . $thumbRelativePath) : $url;

    jsonSuccess([
        'id'             => $mediaId,
        'original_name'  => $originalName,
        'stored_name'    => $storedName,
        'relative_path'  => $relativePath,
        'thumbnail_path' => $thumbRelativePath,
        'url'            => $url,
        'thumbnail_url'  => $thumbUrl,
        'media_type'     => $mediaType,
        'mime_type'      => $mimeType,
        'size_bytes'     => $fileSize,
        'width'          => $width,
        'height'         => $height,
        'alt_text'       => $altText,
    ], 'File uploaded and processed successfully.');

} catch (Throwable $e) {
    // If DB failed, clean up uploaded files to avoid orphaned binaries
    if (file_exists($destinationPath)) {
        @unlink($destinationPath);
    }
    if (!empty($thumbDestination) && file_exists($thumbDestination)) {
        @unlink($thumbDestination);
    }
    jsonError('Database persistence failed: ' . $e->getMessage(), 500);
}
