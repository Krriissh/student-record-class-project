<?php
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

$host = '127.0.0.1';
$username = 'root';
$password = 'root123';
$database = 'student_db';
$port = 3307;

try {
    $conn = mysqli_connect($host, $username, $password, $database, $port);
    mysqli_set_charset($conn, 'utf8mb4');
} catch (mysqli_sql_exception $exception) {
    http_response_code(500);
    exit('Database connection failed: ' . htmlspecialchars($exception->getMessage()));
}
?>

