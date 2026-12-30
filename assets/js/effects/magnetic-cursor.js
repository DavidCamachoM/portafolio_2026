(function initMagneticCursor() {
  const cursor = document.getElementById('magnetic-cursor');
  if (!cursor || matchMedia('(pointer: coarse)').matches) return;

  addEventListener('pointermove', (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
    cursor.style.opacity = '1';

    const target = e.target.closest('[data-cursor], article, figure, .acc-item, .plan-btn, button, a');
    if (target) {
      let label = target.dataset.cursor;
      if (!label) {
        if (target.matches('article')) label = 'ABRIR';
        else if (target.matches('figure')) label = 'VER';
        else if (target.matches('.acc-item, .plan-btn')) label = 'ABRIR';
      }
      if (label) {
        cursor.textContent = label;
        cursor.classList.add('is-pill');
      } else {
        cursor.textContent = '';
        cursor.classList.remove('is-pill');
      }
    } else {
      cursor.textContent = '';
      cursor.classList.remove('is-pill');
    }
  });

  addEventListener('pointerleave', () => { cursor.style.opacity = '0'; });
})();
