// Scroll suave para todos los enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
  enlace.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  });
});

// Menú hamburguesa móvil
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Filtros de menú
const botonesFiltro = document.querySelectorAll('.categorias button');
const productos = document.querySelectorAll('.producto');

botonesFiltro.forEach(boton => {
  boton.addEventListener('click', () => {
    const filtro = boton.dataset.filter;
    productos.forEach(prod => {
      if (filtro === "todo" || prod.dataset.category === filtro) {
        prod.style.display = "block";
      } else {
        prod.style.display = "none";
      }
    });
  });
});

// Modal de productos
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalPrice = document.getElementById('modal-price');
const modalDesc = document.getElementById('modal-desc');
const modalWhatsapp = document.getElementById('modal-whatsapp');
const closeModal = document.querySelector('.close');

document.querySelectorAll('.producto').forEach(prod => {
  prod.addEventListener('click', () => {
    const img = prod.querySelector('img').src;
    const title = prod.querySelector('h3').innerText;
    const price = prod.querySelector('p').innerText;
    const desc = "Producto delicioso y preparado con calidad premium."; // descripción placeholder

    modalImg.src = img;
    modalTitle.innerText = title;
    modalPrice.innerText = price;
    modalDesc.innerText = desc;
    modalWhatsapp.href = `https://wa.me/50671069896?text=Hola,%20quiero%20pedir%20un%20${encodeURIComponent(title)}`;

    modal.classList.add('show');
  });
});

closeModal.addEventListener('click', () => {
  modal.classList.remove('show');
});

// Botón pedir directo (sin modal)
document.querySelectorAll('.btn-pedir').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation(); // evita abrir modal
    const producto = btn.dataset.producto;
    const url = `https://wa.me/50671069896?text=Hola,%20quiero%20pedir%20un%20${encodeURIComponent(producto)}`;
    window.open(url, '_blank');
  });
});

// Animaciones reveal on scroll
const elementos = document.querySelectorAll('section, .producto, .combo-card, blockquote, .galeria-grid img');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

elementos.forEach(el => observer.observe(el));

// Botón volver arriba
const btnTop = document.querySelector('.btn-top');
btnTop.addEventListener('click', (e) => {
  e.preventDefault();
  document.querySelector('#inicio').scrollIntoView({ behavior: 'smooth' });
});

