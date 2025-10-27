$(document).ready(function() {
  // DataTables for all tables
  $('table').DataTable({
    paging: true,
    searching: true,
    ordering: true,
    info: true,
    responsive: true,
    pageLength: 10,
    language: { search: "Search assets/employees:" }
  });

  // Sidebar toggle
  $('#sidebarCollapse').on('click', function() {
    $('#sidebar').toggleClass('active');
  });
});