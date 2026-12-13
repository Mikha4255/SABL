'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const SELECTORS = [
    '.sabl-panels', '.pictures', '#hypeHome', '.sabl', '.qwer', '#topWeek',
    '#nom', '#nom h1', '.archive', '#sabl-years > div', '#calendar',
    '.prikol_div', '.faq', 'footer'
  ];
  SELECTORS.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      if(el.hasAttribute('hidden')) return;
      el.classList.add('reveal');
    });
  });

  document.querySelectorAll('.nomcard').forEach((card, i) => {
    card.style.transitionDelay = (i % 6) * 80 + 'ms';
    card.classList.add('reveal');
  });

  const settle = el => {
    const d = parseFloat(el.style.transitionDelay) || 0;
    setTimeout(() => {
      el.style.transitionDelay = '';
      if(el.classList.contains('nomcard')) el.classList.add('settled');
    }, d + 750);
  };
  window.exSettle = settle;

  const els = document.querySelectorAll('.reveal');
  if(!els.length) return;
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.classList.add('visible');
        settle(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
});