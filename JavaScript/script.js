/* Put in javascript/script.js */

/* HAMBURGER MENU (mobile) */
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.main-nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  // Enable product card add buttons (delegation)
  document.querySelectorAll('.product-card').forEach(card => {
    const btn = card.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', () => {
      // read product info from card
      const nombre = card.querySelector('h4').innerText.trim();
      const precioText = card.querySelector('.price').innerText.replace(/\D/g,'');
      const precio = Number(precioText) || Number(card.dataset.price) || 0;
      const imagenEl = card.querySelector('.product-thumb img');
      const imagen = imagenEl ? imagenEl.getAttribute('src') : 'img/placeholder.jpg';

      // get talla and cantidad (if exist)
      const tallaSel = card.querySelector('.talla');
      const cantidadSel = card.querySelector('.cantidad');
      const talla = tallaSel ? tallaSel.value : 'M';
      const cantidad = cantidadSel ? parseInt(cantidadSel.value) : 1;

      // call carrito function
      if (typeof agregarAlCarrito === 'function') {
        agregarAlCarrito(nombre, precio, imagen, talla, cantidad);
      } else {
        alert('Carrito no disponible (falta carrito.js)');
      }
    });
  });

  // init carousel
  initCarousel();
});

/* SIMPLE FADE CAROUSEL */
function initCarousel(){
  const slides = document.querySelectorAll('.hero-carousel img');
  if (!slides || slides.length === 0) return;
  let idx = 0;
  slides[idx].classList.add('active');
  setInterval(()=> {
    slides[idx].classList.remove('active');
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add('active');
  }, 3500);
}

