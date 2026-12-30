// Autoplay silenciado; el clic activa el sonido de un solo video.
(function initVideos() {
  const all = new Set();
  const muteAll = (except) => all.forEach((v) => { if (v !== except) v.muted = true; });
  const toggleSound = (v) => {
    if (!v || !v.isConnected) return;
    muteAll(v);
    v.muted = !v.muted;
    v.play().catch(() => {});
  };
  // Solo se reproducen los visibles; al salir de pantalla se silencian
  const observer = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) target.play().catch(() => {});
    else { target.muted = true; target.pause(); }
  }));

  function mount(img, src) {
    if (!img || !src) return null;
    const v = document.createElement('video');
    Object.assign(v, { src, muted: true, loop: true, playsInline: true, preload: 'none' });
    v.className = 'absolute inset-0 w-full h-full object-cover';
    v.addEventListener('error', () => { all.delete(v); observer.unobserve(v); v.remove(); });
    img.after(v);
    all.add(v);
    observer.observe(v);
    return v;
  }
  const unmount = (v) => { if (!v) return; v.muted = true; v.pause(); all.delete(v); observer.unobserve(v); v.remove(); };

  // Carrusel (incluye las copias del bucle infinito)
  document.querySelectorAll('.reel-card').forEach((card) => {
    const v = mount(card.querySelector('img'), card.dataset.video);
    card.addEventListener('click', (e) => {
      if (!v || !v.isConnected) return; // sin video: se abre el caso como antes
      toggleSound(v);
      if (!VIDEOS.abrirCasoAlClick) e.stopPropagation();
    });
  });

  // Proyectos: portada en blanco y negro; al hacer clic se reproduce a color con sonido
  const projects = [...document.querySelectorAll('.proj-item figure')];
  const players = projects.map((fig, i) => {
    const { video, portada } = VIDEOS.proyectos[i] || {};
    const img = fig.querySelector('img');
    if (!img) return null;
    if (portada) img.src = portada;
    if (!video) return null;
    const v = document.createElement('video');
    // #t=1 muestra el segundo 1 como portada
    Object.assign(v, { src: portada ? video : `${video}#t=1`, loop: true, playsInline: true, preload: portada ? 'none' : 'metadata' });
    if (portada) v.poster = portada;
    v.className = 'proj-video absolute inset-0 w-full h-full object-cover';
    v.addEventListener('error', () => v.remove());
    img.after(v);
    all.add(v); // para que se silencie cuando suene otro video
    return v;
  });
  const sync = () => projects.forEach((fig, i) => {
    const v = players[i];
    if (!v || !v.isConnected) return;
    if (fig.classList.contains('is-playing')) {
      muteAll(v);
      v.muted = false;
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  });
  const toggleCard = window.toggleProjectPlayback;
  window.toggleProjectPlayback = (fig) => { toggleCard(fig); sync(); };
  // Al salir de pantalla se detiene y vuelve a blanco y negro
  const offscreen = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting && target.classList.contains('is-playing')) window.toggleProjectPlayback(target);
  }));
  projects.forEach((fig) => offscreen.observe(fig));

  // Caso de estudio
  const inlineImg = document.getElementById('inlineMainImg');
  let inline = null;
  const render = window.renderInlineSlide;
  window.renderInlineSlide = (i) => {
    render(i);
    unmount(inline);
    inline = mount(inlineImg, (VIDEOS.casos[activeInlineTitle] || [])[activeInlineIndex]);
  };
  inlineImg?.parentElement.addEventListener('click', (e) => { if (!e.target.closest('button')) toggleSound(inline); });
  const closeCase = window.closeInlineCaseStudy;
  window.closeInlineCaseStudy = () => { closeCase(); unmount(inline); };

  // Showreel desde Vimeo
  const irisImg = document.getElementById('irisMainImg');
  let iris = null;
  const open = window.openIrisShowreel;
  const close = window.closeIrisShowreel;
  window.openIrisShowreel = (btn) => {
    open(btn);
    muteAll();
    iris?.remove();
    iris = document.createElement('iframe');
    iris.src = `https://player.vimeo.com/video/${VIDEOS.showreelVimeo}?autoplay=1&title=0&byline=0&portrait=0&dnt=1`;
    iris.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    iris.referrerPolicy = 'strict-origin-when-cross-origin';
    iris.title = 'Showreel — David Camacho';
    iris.className = 'absolute inset-0 w-full h-full border-0';
    irisImg.after(iris);
  };
  // Quitar el iframe detiene el video
  window.closeIrisShowreel = () => { close(); iris?.remove(); iris = null; };
})();
