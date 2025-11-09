document.addEventListener('DOMContentLoaded', () => {

  // ==========================
  // LIGHTBOX
  // ==========================
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxImages = document.querySelectorAll(".lightbox");

  lightboxImages.forEach(img => {
      img.addEventListener("click", () => {
          lightbox.style.display = "flex";
          lightboxImg.src = img.src;
      });
  });

  lightbox.addEventListener("click", () => {
      lightbox.style.display = "none";
  });

  // ==========================
  // CAROUSEL
  // ==========================
  const track = document.querySelector('.carousel-track');
  const slides = Array.from(track.querySelectorAll('.carousel-slide')); // <--- adapté à ton HTML
  const prevBtn = document.querySelector('.carousel-button.prev');
  const nextBtn = document.querySelector('.carousel-button.next');
  const indicatorsContainer = document.querySelector('.carousel-indicators');
  const carousel = document.querySelector('.carousel');

  let currentIndex = 0;
  const slideCount = slides.length;
  const autoplayDelay = 3000;
  let autoplayId = null;

  // Création des indicateurs
  slides.forEach((_, i) => {
      const btn = document.createElement('button');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      btn.setAttribute('aria-label', `Aller à la diapositive ${i + 1}`);
      btn.addEventListener('click', () => goToSlide(i));
      indicatorsContainer.appendChild(btn);
  });
  const indicators = Array.from(indicatorsContainer.children);

  function updateCarousel() {
      const offset = -currentIndex * 100;
      track.style.transform = `translateX(${offset}%)`;
      indicators.forEach((btn, i) => btn.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false'));
  }

  function goToSlide(index) {
      currentIndex = (index + slideCount) % slideCount;
      updateCarousel();
      restartAutoplay();
  }

  function nextSlide() {
      goToSlide(currentIndex + 1);
  }

  function prevSlide() {
      goToSlide(currentIndex - 1);
  }

  function startAutoplay() {
      if (autoplayId) return;
      autoplayId = setInterval(nextSlide, autoplayDelay);
  }

  function stopAutoplay() {
      if (!autoplayId) return;
      clearInterval(autoplayId);
      autoplayId = null;
  }

  function restartAutoplay() {
      stopAutoplay();
      startAutoplay();
  }

  // événements
  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  carousel.addEventListener('mouseenter', stopAutoplay);
  carousel.addEventListener('mouseleave', startAutoplay);
  carousel.addEventListener('focusin', stopAutoplay);
  carousel.addEventListener('focusout', startAutoplay);

  document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
  });

  // init
  updateCarousel();
  startAutoplay();

});