// Crea las tarjetas del carrusel a partir de VIDEOS.carrusel
(function buildReels() {
  const track = document.getElementById('reelTrack');
  const base = track?.querySelector('.reel-card');
  if (!base) return;
  const blank = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
  const time = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.round(s % 60)).padStart(2, '0')}`;

  const cards = VIDEOS.carrusel.map((item) => {
    const card = base.cloneNode(true);
    card.dataset.video = `assets/videos/${item.archivo}`;
    if (item.caso) card.dataset.case = item.caso; else delete card.dataset.case;
    const img = card.querySelector('img');
    img.src = item.imagen || blank;
    img.alt = item.titulo;
    const [title, duration] = card.lastElementChild.children;
    title.textContent = item.titulo;
    duration.textContent = '';
    return card;
  });
  track.replaceChildren(...cards);
  // Misma velocidad de desplazamiento sin importar cuántos videos haya (base: 5)
  const seconds = parseFloat(getComputedStyle(track).animationDuration);
  if (seconds) track.style.animationDuration = `${(seconds * cards.length) / 5}s`;

  // La duración se lee sola de cada video
  track.addEventListener('loadedmetadata', (e) => {
    const card = e.target.closest('.reel-card');
    if (card) card.lastElementChild.children[1].textContent = time(e.target.duration);
  }, true);
})();
