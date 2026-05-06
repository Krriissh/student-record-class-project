<?php
require_once 'header.php';

$pageScripts = <<<'HTML'
<script>
$(function () {
  let students = [];
  let pendingDeleteId = null;
  let pendingDeleteRow = null;
  let sortDirection = { name: 1, course: 1 };

  function escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function renderRows(rows) {
    const $tbody = $('#studentsTableBody');
    $tbody.empty();

    if (rows.length === 0) {
      $tbody.append('<tr><td colspan="8" class="text-center text-muted py-4">No students found.</td></tr>');
      return;
    }

    rows.forEach((student, index) => {
      const photo = student.photo && String(student.photo).trim() !== '' ? escapeHtml(student.photo) : 'https://via.placeholder.com/54x54?text=NA';
      const row = `
        <tr data-id="${student.id}" style="display:none">
          <td>${index + 1}</td>
          <td><img class="rounded-circle student-thumb" src="${photo}" alt="${escapeHtml(student.name)} photo"></td>
          <td class="fw-semibold">${escapeHtml(student.name)}</td>
          <td>${escapeHtml(student.email)}</td>
          <td>${escapeHtml(student.phone)}</td>
          <td>${escapeHtml(student.course)}</td>
          <td>${escapeHtml(student.dob)}</td>
          <td>
            <a class="btn btn-sm btn-outline-primary me-1" href="edit_student.php?id=${student.id}">Edit</a>
            <button class="btn btn-sm btn-outline-danger delete-btn" data-id="${student.id}" type="button">Delete</button>
          </td>
        </tr>`;
      $tbody.append(row);
    });

    $tbody.find('tr').fadeIn(220);
  }

  function loadStudents(term = '') {
    $.ajax({
      url: term ? 'search_students.php' : 'fetch_students.php',
      method: 'GET',
      dataType: 'json',
      data: term ? { term } : {},
      success: function (response) {
        students = response;
        renderRows(students);
      },
      error: function () {
        $('#studentsTableBody').html('<tr><td colspan="8" class="text-center text-danger py-4">Unable to load students.</td></tr>');
      }
    });
  }

  $('#liveSearch').on('keyup', function () {
    loadStudents($(this).val().trim());
  });

  $('.sort-column').on('click', function () {
    const key = $(this).data('sort');
    sortDirection[key] *= -1;
    const sorted = [...students].sort((a, b) => {
      return String(a[key]).localeCompare(String(b[key])) * sortDirection[key];
    });
    renderRows(sorted);
  });

  $(document).on('click', '.delete-btn', function () {
    pendingDeleteId = $(this).data('id');
    pendingDeleteRow = $(this).closest('tr');
    const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
    modal.show();
  });

  $('#confirmDelete').on('click', function () {
    if (!pendingDeleteId) return;

    $.ajax({
      url: 'delete_student.php',
      method: 'POST',
      dataType: 'json',
      data: { id: pendingDeleteId },
      success: function (response) {
        if (response.success) {
          pendingDeleteRow.fadeOut(250, function () {
            $(this).remove();
            students = students.filter(student => Number(student.id) !== Number(pendingDeleteId));
          });
          bootstrap.Modal.getInstance(document.getElementById('deleteModal')).hide();
        } else {
          $('#deleteError').text(response.message || 'Delete failed.');
        }
      },
      error: function () {
        $('#deleteError').text('Delete request failed.');
      }
    });
  });

  loadStudents();
});
</script>
HTML;
?>
<main class="container py-4 main-fade">
  <section class="card student-card">
    <div class="card-body p-4">
      <div class="row g-3 align-items-center mb-3">
        <div class="col-12 col-lg">
          <h1 class="h3 fw-bold mb-1">Student Records</h1>
          <p class="text-muted mb-0">Records load with AJAX and update without refreshing the page.</p>
        </div>
        <div class="col-12 col-lg-4">
          <label class="visually-hidden" for="liveSearch">Live search</label>
          <input class="form-control" id="liveSearch" type="search" placeholder="Live search by name, email, phone, course">
        </div>
      </div>
      <div class="table-responsive">
        <table class="table align-middle table-hover">
          <thead class="table-light">
            <tr>
              <th>S.No</th>
              <th>Photo</th>
              <th class="sortable sort-column" data-sort="name">Name &#8597;</th>
              <th>Email</th>
              <th>Phone</th>
              <th class="sortable sort-column" data-sort="course">Course &#8597;</th>
              <th>DOB</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody id="studentsTableBody">
            <tr><td colspan="8" class="text-center text-muted py-4">Loading students...</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</main>

<div class="modal fade" id="deleteModal" tabindex="-1" aria-labelledby="deleteModalTitle" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content">
      <div class="modal-header">
        <h2 class="modal-title h5" id="deleteModalTitle">Delete student?</h2>
        <button class="btn-close" type="button" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div class="modal-body">
        <p>This record will be permanently removed.</p>
        <p class="text-danger mb-0" id="deleteError"></p>
      </div>
      <div class="modal-footer">
        <button class="btn btn-outline-secondary" type="button" data-bs-dismiss="modal">Cancel</button>
        <button class="btn btn-danger" id="confirmDelete" type="button">Delete</button>
      </div>
    </div>
  </div>
</div>
<?php require_once 'footer.php'; ?>
