<?php
require_once 'config.php';
require_once 'auth.php';
require_login();

header('Content-Type: application/json');

$term = '%' . trim($_GET['term'] ?? '') . '%';
$stmt = mysqli_prepare($conn, 'SELECT id, name, email, phone, course, dob, photo, created_at FROM students WHERE name LIKE ? OR email LIKE ? OR phone LIKE ? OR course LIKE ? ORDER BY id DESC');
mysqli_stmt_bind_param($stmt, 'ssss', $term, $term, $term, $term);
mysqli_stmt_execute($stmt);
$result = mysqli_stmt_get_result($stmt);

$students = [];
while ($row = mysqli_fetch_assoc($result)) {
    $students[] = $row;
}

echo json_encode($students);
?>
