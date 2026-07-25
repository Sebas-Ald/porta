/* ==========================================================================
   MENU.JS
   Controla la apertura/cierre del menú lateral en dispositivos móviles
   y marca automáticamente el enlace activo según la página actual.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Referencias ---------- */
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menuToggle');
  const sidebarClose = document.getElementById('sidebarClose');
  const overlay = document.getElementById('sidebarOverlay');

  /* ---------- Abrir menú (móvil) ---------- */
  function openSidebar () {
    sidebar.classList.add('open');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  /* ---------- Cerrar menú (móvil) ---------- */
  function closeSidebar () {
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
  }

  if (menuToggle) menuToggle.addEventListener('click', openSidebar);
  if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);
  if (overlay) overlay.addEventListener('click', closeSidebar);

  /* Cerrar el menú al hacer clic en un enlace (en móvil) */
  const navLinks = document.querySelectorAll('.sidebar-nav a');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 900) closeSidebar();
    });
  });

  /* ---------- Marcar enlace activo según la página actual ---------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(function (link) {
    const linkPage = link.getAttribute('data-page');
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });

});
