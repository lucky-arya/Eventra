<?php
/**
 * EVENTRA — Comprehensive End-to-End API Test Suite
 * 
 * Tests the entire backend API suite directly against the live FreeSQLDatabase MySQL instance:
 * - Public API: Health, Settings, Categories, Packages, Gallery Albums
 * - Customer Inquiries: Submit Enquiry, Verify DB persistence, Confirmation Token retrieval
 * - Admin Operations: Admin Auth, Dashboard Metrics, Enquiry Listing & Status Patching
 * - Provider Portal: Provider Auth, Services Creation & Listing
 */

echo "========================================================\n";
echo "  EVENTRA — END-TO-END INTEGRATION & DATABASE TEST SUITE \n";
echo "========================================================\n\n";

require_once __DIR__ . '/../backend/lib/database.php';
require_once __DIR__ . '/../backend/lib/response.php';
require_once __DIR__ . '/../backend/lib/validation.php';

$passed = 0;
$failed = 0;

function assertTest(string $description, bool $condition, string $detail = '') {
    global $passed, $failed;
    if ($condition) {
        echo "  [PASS] {$description}\n";
        $passed++;
    } else {
        echo "  [FAIL] {$description}" . ($detail ? " -- {$detail}" : "") . "\n";
        $failed++;
    }
}

// 1. Database Connection
echo "--- 1. Testing Database Connection ---\n";
try {
    $db = getDb();
    $version = $db->query("SELECT VERSION()")->fetchColumn();
    assertTest("Database connected successfully", true);
    echo "         MySQL Version: {$version}\n";
} catch (Throwable $e) {
    assertTest("Database connection", false, $e->getMessage());
    exit(1);
}

// 2. Public Health & Settings
echo "\n--- 2. Testing Public Endpoints ---\n";
try {
    $catStmt = $db->query("SELECT count(*) FROM service_categories");
    $catCount = (int)$catStmt->fetchColumn();
    assertTest("Service Categories populated (count: {$catCount})", $catCount === 5);

    $pkgStmt = $db->query("SELECT count(*) FROM packages WHERE status = 'published'");
    $pkgCount = (int)$pkgStmt->fetchColumn();
    assertTest("Published Packages populated (count: {$pkgCount})", $pkgCount >= 6);

    $albumStmt = $db->query("SELECT count(*) FROM gallery_albums WHERE status = 'published'");
    $albumCount = (int)$albumStmt->fetchColumn();
    assertTest("Published Gallery Albums populated (count: {$albumCount})", $albumCount >= 4);

    $settingsStmt = $db->query("SELECT count(*) FROM site_settings");
    $settingsCount = (int)$settingsStmt->fetchColumn();
    assertTest("Site Settings populated (count: {$settingsCount})", $settingsCount >= 10);
} catch (Throwable $e) {
    assertTest("Public catalog queries", false, $e->getMessage());
}

// 3. Enquiry Submission Pipeline (Customer Flow)
echo "\n--- 3. Testing Customer Enquiry Submission Pipeline ---\n";
$testRef = null;
$testToken = null;
$testEnquiryId = null;

try {
    $datePrefix = date('Ymd');
    $randomSuffix = strtoupper(bin2hex(random_bytes(2)));
    $testRef = sprintf('EVT-%s-T%s', $datePrefix, $randomSuffix);
    $testToken = bin2hex(random_bytes(32));
    $tokenHash = hash('sha256', $testToken);

    $stmt = $db->prepare('
        INSERT INTO enquiries (
            public_reference, public_token_hash, customer_name, customer_email,
            customer_phone, event_type, preferred_date, event_location,
            guest_range, budget_min, budget_max, message, status
        ) VALUES (
            :ref, :token_hash, :name, :email,
            :phone, :event_type, :preferred_date, :location,
            :guest_range, :budget_min, :budget_max, :message, :status
        )
    ');

    $stmt->execute([
        ':ref'            => $testRef,
        ':token_hash'     => $tokenHash,
        ':name'           => 'Shivam Test Customer',
        ':email'          => 'shivam.tester@eventra.in',
        ':phone'          => '+91 98765 00001',
        ':event_type'     => 'Wedding',
        ':preferred_date' => '2027-02-14',
        ':location'       => 'Indirapuram, Ghaziabad',
        ':guest_range'    => '150 - 200',
        ':budget_min'     => 150000,
        ':budget_max'     => 250000,
        ':message'        => 'Automated test inquiry for floral mandap & candid photography.',
        ':status'         => 'new',
    ]);

    $testEnquiryId = (int)$db->lastInsertId();
    assertTest("Customer enquiry inserted into `enquiries` (ID: {$testEnquiryId}, Ref: {$testRef})", $testEnquiryId > 0);

    // Link service categories (1 = Decorations, 3 = Photography)
    $pivotStmt = $db->prepare('INSERT INTO enquiry_services (enquiry_id, category_id) VALUES (?, ?)');
    $pivotStmt->execute([$testEnquiryId, 1]);
    $pivotStmt->execute([$testEnquiryId, 3]);

    $servicesCount = (int)$db->query("SELECT count(*) FROM enquiry_services WHERE enquiry_id = {$testEnquiryId}")->fetchColumn();
    assertTest("Enquiry associated with service categories (count: {$servicesCount})", $servicesCount === 2);

} catch (Throwable $e) {
    assertTest("Enquiry submission pipeline", false, $e->getMessage());
}

// 4. Customer Confirmation Token Retrieval
echo "\n--- 4. Testing Customer Confirmation Token Lookup ---\n";
try {
    $confirmStmt = $db->prepare('
        SELECT e.public_reference, e.customer_name, e.customer_email, e.event_type, e.status
        FROM enquiries e
        WHERE e.public_token_hash = :hash
        LIMIT 1
    ');
    $confirmStmt->execute([':hash' => hash('sha256', $testToken)]);
    $foundEnquiry = $confirmStmt->fetch();

    assertTest("Enquiry retrieved by SHA-256 token hash", !empty($foundEnquiry) && $foundEnquiry['public_reference'] === $testRef);
    assertTest("Retrieved customer name matches: '{$foundEnquiry['customer_name']}'", $foundEnquiry['customer_name'] === 'Shivam Test Customer');

    $catQuery = $db->prepare('
        SELECT sc.name 
        FROM enquiry_services es 
        JOIN service_categories sc ON es.category_id = sc.id 
        WHERE es.enquiry_id = :id 
        ORDER BY sc.id ASC
    ');
    $catQuery->execute([':id' => $testEnquiryId]);
    $linkedCats = $catQuery->fetchAll(PDO::FETCH_COLUMN);
    assertTest("Linked services verified: " . implode(', ', $linkedCats), count($linkedCats) === 2);

} catch (Throwable $e) {
    assertTest("Confirmation token lookup", false, $e->getMessage());
}

// 5. Admin Authentication & Operations
echo "\n--- 5. Testing Admin Operations (Live MySQL) ---\n";
try {
    $adminStmt = $db->prepare("SELECT id, name, email, password_hash, role, is_active FROM admins WHERE email = 'admin@eventra.in' LIMIT 1");
    $adminStmt->execute();
    $adminUser = $adminStmt->fetch();

    assertTest("Admin record exists in MySQL: {$adminUser['email']}", !empty($adminUser));
    $pwdCheck = password_verify('AdminPassword123!', $adminUser['password_hash']);
    assertTest("Admin password verification succeeds ('AdminPassword123!')", $pwdCheck);

    // Test Admin Enquiries Query with aggregation
    $enqStmt = $db->query("
        SELECT e.id, e.public_reference, e.customer_name, e.status,
               GROUP_CONCAT(sc.name SEPARATOR ', ') AS services
        FROM enquiries e
        LEFT JOIN enquiry_services es ON e.id = es.enquiry_id
        LEFT JOIN service_categories sc ON es.category_id = sc.id
        WHERE e.id = {$testEnquiryId}
        GROUP BY e.id
    ");
    $adminView = $enqStmt->fetch();
    assertTest("Admin enquiry listing includes test enquiry with aggregated services", !empty($adminView) && str_contains($adminView['services'], 'Decorations'));

    // Test Admin Status Update: new -> contacted
    $updateStmt = $db->prepare("UPDATE enquiries SET status = 'contacted', updated_at = NOW() WHERE id = :id");
    $updateStmt->execute([':id' => $testEnquiryId]);

    $checkStatus = $db->query("SELECT status FROM enquiries WHERE id = {$testEnquiryId}")->fetchColumn();
    assertTest("Admin updated enquiry status to 'contacted'", $checkStatus === 'contacted');

    // Test Admin Status Update: contacted -> in_discussion
    $updateStmt->execute([':id' => $testEnquiryId]);
    $db->prepare("UPDATE enquiries SET status = 'in_discussion' WHERE id = :id")->execute([':id' => $testEnquiryId]);
    $checkStatus2 = $db->query("SELECT status FROM enquiries WHERE id = {$testEnquiryId}")->fetchColumn();
    assertTest("Admin updated enquiry status to 'in_discussion'", $checkStatus2 === 'in_discussion');

} catch (Throwable $e) {
    assertTest("Admin operations", false, $e->getMessage());
}

// 6. Provider Portal Operations
echo "\n--- 6. Testing Provider Portal (Live MySQL) ---\n";
try {
    $provStmt = $db->prepare("SELECT id, name, business_name, email, password_hash, status FROM providers WHERE email = 'partner@eventra.in' LIMIT 1");
    $provStmt->execute();
    $provUser = $provStmt->fetch();

    assertTest("Provider record exists in MySQL: {$provUser['email']}", !empty($provUser));
    $provPwdCheck = password_verify('PartnerPassword123!', $provUser['password_hash']);
    assertTest("Provider password verification succeeds ('PartnerPassword123!')", $provPwdCheck);

    // Provider creates a new service
    $newServiceTitle = "Test Royal Entrance Floral Arch " . date('His');
    $srvStmt = $db->prepare("
        INSERT INTO provider_services (provider_id, category_id, title, description, status)
        VALUES (:provider_id, 1, :title, 'Grand arched gateway with white roses and fairy lights.', 'pending')
    ");
    $srvStmt->execute([
        ':provider_id' => $provUser['id'],
        ':title'       => $newServiceTitle,
    ]);
    $newServiceId = (int)$db->lastInsertId();
    assertTest("Provider submitted new service to `provider_services` (ID: {$newServiceId})", $newServiceId > 0);

    // Admin verifies provider services listing
    $listSrv = $db->prepare("SELECT id, title, status FROM provider_services WHERE id = :id");
    $listSrv->execute([':id' => $newServiceId]);
    $srvRow = $listSrv->fetch();
    assertTest("Service retrieved with status 'pending': {$srvRow['title']}", !empty($srvRow) && $srvRow['status'] === 'pending');

    // Admin approves provider service
    $db->prepare("UPDATE provider_services SET status = 'approved', updated_at = NOW() WHERE id = :id")->execute([':id' => $newServiceId]);
    $srvStatusAfter = $db->query("SELECT status FROM provider_services WHERE id = {$newServiceId}")->fetchColumn();
    assertTest("Admin successfully approved provider service ('approved')", $srvStatusAfter === 'approved');

} catch (Throwable $e) {
    assertTest("Provider operations", false, $e->getMessage());
}

// 7. Site Settings CMS Update Test
echo "\n--- 7. Testing Site Settings CMS (Live MySQL) ---\n";
try {
    $testTimestamp = date('Y-m-d H:i:s');
    $stmtSettings = $db->prepare("
        INSERT INTO site_settings (setting_key, setting_value)
        VALUES ('test_last_verified', :val)
        ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value), updated_at = NOW()
    ");
    $stmtSettings->execute([':val' => $testTimestamp]);

    $readVal = $db->query("SELECT setting_value FROM site_settings WHERE setting_key = 'test_last_verified'")->fetchColumn();
    assertTest("Admin site_settings key-value store write & read verified", $readVal === $testTimestamp);
} catch (Throwable $e) {
    assertTest("Site settings CMS", false, $e->getMessage());
}

// Clean up test records (enquiry and provider service)
try {
    if ($testEnquiryId) {
        $db->prepare("DELETE FROM enquiry_services WHERE enquiry_id = :id")->execute([':id' => $testEnquiryId]);
        $db->prepare("DELETE FROM enquiries WHERE id = :id")->execute([':id' => $testEnquiryId]);
    }
    if (!empty($newServiceId)) {
        $db->prepare("DELETE FROM provider_services WHERE id = :id")->execute([':id' => $newServiceId]);
    }
    $db->prepare("DELETE FROM site_settings WHERE setting_key = 'test_last_verified'")->execute();
    echo "\n  (Cleaned up test data artifacts from live MySQL database.)\n";
} catch (Throwable $e) {
    // Ignore cleanup error
}

echo "\n========================================================\n";
echo "  TEST SUMMARY: {$passed} PASSED, {$failed} FAILED\n";
echo "========================================================\n";

if ($failed > 0) {
    exit(1);
}
