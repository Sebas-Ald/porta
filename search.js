/* ==========================================================================
   SEARCH.JS
   Buscador dinámico simple del sitio. Filtra sobre un índice estático de
   páginas/secciones y muestra resultados en un panel desplegable.
   El índice puede ampliarse manualmente a medida que se agreguen documentos.
   ========================================================================== */

/* ---------- Índice de páginas y secciones del sitio ---------- */
/* "url" es relativa a la raíz del proyecto (Sociologia-Web/) */
const SEARCH_INDEX = [
  { title: 'Inicio', desc: 'Página principal del portafolio', url: 'index.html', icon: 'fa-house' },
  { title: 'Portafolios Grupales', desc: 'Grupo 1, Grupo 2 y Grupo 3', url: 'portafolios.html', icon: 'fa-folder-open' },
  { title: 'Grupo 1', desc: 'Portafolio digital del Grupo 1', url: 'grupo1.html', icon: 'fa-people-group' },
  { title: 'Grupo 2', desc: 'Portafolio digital del Grupo 2', url: 'grupo2.html', icon: 'fa-people-group' },
  { title: 'Grupo 3', desc: 'Portafolio digital del Grupo 3', url: 'grupo3.html', icon: 'fa-people-group' },
  { title: 'Diarios de Clase', desc: 'Diarios de campo por estudiante', url: 'diarios.html', icon: 'fa-book' },
  { title: 'PAE', desc: 'Proceso de Atención de Enfermería', url: 'pae.html', icon: 'fa-notes-medical' },
  { title: 'Proyecto', desc: 'Proyecto de la cátedra de Sociología', url: 'proyecto.html', icon: 'fa-diagram-project' },
  { title: 'Pruebas y Trabajos', desc: 'Evaluaciones y trabajos académicos', url: 'pruebas.html', icon: 'fa-file-pen' },
  { title: 'Examen', desc: 'Exámenes finales por estudiante', url: 'examen.html', icon: 'fa-graduation-cap' },
  { title: 'Clases Grabadas', desc: 'Videos de clases sincrónicas', url: 'clases.html', icon: 'fa-video' },
  { title: 'Leccionarios', desc: 'Registro de lecciones por fecha', url: 'leccionarios.html', icon: 'fa-book-open' },
  { title: 'Recepción del Syllabus', desc: 'Constancia de recepción del syllabus', url: 'syllabus.html', icon: 'fa-file-signature' },
  { title: 'Tutorías', desc: 'Sesiones de tutoría académica', url: 'tutorias.html', icon: 'fa-chalkboard-user' },
  { title: 'Autoevaluaciones', desc: 'Autoevaluaciones por estudiante', url: 'autoevaluaciones.html', icon: 'fa-star-half-stroke' },
  { title: 'Descargas', desc: 'Syllabus, cronograma y formatos', url: 'descargas.html', icon: 'fa-download' }
];

document.addEventListener('DOMContentLoaded', function () {

  const input = document.getElementById('searchInput');
  const resultsBox = document.getElementById('searchResults');

  if (!input || !resultsBox) return;

  /* Determina el prefijo de ruta según la ubicación actual del archivo */
  const inPagesFolder = window.location.pathname.includes('/');
  const prefix = inPagesFolder ? '../' : '';

  function renderResults (items) {
    if (items.length === 0) {
      resultsBox.innerHTML = '<div class="no-results"><i class="fa-solid fa-circle-info"></i> No se encontraron resultados.</div>';
      return;
    }
    resultsBox.innerHTML = items.map(function (item) {
      return '<a href="' + prefix + item.url + '">' +
             '<i class="fa-solid ' + item.icon + '"></i>&nbsp; <strong>' + item.title + '</strong>' +
             '<br><small style="color:var(--color-text-light)">' + item.desc + '</small>' +
             '</a>';
    }).join('');
  }

  input.addEventListener('input', function () {
    const query = input.value.trim().toLowerCase();

    if (query.length === 0) {
      resultsBox.classList.remove('show');
      return;
    }

    const matches = SEARCH_INDEX.filter(function (item) {
      return item.title.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query);
    });

    renderResults(matches);
    resultsBox.classList.add('show');
  });

  /* Cierra el panel al hacer clic fuera de él */
  document.addEventListener('click', function (e) {
    if (!resultsBox.contains(e.target) && e.target !== input) {
      resultsBox.classList.remove('show');
    }
  });

  /* Cierra el panel con la tecla Escape */
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      resultsBox.classList.remove('show');
      input.blur();
    }
  });

});
