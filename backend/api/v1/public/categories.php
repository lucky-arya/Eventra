<?php
/**
 * GET /api/v1/public/categories
 * 
 * Returns all published service categories.
 */

$db = getDb();

$stmt = $db->query(
    "SELECT id, name, slug, short_description, display_order
     FROM service_categories
     WHERE status = 'published'
     ORDER BY display_order ASC, name ASC"
);

jsonSuccess($stmt->fetchAll());

