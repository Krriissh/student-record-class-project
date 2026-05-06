<?php
function validate_student_input(array $data, ?array $file = null, bool $photoRequired = true): array
{
    $errors = [];
    $name = trim($data['name'] ?? '');
    $email = trim($data['email'] ?? '');
    $phone = trim($data['phone'] ?? '');
    $course = trim($data['course'] ?? '');
    $dob = trim($data['dob'] ?? '');

    if (!preg_match('/^[A-Za-z ]{3,100}$/', $name)) {
        $errors[] = 'Name must contain letters and spaces only, minimum 3 characters.';
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 150) {
        $errors[] = 'Enter a valid email address.';
    }

    if (!preg_match('/^[0-9]{10}$/', $phone)) {
        $errors[] = 'Phone must be a 10-digit number.';
    }

    if ($course === '' || strlen($course) > 100) {
        $errors[] = 'Course is required.';
    }

    $dobTimestamp = strtotime($dob);
    if ($dob === '' || $dobTimestamp === false || $dobTimestamp > time()) {
        $errors[] = 'Date of birth must not be a future date.';
    }

    if ($photoRequired || ($file && ($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE)) {
        if (!$file || ($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
            $errors[] = 'Profile photo is required.';
        } else {
            $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
            if (!in_array($extension, ['jpg', 'jpeg', 'png'], true)) {
                $errors[] = 'Profile photo must be JPG or PNG.';
            }
        }
    }

    return $errors;
}

function upload_student_photo(array $file): string
{
    $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
    if ($extension === 'jpeg') {
        $extension = 'jpg';
    }

    $uploadDir = __DIR__ . DIRECTORY_SEPARATOR . 'uploads';
    if (!is_dir($uploadDir)) {
        mkdir($uploadDir, 0775, true);
    }

    $fileName = 'student_' . time() . '_' . bin2hex(random_bytes(6)) . '.' . $extension;
    $targetPath = $uploadDir . DIRECTORY_SEPARATOR . $fileName;

    if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
        throw new RuntimeException('Unable to upload profile photo.');
    }

    return 'uploads/' . $fileName;
}
?>
