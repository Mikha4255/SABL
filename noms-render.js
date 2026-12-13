'use strict';
(function(){
  const esc = s => String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = s => String(s||'').toLowerCase().replace(/\s+/g,' ').trim();
  const host = document.getElementById('sabl-years');
  const bar = document.getElementById('allYears');
  if(!host || !bar || !Array.isArray(SABL_YEARS)) return;

  const sorted = SABL_YEARS.slice().sort((a,b)=>b.year-a.year);
  bar.innerHTML = sorted.map(y => `<button class="archive-btn" onclick="showYear(event,'${y.year}')">${y.year}</button>`).join('');

  host.innerHTML = sorted.map((y, idx) => {
    const card = n => {
      const winner = (y.done && n.winner) ? n.winner : 'NONE';
      const img = (y.done && n.winner && n.img) ? n.img : SABL_NONE;
      const logo = n.logo || SABL_NOM_PICS[norm(n.title)] || SABL_LOGO_DEFAULT;
      const frame = n.frame === false ? ' style="border:none"' : '';
      const propose = !y.done ? `<button class="propose-btn" type="button" data-nom="${esc(n.title)}">✦ Предложить</button>` : '';
      return `<article class="nomcard">
        <div class="image"${frame}><img src="${esc(img)}" alt="${esc(winner)}" loading="lazy"></div>
        <img class="sabl_card_logo" src="${esc(logo)}" alt="logo" loading="lazy">
        <div class="nom_info"><p>${esc(n.title)}<br><span>${esc(winner)}</span></p></div>
        ${propose}
      </article>`;
    };
    const section = (cls, heading, list) => `<div class="${cls}" style="display:${cls==='main-noms'?'block':'none'};width:100%">
      <h2>${esc(heading)}</h2>
      <div class="nomins">${(list||[]).map(card).join('')}</div>
    </div>`;
    return `<div id="year${y.year}" style="display:${idx===0?'flex':'none'};flex-direction:column;align-items:center;color:var(--orange2);font-size:40px;width:100%">
      <div class="switch">
        <button class="switch-btn" onclick="showNom(event,'main')">Основные</button>
        <button class="switch-btn" onclick="showNom(event,'dop')">Дополнительные</button>
      </div>
      ${section('main-noms', y.done ? 'ПОБЕДИТЕЛИ ОСНОВНЫЕ НОМИНАЦИИ '+y.year : 'ОСНОВНЫЕ НОМИНАЦИИ', y.main)}
      ${section('dop-noms', y.done ? 'ПОБЕДИТЕЛИ ДОПОЛНИТЕЛЬНЫЕ НОМИНАЦИИ '+y.year : 'Дополнительные номинации', y.dop)}
    </div>`;
  }).join('');
})();