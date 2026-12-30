// Flechas para adelantar o devolver el carrusel
(function reelArrows() {
  const track = document.getElementById('reelTrack');
  const viewport = track?.parentElement;
  if (!viewport) return;
  const wrap = document.createElement('div');
  wrap.className = 'reel-nav';
  viewport.before(wrap);
  wrap.append(viewport);

  let frame = 0;
  let pending = 0; // milisegundos de animación que faltan por recorrer

  function move(direction) {
    const anim = track.getAnimations().find((a) => a.animationName);
    const card = track.children[0];
    if (!anim || !card) { // sin animación (movimiento reducido): scroll normal
      viewport.scrollBy({ left: direction * (card?.offsetWidth || 285), behavior: 'smooth' });
      return;
    }
    const duration = anim.effect.getTiming().duration;
    const step = track.children[1].offsetLeft - card.offsetLeft;
    pending += direction * duration * (step / (track.scrollWidth / 2));
    cancelAnimationFrame(frame);
    const tick = () => {
      const delta = Math.abs(pending) < 8 ? pending : pending * 0.16;
      pending -= delta;
      anim.currentTime = (((anim.currentTime + delta) % duration) + duration) % duration;
      if (pending) frame = requestAnimationFrame(tick);
    };
    tick();
  }

  [[-1, 'Videos anteriores', 'M15 5l-7 7 7 7'], [1, 'Videos siguientes', 'M9 5l7 7-7 7']].forEach(([dir, label, path]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `reel-arrow ${dir < 0 ? 'is-prev' : 'is-next'}`;
    b.setAttribute('aria-label', label);
    b.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="${path}"/></svg>`;
    b.addEventListener('click', () => move(dir));
    wrap.append(b);
  });
})();
