// La gota solo se ve en la portada (PC y celular)
(function hideDropletFromAbout() {
  const about = document.getElementById('about');
  const parts = ['droplet-stage', 'water-lens'].map((id) => document.getElementById(id)).filter(Boolean);
  if (!about || !parts.length) return;
  let frame = 0;
  const update = () => {
    frame = 0;
    // 1 arriba del todo, 0 al bajar un poco más de media pantalla
    const progress = Math.min(Math.max(window.scrollY / (window.innerHeight * 0.55), 0), 1);
    const visible = 1 - progress * progress * (3 - 2 * progress); // transición suave
    parts.forEach((el) => {
      el.style.filter = el.id === 'water-lens' ? '' : `opacity(${visible})`;
      if (el.id === 'water-lens') el.style.setProperty('clip-path', `circle(${visible * 50}%)`);
      if (visible === 0) el.style.setProperty('display', 'none', 'important');
      else el.style.removeProperty('display');
    });
  };
  const request = () => { if (!frame) frame = requestAnimationFrame(update); };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();
})();
