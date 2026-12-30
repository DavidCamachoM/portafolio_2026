const accItems = document.querySelectorAll('.acc-item');
const closeAllServices = () => {
  accItems.forEach((el) => {
    el.classList.remove('active');
    const num = el.querySelector('.acc-num');
    if (num) { num.classList.remove('text-[#C8FF4D]'); num.classList.add('text-[#8A8A84]'); }
  });
};
const servicesContainer = accItems[0] ? accItems[0].parentElement : null;
if (servicesContainer) {
  servicesContainer.addEventListener('mouseleave', () => {
    if (window.innerWidth >= 768) closeAllServices();
  });
}
accItems.forEach((item) => {
  const openItem = () => {
    closeAllServices();
    item.classList.add('active');
    const activeNum = item.querySelector('.acc-num');
    if (activeNum) { activeNum.classList.remove('text-[#8A8A84]'); activeNum.classList.add('text-[#C8FF4D]'); }
  };
  item.addEventListener('click', () => {
    if (window.innerWidth < 768) {
      if (item.classList.contains('active')) closeAllServices();
      else openItem();
    } else {
      openItem();
    }
  });
  item.addEventListener('mouseenter', () => { if (window.innerWidth >= 768) openItem(); });
});

const activePlanLabel = document.getElementById('activePlanLabel');
const planField = document.getElementById('planField');
document.querySelectorAll('.plan-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.plan-btn').forEach((b) => {
      b.classList.remove('active', 'bg-[#0f0f0f]');
      b.classList.add('bg-[#050505]');
      const dot = b.querySelector('.plan-indicator');
      if (dot) { dot.classList.remove('bg-[#C8FF4D]'); dot.classList.add('bg-white/20'); }
    });
    btn.classList.add('active', 'bg-[#0f0f0f]');
    btn.classList.remove('bg-[#050505]');
    const activeDot = btn.querySelector('.plan-indicator');
    if (activeDot) { activeDot.classList.remove('bg-white/20'); activeDot.classList.add('bg-[#C8FF4D]'); }
    const planName = btn.dataset.plan || 'A medida';
    if (activePlanLabel) activePlanLabel.textContent = planName;
    if (planField) planField.value = planName;
    const waBtn = document.getElementById('whatsappCta');
    if (waBtn) {
      const msg = encodeURIComponent(`Hola David, quiero cotizar un proyecto audiovisual (Plan ${planName}).`);
      waBtn.href = `https://wa.me/573208968558?text=${msg}`;
    }
  });
});
