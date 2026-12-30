let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('glass-toast');
  const text = document.getElementById('glass-toast-text');
  if (!toast || !text) return;
  text.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}
function copyEmail() {
  const email = 'david.camacho200424@gmail.com';
  const ta = document.createElement('textarea');
  ta.value = email;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); showToast('Correo copiado: ' + email); } catch (e) { showToast(email); }
  document.body.removeChild(ta);
}

const siteHeader = document.getElementById('siteHeader');
const navLinks = Array.from(document.querySelectorAll('#topNavPill .nav-link'));
const navIndicator = document.getElementById('navActiveIndicator');
const moveNavIndicator = (el) => {
  if (!navIndicator || !el) return;
  navIndicator.style.width = `${el.offsetWidth}px`;
  navIndicator.style.transform = `translateX(${el.offsetLeft}px)`;
  navIndicator.style.opacity = '1';
  navLinks.forEach((l) => {
    l.classList.toggle('text-[#F4F4F0]', l === el);
    l.classList.toggle('text-[#8A8A84]', l !== el);
  });
};
navLinks.forEach((link) => {
  link.addEventListener('mouseenter', () => moveNavIndicator(link));
  link.addEventListener('click', () => moveNavIndicator(link));
});
const topNavPill = document.getElementById('topNavPill');
if (topNavPill) {
  topNavPill.addEventListener('mouseleave', () => {
    const current = document.querySelector('#topNavPill .nav-link[data-active="true"]') || navLinks[0];
    moveNavIndicator(current);
  });
}
const updateHeaderState = () => {
  if (!siteHeader) return;
  siteHeader.classList.toggle('scrolled', window.scrollY > 40);
  let activeLink = navLinks[0];
  ['about', 'work', 'services', 'contact'].forEach((id) => {
    const sec = document.getElementById(id);
    if (sec && sec.getBoundingClientRect().top <= window.innerHeight * 0.42) {
      const found = navLinks.find((l) => l.dataset.section === id);
      if (found) activeLink = found;
    }
  });
  navLinks.forEach((l) => l.dataset.active = (l === activeLink) ? 'true' : 'false');
  if (topNavPill && !topNavPill.matches(':hover')) moveNavIndicator(activeLink);
};
window.addEventListener('scroll', updateHeaderState, { passive: true });
window.addEventListener('resize', updateHeaderState);
requestAnimationFrame(updateHeaderState);
