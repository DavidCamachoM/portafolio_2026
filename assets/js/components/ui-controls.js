function toggleMobileDrawer() {
  const d = document.getElementById('mobileDrawer');
  if (d) d.classList.toggle('open');
}

function toggleProjectPlayback(figureEl) {
  if (!figureEl) return;
  const wasPlaying = figureEl.classList.contains('is-playing');
  document.querySelectorAll('.proj-item figure.is-playing').forEach((el) => {
    el.classList.remove('is-playing');
    el.dataset.cursor = 'PLAY';
  });
  if (!wasPlaying) {
    figureEl.classList.add('is-playing');
    figureEl.dataset.cursor = 'PAUSAR';
  }
}

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach((b) => {
      const active = b === btn;
      b.classList.toggle('text-[#C8FF4D]', active);
      b.classList.toggle('border-[#C8FF4D]/40', active);
      b.classList.toggle('text-[#8A8A84]', !active);
    });
    document.querySelectorAll('.proj-item').forEach((item) => {
      const show = filter === 'all' || item.dataset.category === filter;
      item.style.opacity = show ? '1' : '0.18';
      item.style.transform = show ? 'scale(1)' : 'scale(0.96)';
      item.style.pointerEvents = show ? 'auto' : 'none';
    });
  });
});

const scrollProgressBar = document.getElementById('scroll-progress');
const updateScrollProgress = () => {
  if (!scrollProgressBar) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  scrollProgressBar.style.transform = `scaleX(${ratio})`;
};
window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();

const bdMeta = {
  raw: { filter: 'saturate(0.22) contrast(0.74) brightness(1.1)', grid: '0', badge: '01 // Plate Raw (Log)', note: 'Material original sin etalonaje ni integración digital' },
  track: { filter: 'saturate(0.55) contrast(1.05) brightness(0.95)', grid: '0.65', badge: '02 // 3D / Camera Tracking', note: 'Malla de seguimiento, planos 3D y alineación de perspectiva' },
  final: { filter: 'saturate(1.22) contrast(1.15) brightness(0.98)', grid: '0', badge: '03 // Composite Final', note: 'Integración de luz, atmósfera y color grading final' }
};
const bdImg = document.getElementById('bd-img');
const bdGrid = document.getElementById('bd-grid');
const bdBadge = document.getElementById('bd-badge');
const bdNote = document.getElementById('bd-note');
document.querySelectorAll('.bd-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.layer;
    const cfg = bdMeta[key];
    if (!cfg || !bdImg) return;
    bdImg.style.filter = cfg.filter;
    if (bdGrid) bdGrid.style.opacity = cfg.grid;
    if (bdBadge) bdBadge.textContent = cfg.badge;
    if (bdNote) bdNote.textContent = cfg.note;
    document.querySelectorAll('.bd-btn').forEach((b) => {
      const isCurrent = b === btn;
      b.classList.toggle('text-[#C8FF4D]', isCurrent);
      b.classList.toggle('border-[#C8FF4D]/40', isCurrent);
      b.classList.toggle('text-[#8A8A84]', !isCurrent);
    });
  });
});
