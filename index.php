<?php
require_once 'config.php';
require_once 'auth.php';
require_login();

$totalStudents = 0;
$result = mysqli_query($conn, 'SELECT COUNT(*) AS total FROM students');
if ($row = mysqli_fetch_assoc($result)) {
    $totalStudents = (int) $row['total'];
}
$adminNameJson = json_encode((string) ($_SESSION['admin_username'] ?? 'Admin'));

$missingPhotoCount = 0;
$recentAdmissionsCount = 0;

$result = mysqli_query($conn, "SELECT COUNT(*) AS total FROM students WHERE photo IS NULL OR photo = ''");
if ($row = mysqli_fetch_assoc($result)) {
    $missingPhotoCount = (int) $row['total'];
}

$result = mysqli_query($conn, "SELECT COUNT(*) AS total FROM students WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)");
if ($row = mysqli_fetch_assoc($result)) {
    $recentAdmissionsCount = (int) $row['total'];
}

$alerts = [];
if ($recentAdmissionsCount > 0) {
    $alerts[] = [
        'id' => 1,
        'level' => 'medium',
        'time' => 'Last 7 days',
        'title' => 'Recent Admissions',
        'body' => $recentAdmissionsCount . ' student record(s) were added in the last 7 days.',
    ];
}
if ($missingPhotoCount > 0) {
    $alerts[] = [
        'id' => 2,
        'level' => 'low',
        'time' => 'Current',
        'title' => 'Profile Completion',
        'body' => $missingPhotoCount . ' student profile(s) are missing photos.',
    ];
}

$alertsJson = json_encode($alerts, JSON_UNESCAPED_SLASHES);

$pageScripts = <<<HTML
<script>
(() => {
  const mount = document.getElementById('react-dashboard-root');
  if (!mount || !window.React || !window.ReactDOM) return;

  const e = React.createElement;
  const stats = {
    totalStudents: {$totalStudents},
    adminName: {$adminNameJson},
    attendance: 92,
    passRate: 88
  };
  const alertsFromDb = {$alertsJson};

  function MiniBar(props) {
    const widths = props.values.map((value, index) =>
      e('span', { key: index, style: { width: value + '%' } })
    );
    return e('div', { className: 'sparkline' }, widths);
  }

  function QuickAction(props) {
    return e('a', { href: props.href, className: 'btn btn-sm btn-outline-primary me-2 mb-2' }, props.label);
  }

  function AlertItem(props) {
    return e('article', { className: 'alert-item alert-' + props.level }, [
      e('div', { className: 'alert-top', key: 'top' }, [
        e('span', { className: 'alert-level', key: 'level' }, props.level.toUpperCase()),
        e('span', { className: 'alert-time', key: 'time' }, props.time)
      ]),
      e('h4', { className: 'alert-title mb-1', key: 'title' }, props.title),
      e('p', { className: 'alert-body mb-0', key: 'body' }, props.body)
    ]);
  }

  function DashboardReactPanel() {
    const [now, setNow] = React.useState(new Date());
    const [alerts] = React.useState(alertsFromDb);

    React.useEffect(() => {
      const id = setInterval(() => setNow(new Date()), 1000);
      return () => clearInterval(id);
    }, []);

    return e('div', { className: 'row g-4 mt-1' }, [
      e('div', { className: 'col-12 col-lg-5', key: 'left' },
        e('div', { className: 'react-widget h-100' }, [
          e('p', { className: 'metric-kicker text-muted mb-2', key: 'k' }, 'Live Monitor'),
          e('h3', { className: 'h5 fw-bold mb-3', key: 'h' }, 'Campus Snapshot'),
          e('p', { className: 'mb-1', key: 'time' }, now.toLocaleString()),
          e('span', { className: 'react-chip', key: 'admin' }, 'Active Admin: ' + stats.adminName),
          e(MiniBar, { key: 'bars', values: [stats.attendance, stats.passRate, Math.min(stats.totalStudents * 6, 100)] })
        ])
      ),
      e('div', { className: 'col-12 col-lg-7', key: 'right' },
        e('div', { className: 'react-widget h-100 react-board' }, [
          e('div', { className: 'board-head', key: 'head' }, [
            e('p', { className: 'metric-kicker text-muted mb-2', key: 'kk' }, 'Operations Board'),
            e('h3', { className: 'h5 fw-bold mb-0', key: 'hh' }, 'Priority Alerts'),
            e('span', { className: 'board-badge', key: 'badge' }, alerts.length + ' Active')
          ]),
          e('div', { className: 'alert-list', key: 'list' }, alerts.map((item) =>
            e(AlertItem, {
              key: item.id,
              level: item.level,
              time: item.time,
              title: item.title,
              body: item.body
            })
          )),
          alerts.length === 0 ? e('p', { className: 'text-muted mb-3', key: 'empty' }, 'No active DB-driven alerts right now.') : null,
          e('div', { key: 'actions' }, [
            e(QuickAction, { key: 'a1', href: 'add_student.php', label: 'Add New Student' }),
            e(QuickAction, { key: 'a2', href: 'view_students.php', label: 'Open Student Table' }),
            e(QuickAction, { key: 'a3', href: 'logout.php', label: 'Sign Out' })
          ])
        ])
      )
    ]);
  }

  ReactDOM.createRoot(mount).render(e(DashboardReactPanel));
})();
</script>
HTML;
require_once 'header.php';
?>
<main class="container py-4 main-fade">
  <section class="row g-4 align-items-stretch">
    <div class="col-12">
      <div class="p-4 p-lg-5 rounded-4 text-white hero-banner">
        <h1 class="display-6 fw-bold">Welcome, <?php echo e($_SESSION['admin_username'] ?? 'Admin'); ?></h1>
        <p class="mb-0 opacity-75">Manage admissions, profiles, courses, photos, and student records from one responsive dashboard.</p>
      </div>
    </div>
  </section>

  <section class="row g-4 mt-1" aria-label="Dashboard statistics">
    <div class="col-12 col-md-6 col-xl-4">
      <article class="card dashboard-card h-100">
        <div class="card-body">
          <p class="text-muted fw-semibold mb-2 metric-kicker">Total Students</p>
          <h2 class="display-5 fw-bold mb-0"><?php echo $totalStudents; ?></h2>
        </div>
      </article>
    </div>
    <div class="col-12 col-md-6 col-xl-4">
      <article class="card dashboard-card h-100">
        <div class="card-body">
          <p class="text-muted fw-semibold mb-2 metric-kicker">Logged-in Admin</p>
          <h2 class="h3 fw-bold mb-0"><?php echo e($_SESSION['admin_username'] ?? 'Admin'); ?></h2>
        </div>
      </article>
    </div>
    <div class="col-12 col-xl-4">
      <article class="card dashboard-card h-100">
        <div class="card-body">
          <p class="text-muted fw-semibold mb-2 metric-kicker">Quick Actions</p>
          <div class="d-flex flex-wrap gap-2">
            <a class="btn btn-primary" href="add_student.php">Add Student</a>
            <a class="btn btn-outline-primary" href="view_students.php">View Records</a>
          </div>
        </div>
      </article>
    </div>
  </section>
  <section id="react-dashboard-root" aria-label="React dashboard widgets"></section>
</main>
<?php require_once 'footer.php'; ?>
