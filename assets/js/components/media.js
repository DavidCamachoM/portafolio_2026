// 2. Comparador Antes / Después (RAW vs Final Grade) para mouse y touch
(function initComparator() {
  const container = document.getElementById('ba-container');
  const after = document.getElementById('ba-after');
  const handle = document.getElementById('ba-handle');
  if (!container || !after || !handle) return;

  let dragging = false;
  const setPos = (clientX) => {
    const rect = container.getBoundingClientRect();
    const pct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    after.style.clipPath = `inset(0 0 0 ${pct}%)`;
    handle.style.left = `${pct}%`;
  };
  container.addEventListener('pointerdown', (e) => {
    dragging = true;
    try { container.setPointerCapture(e.pointerId); } catch (_) {}
    setPos(e.clientX);
  });
  container.addEventListener('pointermove', (e) => { if (dragging) setPos(e.clientX); });
  container.addEventListener('pointerup', () => { dragging = false; });
  container.addEventListener('pointercancel', () => { dragging = false; });
})();

// 3. Reproducción real de <video> bajo demanda (si agregas data-video="ruta.mp4" a un reel o proyecto)
(function initLazyVideoPlayback() {
  const bindMedia = (el) => {
    const src = el.dataset.video;
    if (!src || el.querySelector('video.lazy-reel-vid')) return;
    const vid = document.createElement('video');
    vid.src = src;
    vid.muted = true;
    vid.loop = true;
    vid.playsInline = true;
    vid.preload = 'none';
    vid.className = 'lazy-reel-vid absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500';
    const frame = el.querySelector('.reel-frame, .aspect-\\[4\\/5\\]') || el;
    frame.prepend(vid);

    el.addEventListener('mouseenter', () => {
      vid.classList.remove('opacity-0');
      vid.play().catch(() => {});
    });
    el.addEventListener('mouseleave', () => {
      vid.pause();
      vid.classList.add('opacity-0');
    });
  };
  document.querySelectorAll('.reel-card[data-video], .proj-item figure[data-video]').forEach(bindMedia);
})();

// Software Stack: Marquee Cinético + Ficha reactiva en hover
(function initSoftwareStackInspector() {
  const dot = document.getElementById('stackInspectorDot');
  const title = document.getElementById('stackInspectorTitle');
  const desc = document.getElementById('stackInspectorDesc');
  const words = document.querySelectorAll('.stack-word');
  if (!dot || !title || !desc || !words.length) return;

  const defaultTitle = 'Pipeline de Postproducción';
  const defaultDesc = 'Pasa el cursor sobre cualquier software para ver en qué tipo de piezas lo utilizo.';

  const setActive = (el) => {
    dot.classList.remove('bg-white/25');
    dot.classList.add('bg-[#C8FF4D]');
    title.classList.remove('text-[#8A8A84]');
    title.classList.add('text-[#C8FF4D]');
    desc.classList.remove('text-[#8A8A84]');
    desc.classList.add('text-[#F4F4F0]');
    title.textContent = el.dataset.stackName || defaultTitle;
    desc.textContent = el.dataset.stackUse || defaultDesc;
  };

  const reset = () => {
    dot.classList.add('bg-white/25');
    dot.classList.remove('bg-[#C8FF4D]');
    title.classList.add('text-[#8A8A84]');
    title.classList.remove('text-[#C8FF4D]');
    desc.classList.add('text-[#8A8A84]');
    desc.classList.remove('text-[#F4F4F0]');
    title.textContent = defaultTitle;
    desc.textContent = defaultDesc;
  };

  words.forEach((word) => {
    word.addEventListener('mouseenter', () => setActive(word));
    word.addEventListener('click', () => setActive(word));
  });

  const wrap = document.querySelector('.stack-marquee-wrap');
  if (wrap) wrap.addEventListener('mouseleave', reset);
})();
