'use strict';
/* ===== Konami-пасхалка: ↑↑↓↓←→←→BA → конфетти + режим «ХАЙП 100» ===== */
(function(){
  const SEQ = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  const COLORS = ['#ff4d00','#ff6f00','#ff8b42','#d4af37','#dc0c0c','#f2e6d4'];
  let idx = 0, active = false, canvas = null, ctx = null, raf = null, parts = [], banner = null, dpr = 1, started = 0;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize(){
    if(!canvas) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
    canvas.style.width = innerWidth + 'px'; canvas.style.height = innerHeight + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function spawn(n){
    for(let i=0;i<n;i++){
      parts.push({
        x: Math.random()*innerWidth, y: -20 - Math.random()*innerHeight*0.35,
        vx: (Math.random()-.5)*2.4, vy: 2 + Math.random()*3.4,
        w: 6 + Math.random()*8, h: 8 + Math.random()*10,
        rot: Math.random()*Math.PI, vr: (Math.random()-.5)*.22,
        c: COLORS[(Math.random()*COLORS.length)|0],
        round: Math.random() < .3, life: 320 + Math.random()*120, max: 440
      });
    }
  }
  function loop(){
    raf = requestAnimationFrame(loop);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    const t = performance.now() - started;
    for(let i=parts.length-1;i>=0;i--){
      const q = parts[i];
      q.vy += .055; q.vx *= .996; q.x += q.vx; q.y += q.vy; q.rot += q.vr; q.life--;
      if(q.life <= 0 || q.y > innerHeight + 40){ parts.splice(i,1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, q.life / (q.max*.6)));
      ctx.translate(q.x, q.y); ctx.rotate(q.rot); ctx.fillStyle = q.c;
      if(q.round){ ctx.beginPath(); ctx.arc(0,0,q.w*.5,0,Math.PI*2); ctx.fill(); }
      else ctx.fillRect(-q.w/2, -q.h/2, q.w, q.h);
      ctx.restore();
    }
    if(t > 6500 || (!parts.length && t > 1500)) stop();
  }
  function stop(){
    if(raf) cancelAnimationFrame(raf);
    raf = null; parts = [];
    window.removeEventListener('resize', resize);
    if(canvas){ canvas.remove(); canvas = null; ctx = null; }
  }
  function fire(){
    if(active) return;
    active = true;
    document.body.classList.add('konami-hype');
    banner = document.createElement('div');
    banner.className = 'konami-banner';
    banner.innerHTML = '<div class="kb-stamp">ХАЙП 100</div><div class="kb-sub">режим легенды активирован</div>';
    document.body.appendChild(banner);
    if(!calm){
      canvas = document.createElement('canvas');
      canvas.className = 'konami-canvas';
      document.body.appendChild(canvas);
      ctx = canvas.getContext('2d');
      resize();
      window.addEventListener('resize', resize);
      started = performance.now();
      spawn(220);
      setTimeout(() => { if(canvas) spawn(120); }, 700);
      raf = requestAnimationFrame(loop);
    }
    setTimeout(() => {
      document.body.classList.remove('konami-hype');
      if(banner){ banner.classList.add('out'); setTimeout(() => { if(banner) banner.remove(); banner = null; }, 450); }
      active = false;
    }, 6000);
  }
  window.sablKonami = fire;

  document.addEventListener('keydown', e => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if(k === SEQ[idx]){ idx++; if(idx === SEQ.length){ idx = 0; fire(); } }
    else idx = (k === SEQ[0]) ? 1 : 0;
  });
})();