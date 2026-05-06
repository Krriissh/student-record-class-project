<?php
require_once 'auth.php';
require_login();
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Student Record System</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <nav class="navbar navbar-expand-lg navbar-dark navbar-custom">
      <div class="container">
        <a class="navbar-brand brand-lockup" href="index.php" aria-label="Student Record System home">
          <span class="brand-mark" aria-hidden="true">SR</span>
          <span class="brand-text">
            <span class="brand-title">Student Record System</span>
            <span class="brand-subtitle">School Admin Console</span>
          </span>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar" aria-controls="mainNavbar" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNavbar">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item"><a class="nav-link" href="index.php">Dashboard</a></li>
            <li class="nav-item"><a class="nav-link" href="add_student.php">Add Student</a></li>
            <li class="nav-item"><a class="nav-link" href="view_students.php">View Students</a></li>
          </ul>
          <span class="navbar-text me-lg-3">Signed in as <?php echo e($_SESSION['admin_username'] ?? 'Admin'); ?></span>
          <a class="btn btn-outline-light" href="logout.php">Logout</a>
        </div>
      </div>
    </nav>
  </header>
