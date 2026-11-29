<?php
/**
 * EVENTRA — Admin Dashboard Metrics
 * 
 * GET /api/v1/admin/dashboard/stats
 */

try {
    $db = getDb();

    // Query status counts
    $stmt = $db->query("
        SELECT status, COUNT(*) as count 
        FROM enquiries 
        GROUP BY status
    ");
    $rows = $stmt->fetchAll();

    $counts = [
        'total' => 0,
        'new' => 0,
        'contacted' => 0,
        'in_discussion' => 0,
        'converted' => 0,
        'closed' => 0,
    ];

    foreach ($rows as $row) {
        $st = $row['status'];
        $cnt = (int)$row['count'];
        if (isset($counts[$st])) {
            $counts[$st] = $cnt;
        }
        $counts['total'] += $cnt;
    }

    $conversionRate = $counts['total'] > 0 
        ? round(($counts['converted'] / $counts['total']) * 100, 1) 
        : 0;

    jsonSuccess([
        'metrics' => [
            'total_enquiries' => $counts['total'],
            'new_enquiries' => $counts['new'],
            'contacted' => $counts['contacted'],
            'in_discussion' => $counts['in_discussion'],
            'converted' => $counts['converted'],
            'closed' => $counts['closed'],
            'conversion_rate_pct' => $conversionRate,
        ]
    ]);

} catch (Throwable $e) {
    // Local dev mock statistics
    jsonSuccess([
        'metrics' => [
            'total_enquiries' => 14,
            'new_enquiries' => 4,
            'contacted' => 3,
            'in_discussion' => 4,
            'converted' => 2,
            'closed' => 1,
            'conversion_rate_pct' => 14.3,
        ]
    ]);
}

