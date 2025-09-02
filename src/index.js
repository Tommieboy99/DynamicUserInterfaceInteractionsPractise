import './styles.css';

//You should hard-code the menu items into your HTML but hide/reveal them using JavaScript. You can do this either by adding a class (visible or something) or by manually setting the style in JS.

const menuOpenBtn = document.querySelector('.navBtn');
const menuCloseBtn = document.querySelector('.menuCloseBtn');
const imageCarrouselBtn = document.querySelector('.imageCarrouselBtn');
const imageCarrousel = document.querySelector('.imageCarrousel');

const menu = document.querySelector('.menu');
const menuContents = document.querySelector('.menuContents');

menuOpenBtn.addEventListener('click', () => {
  menu.classList.add('show');
  menuContents.classList.add('active');
});

menuCloseBtn.addEventListener('click', navMenuClose);

imageCarrouselBtn.addEventListener('click', () => {
  navMenuClose();
  imageCarrousel.classList.remove('hidden');
});

function navMenuClose() {
  menuContents.classList.remove('active'); // slide out
  // wait for the transition to finish before hiding overlay
  menuContents.addEventListener(
    'transitionend',
    () => {
      menu.classList.remove('show');
    },
    { once: true }
  );
}

const prevImageBtn = document.querySelector('.prev');
const nextImageBtn = document.querySelector('.next');
const images = document.querySelectorAll('img');
const dots = document.querySelectorAll('.dot');

let currentIndex = 0;

function showImage(index) {
  images.forEach((img, i) => img.classList.toggle('hidden', i !== index));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
}

prevImageBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
  resetInterval();
});

nextImageBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1 + images.length) % images.length;
  showImage(currentIndex);
  resetInterval();
});

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    currentIndex = i;
    showImage(currentIndex);
    resetInterval();
  });
});

let slideInterval = setInterval(nextSlide, 5000);

function nextSlide() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}

function resetInterval() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 5000);
}
