<?php
require_once 'config.php';
require_once 'student_validation.php';
require_once 'auth.php';
require_login();

$id = (int) ($_GET['id'] ?? 0);
$message = '';
$messageType = 'success';

if ($id <= 0) {
    header('Location: view_students.php');
    exit;
}

function find_student(mysqli $conn, int $id): ?array
{
    $stmt = mysqli_prepare($conn, 'SELECT id, name, email, phone, course, dob, photo FROM students WHERE id = ?');
    mysqli_stmt_bind_param($stmt, 'i', $id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);
    $student = mysqli_fetch_assoc($result);

    return $student ?: null;
}

$student = find_student($conn, $id);

if (!$student) {
    header('Location: view_students.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $errors = validate_student_input($_POST, $_FILES['photo'] ?? null, false);

    if ($errors) {
        $message = implode('<br>', array_map('e', $errors));
        $messageType = 'danger';
    } else {
        try {
            $photoPath = $student['photo'];
            $hasNewPhoto = isset($_FILES['photo']) && $_FILES['photo']['error'] !== UPLOAD_ERR_NO_FILE;

            if ($hasNewPhoto) {
                $photoPath = upload_student_photo($_FILES['photo']);
                if (is_file(__DIR__ . DIRECTORY_SEPARATOR . $student['photo'])) {
                    unlink(__DIR__ . DIRECTORY_SEPARATOR . $student['photo']);
                }
            }

            $stmt = mysqli_prepare($conn, 'UPDATE students SET name = ?, email = ?, phone = ?, course = ?, dob = ?, photo = ? WHERE id = ?');
            mysqli_stmt_bind_param($stmt, 'ssssssi', $_POST['name'], $_POST['email'], $_POST['phone'], $_POST['course'], $_POST['dob'], $photoPath, $id);
            mysqli_stmt_execute($stmt);

            $message = 'Student updated successfully.';
            $student = find_student($conn, $id);
        } catch (Throwable $exception) {
            $message = 'Failed to update student: ' . e($exception->getMessage());
            $messageType = 'danger';
        }
    }
}
require_once 'header.php';
?>
<main class="container py-4 main-fade">
  <div class="row justify-content-center">
    <div class="col-12 col-lg-8">
      <section class="card student-card">
        <div class="card-body p-4">
          <div class="d-flex flex-column flex-md-row gap-3 align-items-md-center justify-content-between mb-3">
            <div>
              <h1 class="h3 fw-bold mb-1">Edit Student</h1>
              <p class="text-muted mb-0">Update the selected record using server-side validation.</p>
            </div>
            <a class="btn btn-outline-secondary" href="view_students.php">Back to records</a>
          </div>

          <?php if ($message !== ''): ?>
            <div class="alert alert-<?php echo $messageType; ?>" role="alert"><?php echo $message; ?></div>
          <?php endif; ?>

          <form method="post" enctype="multipart/form-data" novalidate>
            <div class="row g-3">
              <div class="col-12 col-md-6">
                <label class="form-label" for="name">Name</label>
                <input class="form-control" id="name" name="name" type="text" value="<?php echo e($student['name']); ?>" required>
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label" for="email">Email</label>
                <input class="form-control" id="email" name="email" type="email" value="<?php echo e($student['email']); ?>" required>
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label" for="phone">Phone</label>
                <input class="form-control" id="phone" name="phone" type="tel" value="<?php echo e($student['phone']); ?>" required>
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label" for="course">Course</label>
                <input class="form-control" id="course" name="course" type="text" value="<?php echo e($student['course']); ?>" required>
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label" for="dob">Date of Birth</label>
                <input class="form-control" id="dob" name="dob" type="date" value="<?php echo e($student['dob']); ?>" required>
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label" for="photo">Replace Profile Photo</label>
                <input class="form-control" id="photo" name="photo" type="file" accept=".jpg,.jpeg,.png">
                <div class="form-text">Leave blank to keep the current photo.</div>
              </div>
              <div class="col-12">
                <img class="rounded student-thumb" src="<?php echo e($student['photo'] !== '' ? $student['photo'] : 'https://via.placeholder.com/54x54?text=NA'); ?>" alt="<?php echo e($student['name']); ?> photo">
              </div>
            </div>
            <button class="btn btn-primary mt-4" type="submit">Update Student</button>
          </form>
        </div>
      </section>
    </div>
  </div>
</main>
<?php require_once 'footer.php'; ?>
