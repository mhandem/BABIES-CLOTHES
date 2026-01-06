// Intersection Observer for scroll animations
const elements = document.querySelectorAll('.fade-in, .slide-up');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.2 });

elements.forEach(el => {
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});
