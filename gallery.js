(() => {
  const fades = document.querySelectorAll('.fade');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
    fades.forEach(el => observer.observe(el));
  } else fades.forEach(el => el.classList.add('visible'));

  const images = [...document.querySelectorAll('img[src]')].filter(img => !img.closest('#lightbox'));
  const viewer = document.querySelector('#lightbox');
  const preview = viewer.querySelector('img');
  let current = 0;
  function show(index) {
    current = (index + images.length) % images.length;
    preview.src = images[current].src;
    preview.alt = images[current].alt;
    viewer.setAttribute('aria-label', 'Image ' + (current + 1) + ' of ' + images.length);
  }
  images.forEach((image, index) => {
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-haspopup', 'dialog');
    image.onclick = () => {
      show(index);
      viewer.showModal();
    };
    image.onkeydown = event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        image.click();
      }
    };
  });
  viewer.querySelector('.left').onclick = () => show(current - 1);
  viewer.querySelector('.right').onclick = () => show(current + 1);
  viewer.querySelector('.close').onclick = () => viewer.close();
  viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
  viewer.onkeydown = event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  };
})();
