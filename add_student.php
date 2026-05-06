<?php
require_once 'config.php';
require_once 'student_validation.php';
require_once 'auth.php';
require_login();

$message = '';
$messageType = 'success';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $errors = validate_student_input($_POST, $_FILES['photo'] ?? null, false);

    if ($errors) {
        $message = implode('<br>', array_map('e', $errors));
        $messageType = 'danger';
    } else {
        try {
            $photoPath = '';
            if (isset($_FILES['photo']) && $_FILES['photo']['error'] !== UPLOAD_ERR_NO_FILE) {
                $photoPath = upload_student_photo($_FILES['photo']);
            }
            $stmt = mysqli_prepare($conn, 'INSERT INTO students (name, email, phone, course, dob, photo) VALUES (?, ?, ?, ?, ?, ?)');
            mysqli_stmt_bind_param($stmt, 'ssssss', $_POST['name'], $_POST['email'], $_POST['phone'], $_POST['course'], $_POST['dob'], $photoPath);
            mysqli_stmt_execute($stmt);
            $message = 'Student added successfully.';
        } catch (Throwable $exception) {
            $message = 'Failed to add student: ' . e($exception->getMessage());
            $messageType = 'danger';
        }
    }
}

$pageScripts = <<<'HTML'
<script>
$(function () {
  const validators = {
    name: {
      test: value => /^[A-Za-z ]{3,100}$/.test(value.trim()),
      message: 'Name must be at least 3 characters and letters only.'
    },
    email: {
      test: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
      message: 'Enter a valid email address.'
    },
    phone: {
      test: value => /^[0-9]{10}$/.test(value.trim()),
      message: 'Phone must be exactly 10 digits.'
    },
    course: {
      test: value => value.trim().length > 0,
      message: 'Course is required.'
    },
    dob: {
      test: value => value !== '' && new Date(value) <= new Date(),
      message: 'DOB must not be a future date.'
    },
    photo: {
      test: () => {
        const file = $('#photo')[0].files[0];
        if (!file) return true;
        return /\.(jpg|jpeg|png)$/i.test(file.name);
      },
      message: 'Photo must be .jpg, .jpeg, or .png if provided.'
    }
  };

  function setStatus(field, valid, message) {
    const $status = $('#' + field + 'Error');
    $status
      .toggleClass('valid', valid)
      .toggleClass('invalid', !valid)
      .html(valid ? '&#10003; Looks good' : message);
  }

  function validateField(field) {
    const value = field === 'photo' ? '' : $('#' + field).val();
    const valid = validators[field].test(value);
    setStatus(field, valid, validators[field].message);
    return valid;
  }

  Object.keys(validators).forEach(field => {
    $('#' + field).on('keyup change blur', () => validateField(field));
  });

  $('#studentForm').on('submit', function (event) {
    const valid = Object.keys(validators).every(field => validateField(field));
    if (!valid) {
      event.preventDefault();
    }
  });
});
</script>
HTML;
require_once 'header.php';
?>
<main class="container py-4 main-fade">
  <div class="row justify-content-center">
    <div class="col-12 col-lg-8">
      <section class="card student-card">
        <div class="card-body p-4">
          <h1 class="h3 fw-bold mb-3">Add Student</h1>
          <?php if ($message !== ''): ?>
            <div class="alert alert-<?php echo $messageType; ?>" role="alert"><?php echo $message; ?></div>
          <?php endif; ?>
          <form id="studentForm" method="post" enctype="multipart/form-data" novalidate>
            <div class="row g-3">
              <div class="col-12 col-md-6">
                <label class="form-label" for="name">Name</label>
                <input class="form-control" id="name" name="name" type="text">
                <div class="field-status" id="nameError"></div>
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label" for="email">Email</label>
                <input class="form-control" id="email" name="email" type="email">
                <div class="field-status" id="emailError"></div>
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label" for="phone">Phone</label>
                <input class="form-control" id="phone" name="phone" type="tel">
                <div class="field-status" id="phoneError"></div>
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label" for="course">Course</label>
                <input class="form-control" id="course" name="course" type="text">
                <div class="field-status" id="courseError"></div>
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label" for="dob">Date of Birth</label>
                <input class="form-control" id="dob" name="dob" type="date">
                <div class="field-status" id="dobError"></div>
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label" for="photo">Profile Photo (Optional)</label>
                <input class="form-control" id="photo" name="photo" type="file" accept=".jpg,.jpeg,.png">
                <div class="field-status" id="photoError"></div>
              </div>
            </div>
            <button class="btn btn-primary mt-4" type="submit">Save Student</button>
          </form>
        </div>
      </section>
    </div>
  </div>
</main>
<?php require_once 'footer.php'; ?>
