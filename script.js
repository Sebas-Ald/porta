/* ==========================================================================
   SCRIPT.JS
   Funcionalidades generales del sitio:
   - Loader inicial
   - Botón "volver arriba"
   - Animaciones al hacer scroll (reveal)
   - Sistema de pestañas (tabs) para páginas de grupo
   - Año dinámico en el footer
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ==========================================================================
     LOADER INICIAL
     Oculta la pantalla de carga una vez que el contenido está listo.
     ========================================================================== */
  const loader = document.getElementById('loaderScreen');
  if (loader) {
    window.addEventListener('load', function () {
      setTimeout(function () {
        loader.classList.add('hide');
      }, 500);
    });
  }

  /* ==========================================================================
     BOTÓN VOLVER ARRIBA
     ========================================================================== */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================================================
     ANIMACIONES AL HACER SCROLL (Intersection Observer)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach(function (el) { observer.observe(el); });
  } else {
    /* Fallback: mostrar todo directamente si no hay soporte */
    revealElements.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ==========================================================================
     SISTEMA DE PESTAÑAS (TABS)
     Usado en las páginas de grupo (Diarios, PAE, Examen, Tutorías, etc.)
     ========================================================================== */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-tab');

      tabButtons.forEach(function (b) { b.classList.remove('active'); });
      tabPanels.forEach(function (p) { p.classList.remove('active'); });

      btn.classList.add('active');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });

  /* ==========================================================================
     AÑO DINÁMICO EN EL FOOTER
     ========================================================================== */
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

});
