const carousel = document.querySelector('.carousel');
const images = document.querySelectorAll('.carousel-image');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

let currentIndex = 0;
const totalImages = images.length;

// Clone first image and append to end
const firstClone = images[0].cloneNode(true);
carousel.appendChild(firstClone);

function updateCarousel(animate = true) {
  if (animate) {
    carousel.style.transition = 'transform 0.5s ease-in-out';
  } else {
    carousel.style.transition = 'none';
  }
  carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
}

nextBtn.addEventListener('click', () => {
  currentIndex++;
  updateCarousel();

  if (currentIndex === totalImages) {
    // When at the clone, reset to original first without animation
    setTimeout(() => {
      currentIndex = 0;
      updateCarousel(false);
    }, 500); // same as transition duration
  }
});

// Optional: handle prev button as well (if you want wrap-around in reverse)
prevBtn.addEventListener('click', () => {
  if (currentIndex === 0) {
    // Jump to clone at the end instantly
    currentIndex = totalImages;
    updateCarousel(false);
  }

  setTimeout(() => {
    currentIndex--;
    updateCarousel();
  }, 10);
});

// Optional: Auto slide
 setInterval(() => {
   nextBtn.click();
 }, 3000);
