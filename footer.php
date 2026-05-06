  <footer class="border-top bg-white mt-5 py-4">
    <div class="container text-center text-muted small">
      Student Record System &copy; <?php echo date('Y'); ?>
    </div>
  </footer>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <?php if (!empty($pageScripts)) { echo $pageScripts; } ?>
</body>
</html>
