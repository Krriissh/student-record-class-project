<?php
require_once 'config.php';
require_once 'auth.php';
require_login();

header('Content-Type: application/json');

$id = (int) ($_POST['id'] ?? 0);

if ($id <= 0) {
    echo json_encode(['success' => false, 'message' => 'Invalid student id.']);
    exit;
}

try {
    $photo = '';
    $select = mysqli_prepare($conn, 'SELECT photo FROM students WHERE id = ?');
    mysqli_stmt_bind_param($select, 'i', $id);
    mysqli_stmt_execute($select);
    $result = mysqli_stmt_get_result($select);
    if ($row = mysqli_fetch_assoc($result)) {
        $photo = $row['photo'];
    }

    $stmt = mysqli_prepare($conn, 'DELETE FROM students WHERE id = ?');
    mysqli_stmt_bind_param($stmt, 'i', $id);
    mysqli_stmt_execute($stmt);

    if ($photo !== '' && is_file(__DIR__ . DIRECTORY_SEPARATOR . $photo)) {
        unlink(__DIR__ . DIRECTORY_SEPARATOR . $photo);
    }

    echo json_encode(['success' => true]);
} catch (Throwable $exception) {
    echo json_encode(['success' => false, 'message' => $exception->getMessage()]);
}
?>
