// Inline Expansion controller for #work
let activeInlineTitle = '';
let activeInlineVideos = [];
let activeInlineIndex = 0;

function renderInlineSlide(idx) {
  if (!activeInlineVideos.length) return;
  activeInlineIndex = (idx + activeInlineVideos.length) % activeInlineVideos.length;
  const vid = activeInlineVideos[activeInlineIndex];
  const imgEl = document.getElementById('inlineMainImg');
  const lblEl = document.getElementById('inlineVideoLabel');
  const durEl = document.getElementById('inlineVideoDuration');
  const cntEl = document.getElementById('inlineCountBadge');
  const fillEl = document.getElementById('inlineProgressFill');
  const pctEl = document.getElementById('inlineTimelinePct');
  const pct = Math.round(((activeInlineIndex + 1) / activeInlineVideos.length) * 100);
  if (imgEl) imgEl.src = vid.thumb;
  if (lblEl) lblEl.textContent = vid.label;
  if (durEl) durEl.textContent = vid.duration;
  if (cntEl) cntEl.textContent = `${String(activeInlineIndex + 1).padStart(2, '0')} / ${String(activeInlineVideos.length).padStart(2, '0')}`;
  if (fillEl) fillEl.style.width = `${pct}%`;
  if (pctEl) pctEl.textContent = `${pct}%`;

  document.querySelectorAll('#inlineThumbTrack .inline-thumb-btn').forEach((btn, i) => {
    const isCurrent = i === activeInlineIndex;
    btn.classList.toggle('border-[#C8FF4D]', isCurrent);
    btn.classList.toggle('opacity-100', isCurrent);
    btn.classList.toggle('border-white/10', !isCurrent);
    btn.classList.toggle('opacity-55', !isCurrent);
  });
}

function stepInlineSlide(dir) {
  renderInlineSlide(activeInlineIndex + dir);
}

function closeInlineCaseStudy() {
  const panel = document.getElementById('workInlinePanel');
  if (panel) panel.classList.remove('is-open');
  document.querySelectorAll('.reel-card').forEach((c) => c.classList.remove('is-selected'));
  activeInlineTitle = '';
}

function openInlineCaseStudy(title) {
  const panel = document.getElementById('workInlinePanel');
  if (!panel) return;
  if (panel.classList.contains('is-open') && activeInlineTitle === title) {
    closeInlineCaseStudy();
    return;
  }
  activeInlineTitle = title;
  const meta = caseStudies[title] || {
    client: 'Cliente confidencial', year: '2026', role: 'Postproducción', software: 'DaVinci / AE',
    videos: [{ label: title, duration: '00:35', thumb: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80' }]
  };
  document.getElementById('inlineTitle').textContent = title;
  document.getElementById('inlineMetaClient').textContent = meta.client;
  document.getElementById('inlineMetaYear').textContent = meta.year;
  document.getElementById('inlineMetaRole').textContent = meta.role;
  document.getElementById('inlineMetaSoftware').textContent = meta.software;
  activeInlineVideos = meta.videos || [];
  const multi = activeInlineVideos.length > 1;
  const prevBtn = document.getElementById('inlinePrevBtn');
  const nextBtn = document.getElementById('inlineNextBtn');
  if (prevBtn) prevBtn.style.display = multi ? 'flex' : 'none';
  if (nextBtn) nextBtn.style.display = multi ? 'flex' : 'none';
  const thumbTrack = document.getElementById('inlineThumbTrack');
  if (thumbTrack) {
    thumbTrack.innerHTML = '';
    activeInlineVideos.forEach((v, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'inline-thumb-btn shrink-0 w-36 sm:w-44 text-left rounded-xl overflow-hidden border border-white/10 opacity-55 hover:opacity-100 transition-all duration-300 bg-[#111]';
      btn.innerHTML = `
        <div class="aspect-video relative overflow-hidden">
          <img src="${v.thumb}" alt="${v.label}" class="w-full h-full object-cover" />
          <span class="absolute bottom-1.5 right-1.5 bg-black/70 backdrop-blur-sm px-1.5 py-0.5 rounded font-mono text-[9px] text-[#F4F4F0]">${v.duration}</span>
        </div>
        <div class="px-2.5 py-2 font-mono text-[9px] tracking-[0.1em] uppercase text-[#F4F4F0] truncate">${v.label}</div>
      `;
      btn.addEventListener('click', () => renderInlineSlide(i));
      thumbTrack.appendChild(btn);
    });
  }
  document.querySelectorAll('.reel-card').forEach((card) => {
    card.classList.toggle('is-selected', card.dataset.case === title);
  });
  renderInlineSlide(0);
  panel.classList.add('is-open');
  lucide.createIcons();
  setTimeout(() => { panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 120);
}

(function initInfiniteReels() {
  const track = document.getElementById('reelTrack');
  if (!track) return;
  Array.from(track.children).forEach((card) => { track.appendChild(card.cloneNode(true)); });
  track.addEventListener('click', (e) => {
    const card = e.target.closest('.reel-card');
    if (!card || !card.dataset.case) return;
    openInlineCaseStudy(card.dataset.case);
  });
})();
