/**
 * Lógica para cambiar de pestañas en el menú
 */
function switchTab(name, event) {
  // Ocultar todos los paneles
  document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
  // Desactivar todos los botones
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  
  // Mostrar el panel seleccionado
  document.getElementById('tab-' + name).classList.add('active');
  // Activar el botón clicado
  event.target.classList.add('active');
}

/**
 * Intersection Observer para animaciones al hacer scroll (Revelación)
 */
const reveals = document.querySelectorAll('.reveal');

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Dejamos de observar una vez que ya se animó
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Aplicar el observador a todos los elementos con clase .reveal
reveals.forEach(el => observer.observe(el));

// Comprobación inicial por si ya hay elementos en pantalla al cargar
window.addEventListener('load', () => {
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add('visible');
    }
  });
});