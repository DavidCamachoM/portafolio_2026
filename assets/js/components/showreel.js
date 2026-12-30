// Watch Reel: Iris Showreel Overlay (Botón Magnético + Conteo 03 -> 02 -> 01)
let irisTcTimer = null;
let irisCdTimer = null;
function openIrisShowreel(btn) {
  const overlay = document.getElementById('irisReelOverlay');
  const tcEl = document.getElementById('irisTimecode');
  const cdEl = document.getElementById('irisCountdown');
  const centerUI = document.getElementById('irisCenterUI');
  if (!overlay) return;

  if (btn) {
    const r = btn.getBoundingClientRect();
    const x = ((r.left + r.width / 2) / window.innerWidth) * 100;
    const y = ((r.top + r.height / 2) / window.innerHeight) * 100;
    overlay.style.clipPath = `circle(0% at ${x}% ${y}%)`;
    requestAnimationFrame(() => {
      overlay.style.clipPath = '';
      overlay.classList.add('is-open');
    });
  } else {
    overlay.classList.add('is-open');
  }

  document.body.style.overflow = 'hidden';

  if (cdEl && centerUI) {
    centerUI.classList.add('hidden');
    cdEl.classList.remove('hidden');
    let n = 3;
    cdEl.textContent = '03';
    clearInterval(irisCdTimer);
    irisCdTimer = setInterval(() => {
      n--;
      if (n <= 0) {
        clearInterval(irisCdTimer);
        cdEl.classList.add('hidden');
        centerUI.classList.remove('hidden');
      } else {
        cdEl.textContent = `0${n}`;
      }
    }, 420);
  }

  let f = 0;
  clearInterval(irisTcTimer);
  irisTcTimer = setInterval(() => {
    f++;
    const sec = Math.floor(f / 24) % 60;
    const fr = f % 24;
    if (tcEl) tcEl.textContent = `00:00:${String(sec).padStart(2, '0')}:${String(fr).padStart(2, '0')}`;
  }, 42);
  lucide.createIcons();
}

function closeIrisShowreel() {
  const overlay = document.getElementById('irisReelOverlay');
  if (!overlay) return;
  overlay.classList.remove('is-open');
  document.body.style.overflow = '';
  clearInterval(irisTcTimer);
  clearInterval(irisCdTimer);
}

// Efecto magnético sutil al pasar el cursor por el botón Watch Reel
(function initMagneticWatchReel() {
  const wrap = document.getElementById('magReelWrap');
  if (!wrap || window.matchMedia('(pointer: coarse)').matches) return;
  wrap.addEventListener('mousemove', (e) => {
    const r = wrap.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
    wrap.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  });
  wrap.addEventListener('mouseleave', () => {
    wrap.style.transform = 'translate3d(0, 0, 0)';
  });
})();

function selectIrisChapter(btn, title, imgUrl) {
  const img = document.getElementById('irisMainImg');
  const titleEl = document.getElementById('irisChapterTitle');
  if (img) img.src = imgUrl;
  if (titleEl) titleEl.textContent = title;
  document.querySelectorAll('.iris-chap-btn').forEach((b) => {
    const active = b === btn;
    b.classList.toggle('text-[#C8FF4D]', active);
    b.classList.toggle('border-[#C8FF4D]/40', active);
    b.classList.toggle('text-[#F4F4F0]', !active);
  });
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeIrisShowreel();
});
