'use strict';
/* ===== КАЛЕНДАРЬ СЕЗОНА: туры с диапазонами (МСК). Правь здесь. ===== */
const SABL_EVENTS = [
  { id:'nom-select', tag:'тур 1', title:'Голосование за дополнительные номинации', start:'2026-10-26', end:'2026-11-06',
    where:'Сайт / Google-формы', desc:'Голосование за дополнительные номинации конкурса. Голосуешь за те, что достойны войти в сезон.' },
  { id:'proposal', tag:'тур 2', title:'Предложный тур', start:'2026-11-07', end:'2027-01-14',
    where:'Сайт / Google-формы', desc:'Предложение номинантов для всех основных и дополнительных номинаций.' },
  { id:'main', tag:'тур 3', title:'Основное голосование', start:'2027-01-25', end:'2027-02-07',
    where:'Сайт / Google-формы', desc:'Голосование за победителей во всех номинациях. Два голоса в каждой номинации.' },
  { id:'ceremony', tag:'финал', title:'Объявление победителей', tba:true, month:'2027-03',
    where:'Онлайн', desc:'Церемония награждения во всех номинациях. Точная дата и время уточняются организатором.' },
];

(function(){
  const sec = document.getElementById('calendar');
  if(!sec) return;
  const DAY = 86400000, MSK = 3*3600000;
  const MON = ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
  const MON_FULL = ['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const p = n => String(n).padStart(2,'0');
  const startTs = e => Date.parse(e.start + 'T00:00:00+03:00');
  const endEx = e => Date.parse(e.end + 'T00:00:00+03:00') + DAY; // конец включительно: 23:59
  const parts = s => s.split('-').map(Number);
  const rangeLabel = e => {
    if(e.tba){ const [y,m] = parts(e.month); return MON_FULL[m-1] + ' ' + y + ' · дата уточняется'; }
    const [y1,m1,d1] = parts(e.start), [y2,m2,d2] = parts(e.end);
    return y1===y2 ? `${d1} ${MON[m1-1]} – ${d2} ${MON[m2-1]} ${y2}` : `${d1} ${MON[m1-1]} ${y1} – ${d2} ${MON[m2-1]} ${y2}`;
  };
  const state = (e, now) => e.tba ? 'tba' : now >= endEx(e) ? 'past' : now >= startTs(e) ? 'live' : 'soon';
  const fmtLeft = ms => {
    if(ms <= 0) return '0д 00:00:00';
    const d = Math.floor(ms/DAY), h = Math.floor(ms%DAY/3600000), m = Math.floor(ms%3600000/60000), s = Math.floor(ms%60000/1000);
    return d+'д '+p(h)+':'+p(m)+':'+p(s);
  };
  const items = SABL_EVENTS.slice().sort((a,b)=>(a.tba?Infinity:startTs(a))-(b.tba?Infinity:startTs(b)));

  function render(){
    const now = Date.now();
    sec.innerHTML = `<div class="cal-card">
      <div class="cal-head">
        <h2>📅 Календарь сезона</h2>
        <span class="cal-next"><b class="cal-cd">…</b></span>
      </div>
      <ol class="cal-list">
        ${items.map(e => {
          const st = state(e, now);
          const label = st==='past' ? 'завершён' : st==='live' ? 'идёт сейчас' : st==='tba' ? 'дата уточняется' : 'скоро';
          const total = e.tba ? 0 : Math.round((endEx(e)-startTs(e))/DAY);
          const dayN = e.tba ? 0 : Math.min(total, Math.floor((now-startTs(e))/DAY)+1);
          const pct = e.tba ? 0 : Math.max(0, Math.min(100, (now-startTs(e))/(endEx(e)-startTs(e))*100));
          return `<li class="cal-item ${st}" data-id="${esc(e.id)}" data-state="${st}">
            <div class="cal-top">
              <span class="cal-date">${esc(rangeLabel(e))}</span>
              <span class="cal-tag">${esc(e.tag)}</span>
              <span class="cal-where">${esc(e.where)}</span>
              <span class="cal-status ${st}">${label}</span>
            </div>
            <h3>${esc(e.title)}</h3>
            <p>${esc(e.desc)}</p>
            ${st==='live' ? `<div class="cal-progress"><div class="cal-fill" style="width:${pct.toFixed(2)}%"></div></div>
              <div class="cal-meta"><span class="cal-day">день ${dayN} из ${total}</span><span class="cal-left">до конца тура: <b>…</b></span></div>` : ''}
            ${st==='soon' ? `<div class="cal-meta"><span class="cal-startin">старт через: <b>…</b></span><span>${total} дней</span></div>` : ''}
            ${st==='past' ? `<div class="cal-meta"><span>тур длился ${total} дней</span></div>` : ''}
          </li>`;
        }).join('')}
      </ol>
    </div>`;
    tick();
  }

  function tick(){
    const now = Date.now();
    let changed = false;
    items.forEach(e => {
      const el = sec.querySelector('[data-id="'+e.id+'"]');
      if(el && el.dataset.state !== state(e, now)) changed = true;
    });
    if(changed){ render(); return; }

    const cd = sec.querySelector('.cal-cd');
    if(cd){
      const live = items.find(e => state(e,now)==='live');
      const soon = items.find(e => state(e,now)==='soon');
      if(live) cd.textContent = '«'+live.title+'» идёт · до конца: ' + fmtLeft(endEx(live)-now);
      else if(soon) cd.textContent = 'до «'+soon.title+'»: ' + fmtLeft(startTs(soon)-now);
      else cd.textContent = 'финал: март 2027 · дата уточняется';
    }
    items.forEach(e => {
      const el = sec.querySelector('[data-id="'+e.id+'"]');
      if(!el) return;
      const st = el.dataset.state;
      if(st==='live'){
        const left = el.querySelector('.cal-left b');
        if(left) left.textContent = fmtLeft(endEx(e)-now);
        const fill = el.querySelector('.cal-fill');
        if(fill) fill.style.width = Math.max(0,Math.min(100,(now-startTs(e))/(endEx(e)-startTs(e))*100)).toFixed(2)+'%';
        const total = Math.round((endEx(e)-startTs(e))/DAY);
        const dayEl = el.querySelector('.cal-day');
        if(dayEl) dayEl.textContent = 'день ' + Math.min(total, Math.floor((now-startTs(e))/DAY)+1) + ' из ' + total;
      } else if(st==='soon'){
        const si = el.querySelector('.cal-startin b');
        if(si) si.textContent = fmtLeft(startTs(e)-now);
      }
    });
  }

  render();
  setInterval(tick, 1000);
})();