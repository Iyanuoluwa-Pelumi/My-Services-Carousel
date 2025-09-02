const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.image-wrapper');
const prevBtn = document.querySelector('.previous');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;
const slidesToShow = 2; 
const totalSlides = slides.length;

const dotsContainer = document.querySelector('.carousel-dots');
const totalDots = Math.ceil(totalSlides / slidesToShow);

for (let i = 0; i < totalDots; i++) {
  const dot = document.createElement('button');
  if (i === 0) dot.classList.add('active'); 
  dotsContainer.appendChild(dot);

  
  dot.addEventListener('click', () => {
    currentIndex = i * slidesToShow; 
    updateCarousel();
  });
}

const dots = dotsContainer.querySelectorAll('button');


function updateCarousel() {
  const slideWidth = slides[0].getBoundingClientRect().width + 25;
  const moveX = -(currentIndex * slideWidth);
  track.style.transform = `translateX(${moveX}px)`;

  dots.forEach(dot => dot.classList.remove('active'));
  const activeDotIndex = Math.floor(currentIndex / slidesToShow);
  dots[activeDotIndex].classList.add('active');
}


nextBtn.addEventListener('click', () => {
  if (currentIndex < totalSlides - slidesToShow) {
    currentIndex = currentIndex + 2;
  } else {
    currentIndex = 0;
  }
  updateCarousel();
});

prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = totalSlides - slidesToShow;
  }
  updateCarousel();
});

updateCarousel();
