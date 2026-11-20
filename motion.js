(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches || !('IntersectionObserver' in window)) return;
  const nodes = [...document.querySelectorAll('main > .section, .steps article, .gallery-grid figure, .video-grid figure, .episode')];
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.06});
  for (const node of nodes) {
    if (node.getBoundingClientRect().top < innerHeight) continue;
    node.classList.add('reveal-ready', 'reveal-pending');
    observer.observe(node);
  }
  reduce.addEventListener('change', event => {
    if (event.matches) {
      observer.disconnect();
      nodes.forEach(node => node.classList.add('is-visible'));
    }
  });
})();
// Keep in-page navigation visibly selected after choosing a section.
document.querySelectorAll('header nav a[href*="#"]').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('header nav a').forEach(item => item.removeAttribute('aria-current'));
    link.setAttribute('aria-current', 'location');
  });
});
