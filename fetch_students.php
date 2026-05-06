<?php
require_once 'config.php';
require_once 'auth.php';
require_login();

header('Content-Type: application/json');

$students = [];
$result = mysqli_query($conn, 'SELECT id, name, email, phone, course, dob, photo, created_at FROM students ORDER BY id DESC');

while ($row = mysqli_fetch_assoc($result)) {
    $students[] = $row;
}

echo json_encode($students);
?>
