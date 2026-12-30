document.querySelectorAll('.parallax-col').forEach((col) => {
  gsap.to(col, {
    y: Number(col.dataset.speed || 0),
    ease: 'none',
    scrollTrigger: { trigger: col, start: 'top bottom', end: 'bottom top', scrub: 1 }
  });
});

gsap.to('#processLine', {
  scaleX: 1,
  ease: 'none',
  scrollTrigger: { trigger: '#process', start: 'top 72%', end: 'bottom 65%', scrub: 0.8 }
});

gsap.to('#splitLeft', { x: -36, ease: 'none', scrollTrigger: { trigger: '#plans', start: 'top 80%', end: 'center center', scrub: 1 } });
gsap.to('#splitRight', { x: 36, ease: 'none', scrollTrigger: { trigger: '#plans', start: 'top 80%', end: 'center center', scrub: 1 } });
gsap.to('#landscapeWindow', { clipPath: 'inset(0% 0% 0% 0% round 16px)', ease: 'none', scrollTrigger: { trigger: '#plans', start: 'top 80%', end: 'center center', scrub: 1 } });
gsap.to('#landscapeImg', { scale: 1, ease: 'none', scrollTrigger: { trigger: '#plans', start: 'top bottom', end: 'bottom top', scrub: 1 } });
