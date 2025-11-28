const loginBtn = document.getElementById('loginBtn');
const loginMenu = document.getElementById('loginMenu');
const loginForm = document.getElementById('loginForm');


loginBtn.addEventListener('click', e => {
  e.stopPropagation(); // Evita que el click se propague al documento
  loginMenu.classList.toggle('active'); // Alterna la visibilidad del menú
});

// Cierra el menu si se hace click afuera del menu
/* document.addEventListener('click', e => {
  if (!loginMenu.contains(e.target) && !loginBtn.contains(e.target)) {
    loginMenu.classList.remove('active');
  }
}); */

// Evita que un clic dentro del menú cierre el menú 
loginMenu.addEventListener('click', e => e.stopPropagation());

// Enviar el formulario ---
loginForm.addEventListener('submit', e => {
  e.preventDefault(); // Evita recargar la página
  const email = document.getElementById('email').value; // Captura el email
  alert(`¡Bienvenido! Iniciando sesión con: ${email}`); // Mensaje de bienvenida (simulación)
  loginMenu.classList.remove('active'); // Cierra el menú
  loginForm.reset(); // Limpia los campos
});

// Cierra el menú con la tecla Escape 
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') loginMenu.classList.remove('active');
});



// Índice actual de la categoría visible
let currentCategorySlide = 0;

// Función que mueve el slider hacia adelante o atrás
function moveCategorySlider(direction) {
  const slider = document.getElementById('categoriesSlider');
  const slides = slider.children;
  const total = slides.length;

  // Actualiza el índice según la dirección (+1 o -1)
  currentCategorySlide += direction;

  // Si se pasa del final, vuelve al principio (y viceversa)
  if (currentCategorySlide < 0) currentCategorySlide = total - 1;
  else if (currentCategorySlide >= total) currentCategorySlide = 0;

  // Mueve el contenedor en X (100% por cada slide)
  slider.style.transform = `translateX(-${currentCategorySlide * 100}%)`;
}

// Cambia automáticamente de categoría cada 5 segundos
setInterval(() => moveCategorySlider(1), 5000);






// Índice actual del slide de pilotos
let currentDriverSlide = 0;

// Función que mueve el carrusel de pilotos
function moveDriverSlider(direction) {
  const container = document.getElementById('driversContainer');
  const cards = container.children;
  const total = cards.length;

  // Define cuántas tarjetas se ven según el tamaño de pantalla
  const visible =
    window.innerWidth <= 768 ? 1 :
    window.innerWidth <= 1024 ? 2 : 3;

  // Calcula la última posición posible
  const max = Math.max(0, total - visible);

  // Actualiza el índice según la dirección
  currentDriverSlide += direction;

  // Si llega al final o al principio, vuelve
  if (currentDriverSlide < 0) currentDriverSlide = max;
  else if (currentDriverSlide > max) currentDriverSlide = 0;

  // Calcula el desplazamiento total
  const gap = 28; // Debe coincidir con el gap del CSS
  const width = cards[0].offsetWidth; // Ancho de cada tarjeta
  container.style.transform = `translateX(-${currentDriverSlide * (width + gap)}px)`;
}

// Reinicia el carrusel al cambiar el tamaño de pantalla
window.addEventListener('resize', () => {
  const container = document.getElementById('driversContainer');
  container.style.transform = 'translateX(0)';
  currentDriverSlide = 0;
});
