// Banner de boas-vindas
const banner = document.getElementById('welcome-banner');
const closeBtn = document.getElementById('close-banner');

window.addEventListener('load', () => {
  banner.classList.add('show');
});

closeBtn.addEventListener('click', () => {
  banner.style.opacity = '0';
  setTimeout(() => banner.style.display = 'none', 500);
});

setTimeout(() => {
  banner.style.opacity = '0';
  setTimeout(() => banner.style.display = 'none', 500);
}, 5000);

// Carousel História com Fade + Zoom
const carouselImages = document.querySelectorAll('.carousel-images img');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let index = 0;
carouselImages[index].classList.add('active');

function showSlide(i) {
  carouselImages[index].classList.remove('active');
  if(i < 0) index = carouselImages.length - 1;
  else if(i >= carouselImages.length) index = 0;
  else index = i;
  carouselImages[index].classList.add('active');
}

nextBtn.addEventListener('click', () => showSlide(index + 1));
prevBtn.addEventListener('click', () => showSlide(index - 1));

// Auto slide a cada 5 segundos
setInterval(() => showSlide(index + 1), 5000);
