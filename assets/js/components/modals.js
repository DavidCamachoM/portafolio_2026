let activeModalVideos = [];
let activeModalIndex = 0;

function renderModalSlide(idx) {
  if (!activeModalVideos.length) return;
  activeModalIndex = (idx + activeModalVideos.length) % activeModalVideos.length;
  const vid = activeModalVideos[activeModalIndex];
  document.getElementById('modalMainImg').src = vid.thumb;
  document.getElementById('modalVideoLabel').textContent = vid.label;
  document.getElementById('modalVideoDuration').textContent = `${vid.duration} · 4K Master`;
  document.getElementById('reelCountBadge').textContent = `${String(activeModalIndex + 1).padStart(2, '0')} / ${String(activeModalVideos.length).padStart(2, '0')}`;

  document.querySelectorAll('#modalThumbTrack .modal-thumb-btn').forEach((btn, i) => {
    const isCurrent = i === activeModalIndex;
    btn.classList.toggle('border-[#C8FF4D]', isCurrent);
    btn.classList.toggle('opacity-100', isCurrent);
    btn.classList.toggle('border-white/10', !isCurrent);
    btn.classList.toggle('opacity-55', !isCurrent);
  });
}

function stepModalSlide(dir) { renderModalSlide(activeModalIndex + dir); }

function openReelModal(title) {
  document.getElementById('reelTitle').textContent = title;
  const meta = caseStudies[title] || {
    client: 'Cliente confidencial', year: '2026', role: 'Postproducción', software: 'DaVinci / AE',
    videos: [{ label: title, duration: '00:35', thumb: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80' }]
  };
  document.getElementById('metaClient').textContent = meta.client;
  document.getElementById('metaYear').textContent = meta.year;
  document.getElementById('metaRole').textContent = meta.role;
  document.getElementById('metaSoftware').textContent = meta.software;

  activeModalVideos = meta.videos || [];
  const track = document.getElementById('modalThumbTrack');
  const wrap = document.getElementById('modalCarouselWrap');
  const prevBtn = document.getElementById('modalPrevBtn');
  const nextBtn = document.getElementById('modalNextBtn');
  const multi = activeModalVideos.length > 1;
  prevBtn.style.display = multi ? 'flex' : 'none';
  nextBtn.style.display = multi ? 'flex' : 'none';
  wrap.style.display = multi ? 'block' : 'none';

  track.innerHTML = '';
  activeModalVideos.forEach((v, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'modal-thumb-btn shrink-0 w-36 sm:w-44 text-left rounded-xl overflow-hidden border border-white/10 opacity-55 hover:opacity-100 transition-all duration-300 bg-[#111]';
    btn.innerHTML = `
      <div class="aspect-video relative overflow-hidden">
        <img src="${v.thumb}" alt="${v.label}" class="w-full h-full object-cover" />
        <span class="absolute bottom-1.5 right-1.5 bg-black/70 backdrop-blur-sm px-1.5 py-0.5 rounded font-mono text-[9px] text-[#F4F4F0]">${v.duration}</span>
      </div>
      <div class="px-2.5 py-2 font-mono text-[9px] tracking-[0.1em] uppercase text-[#F4F4F0] truncate">${v.label}</div>
    `;
    btn.addEventListener('click', () => renderModalSlide(i));
    track.appendChild(btn);
  });

  renderModalSlide(0);
  const m = document.getElementById('reelModal');
  m.classList.remove('hidden'); m.classList.add('flex');
  lucide.createIcons();
}

function openContactModal() {
  const m = document.getElementById('contactModal');
  m.classList.remove('hidden'); m.classList.add('flex');
}
function closeModal(id) {
  const m = document.getElementById(id);
  m.classList.add('hidden'); m.classList.remove('flex');
}
['reelModal', 'contactModal'].forEach((id) => {
  document.getElementById(id).addEventListener('click', (e) => {
    if (e.target.id === id) closeModal(id);
  });
});
document.getElementById('inquiryForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('formDone').classList.remove('hidden');
  setTimeout(() => {
    closeModal('contactModal');
    e.target.reset();
    document.getElementById('formDone').classList.add('hidden');
  }, 1400);
});
