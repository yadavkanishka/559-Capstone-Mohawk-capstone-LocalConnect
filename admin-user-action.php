
<?php
require_once __DIR__ . '/config/config.php';

require_admin();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit('Method not allowed.');
}

verify_csrf();

$userId = filter_input(INPUT_POST, 'user_id', FILTER_VALIDATE_INT);
$action = $_POST['action'] ?? '';
$currentUserId = (int) current_user()['id'];

if (!$userId || $userId === $currentUserId) {
    flash('error', 'Invalid account selection. You cannot modify your own administrator account.');
    redirect('/admin.php');
}

$pdo = getDBConnection();

$check = $pdo->prepare('SELECT id FROM users WHERE id = ?');
$check->execute([$userId]);

if (!$check->fetchColumn()) {
    flash('error', 'User account not found.');
    redirect('/admin.php');
}

if ($action === 'promote') {

    $stmt = $pdo->prepare("
        UPDATE users
        SET role = 'admin'
        WHERE id = ?
    ");

    $stmt->execute([$userId]);

    flash('success', 'User promoted to administrator.');

} elseif ($action === 'demote') {

    $stmt = $pdo->prepare("
        UPDATE users
        SET role = 'user'
        WHERE id = ?
    ");

    $stmt->execute([$userId]);

    flash('success', 'Administrator role removed.');

} elseif ($action === 'delete') {

    $stmt = $pdo->prepare("
        DELETE FROM users
        WHERE id = ?
    ");

    $stmt->execute([$userId]);

    flash('success', 'User account deleted. Associated posts and requests are removed by database cascading rules.');

} else {

    flash('error', 'Unknown account action.');
}

redirect('/admin.php');
