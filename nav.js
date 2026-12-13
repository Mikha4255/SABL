'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.fixed header');
  const toggle = document.getElementById('navToggle');
  const list = document.getElementById('navList');
  if(!header || !toggle || !list) return;

  const close = () => { header.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); };
  toggle.addEventListener('click', e => {
    e.stopPropagation();
    const open = header.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  list.addEventListener('click', e => { if(e.target.closest('a')) close(); });
  document.addEventListener('click', e => { if(header.classList.contains('open') && !e.target.closest('.fixed')) close(); });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') close(); });

  const links = Array.from(list.querySelectorAll('a[href^="#"]'));
  const spy = () => {
    const y = window.scrollY + 150;
    let cur = null;
    links.forEach(a => {
      const s = document.getElementById(a.getAttribute('href').slice(1));
      if(s && s.getBoundingClientRect().top + window.scrollY <= y) cur = s.id;
    });
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  };
  window.addEventListener('scroll', spy, { passive:true });
  spy();
});