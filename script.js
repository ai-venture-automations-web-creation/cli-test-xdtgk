document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card, .hero-content, .contact-info');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  cards.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  document.head.insertAdjacentHTML('beforeend', `
    <style>.visible { opacity: 1 !important; transform: translateY(0) !important; }</style>
  `);
});
</script>