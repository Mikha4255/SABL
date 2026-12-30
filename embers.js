'use strict';
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div');
  layer.className = 'site-embers';
  layer.setAttribute('aria-hidden', 'true');
  for(let i=0;i<24;i++){
    const e = document.createElement('i');
    e.style.setProperty('--x', (Math.random()*100).toFixed(2) + 'vw');
    e.style.setProperty('--s', (3 + Math.random()*6).toFixed(1) + 'px');
    e.style.setProperty('--d', (7 + Math.random()*8).toFixed(2) + 's');
    e.style.setProperty('--delay', (-Math.random()*12).toFixed(2) + 's');
    e.style.setProperty('--drift', ((Math.random()-.5)*70).toFixed(0) + 'px');
    layer.appendChild(e);
  }
  document.body.appendChild(layer);
})();