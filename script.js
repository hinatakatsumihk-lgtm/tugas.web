// Scroll Animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, {
  threshold: 0.1
});

const hiddenElements = document.querySelectorAll('.section');
hiddenElements.forEach(el => observer.observe(el));

// Smooth Scroll Navigation
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Animate Images
const animatedImages = document.querySelectorAll('.animate-img');
animatedImages.forEach(img => {
  img.style.opacity = 0;
  img.style.transition = 'transform 0.6s ease, opacity 0.6s ease';

  observer.observe(img);
});
