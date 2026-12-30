gsap.timeline()
  .to('#curtainBrand', { opacity: 0, y: -12, duration: 0.35, delay: 0.25, ease: 'power2.in' })
  .to('#curtain', { yPercent: -100, duration: 0.65, ease: 'power4.inOut' })
  .from('.hero-line', { yPercent: 110, duration: 0.9, stagger: 0.08, ease: 'power4.out' }, '-=0.35')
  .from('.hero-fade', { opacity: 0, y: 16, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, '-=0.6');

const counter = { val: 0 };
const counterEl = document.getElementById('impactCounter');
ScrollTrigger.create({
  trigger: '#impact',
  start: 'top 65%',
  once: true,
  onEnter: () => {
    gsap.to(counter, {
      val: 27657315,
      duration: 2.2,
      ease: 'power3.out',
      onUpdate: () => { counterEl.textContent = Math.floor(counter.val).toLocaleString('es-CO'); }
    });
  }
});

gsap.to('.impact-reveal', {
  opacity: 1,
  filter: 'blur(0px)',
  y: 0,
  scale: 1,
  duration: 1.05,
  stagger: 0.12,
  ease: 'power3.out',
  scrollTrigger: { trigger: '#impact', start: 'top 65%', once: true }
});
