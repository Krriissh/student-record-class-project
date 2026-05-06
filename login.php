<?php
require_once 'config.php';
require_once 'auth.php';

if (!empty($_SESSION['admin_id'])) {
    header('Location: index.php');
    exit;
}

$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';

    if ($username === '' || $password === '') {
        $error = 'Please enter both username and password.';
    } else {
        $stmt = mysqli_prepare($conn, 'SELECT id, username, password FROM admin_users WHERE username = ? LIMIT 1');
        mysqli_stmt_bind_param($stmt, 's', $username);
        mysqli_stmt_execute($stmt);
        $result = mysqli_stmt_get_result($stmt);
        $admin = mysqli_fetch_assoc($result);

        $passwordMatches = $admin && (
            password_verify($password, $admin['password']) ||
            hash_equals($admin['password'], $password)
        );

        if ($passwordMatches) {
            session_regenerate_id(true);
            $_SESSION['admin_id'] = (int) $admin['id'];
            $_SESSION['admin_username'] = $admin['username'];
            header('Location: index.php');
            exit;
        }

        $error = 'Invalid username or password.';
    }
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Login | Student Record System</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="container py-4 py-lg-5 min-vh-100 d-flex align-items-center justify-content-center main-fade">
    <section class="login-layout w-100">
      <aside class="login-showcase">
        <a class="brand-lockup mb-4" href="login.php">
          <span class="brand-mark" aria-hidden="true">SR</span>
          <span class="brand-text">
            <span class="brand-title">Student Record System</span>
            <span class="brand-subtitle">School Admin Console</span>
          </span>
        </a>
        <h1 class="login-headline">Run admissions, academics, and student profiles with clarity.</h1>
        <p class="login-copy mb-0">Secure sign-in for registrar operations, centralized records, and administrative workflows.</p>
      </aside>
      <div class="card dashboard-card login-card">
        <div class="card-body p-4 p-lg-5">
          <p class="metric-kicker text-muted mb-2">Administrator Access</p>
          <h2 class="h3 fw-bold mb-1 login-title">Sign in</h2>
          <p class="text-muted mb-4">Enter your credentials to continue.</p>
          <?php if ($error !== ''): ?>
            <div class="alert alert-danger" role="alert"><?php echo e($error); ?></div>
          <?php endif; ?>
          <form method="post" novalidate>
            <div class="mb-3">
              <label class="form-label fw-semibold" for="username">Username</label>
              <input class="form-control login-input" id="username" name="username" required type="text" autocomplete="username">
            </div>
            <div class="mb-4">
              <label class="form-label fw-semibold" for="password">Password</label>
              <input class="form-control login-input" id="password" name="password" required type="password" autocomplete="current-password">
            </div>
            <button class="btn btn-primary w-100 py-2" type="submit">Login</button>
          </form>
        </div>
      </div>
    </section>
  </main>
</body>
</html>
