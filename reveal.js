'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const SELECTORS = [
    '.sabl-panels',
    '.pictures',
    '#hypeHome',
    '.sabl',
    '.qwer',
    '#topWeek',
    '#nom',
    '#nom h1',
    '.archive',
    '#year2027', '#year2026', '#year2025',
    '.prikol_div',
    '.faq',
    'footer'
  ];

  SELECTORS.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      if(el.hasAttribute('hidden')) return;
      el.classList.add('reveal');
    });
  });
  document.querySelectorAll('#year2027 .nomcard, #year2026 .nomcard, #year2025 .nomcard').forEach((card, i) => {
    card.style.transitionDelay = (i % 6) * 80 + 'ms';
    card.classList.add('reveal');
  });
  const els = document.querySelectorAll('.reveal');
  if(!els.length) return;
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
});