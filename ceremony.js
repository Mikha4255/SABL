'use strict';
(function(){
  const sec = document.getElementById('ceremonyCount');
  if(!sec) return;
  const CEREMONY_HOUR = 18;
  const MON = ['ЯНВАРЬ','ФЕВРАЛЬ','МАРТ','АПРЕЛЬ','МАЙ','ИЮНЬ','ИЮЛЬ','АВГУСТ','СЕНТЯБРЬ','ОКТЯБРЬ','НОЯБРЬ','ДЕКАБРЬ'];
  const ev = (typeof SABL_EVENTS !== 'undefined' ? SABL_EVENTS : []).find(e => e.id === 'ceremony') || null;
  const p = n => String(n).padStart(2,'0');
  const target = ev && ev.start ? Date.parse(ev.start + 'T' + p(CEREMONY_HOUR) + ':00:00+03:00') : null;
  const endT = ev && ev.end ? Date.parse(ev.end + 'T23:59:59+03:00') : null;
  const monthLabel = ev && ev.month ? (() => { const [y,m] = ev.month.split('-').map(Number); return MON[m-1] + ' ' + y; })() : 'СКОРО';
  const plural = (n,f) => { const a=Math.abs(n)%100, b=a%10; if(a>10&&a<20)return f[2]; if(b>1&&b<5)return f[1]; if(b===1)return f[0]; return f[2]; };

  sec.innerHTML = `<div class="cc-band">
    <i class="cc-aurora" aria-hidden="true"></i><i class="cc-grain" aria-hidden="true"></i>
    <i class="cc-ember c1" aria-hidden="true"></i><i class="cc-ember c2" aria-hidden="true"></i><i class="cc-ember c3" aria-hidden="true"></i>
    <i class="cc-ember c4" aria-hidden="true"></i><i class="cc-ember c5" aria-hidden="true"></i><i class="cc-ember c6" aria-hidden="true"></i>
    <button class="cc-seal" id="ccSeal" type="button" title="Круглая печать SABL: 5 быстрых кликов = секрет" aria-label="Печать SABL: пять быстрых нажатий открывают секрет">✦<i class="cc-seal-count" id="ccSealCount" aria-hidden="true"></i></button>
    <div class="cc-inner">
      <div class="cc-left">
        <span class="cc-kicker">Финал сезона · онлайн · 1535</span>
        <h2 class="cc-title">До церемонии <span>SABL 2027</span></h2>
        <p class="cc-date" id="ccDate"></p>
        <div class="cc-actions">
          <button class="cc-ics" id="ccIcs" type="button">📅 В календарь (.ics)</button>
          <span class="cc-chip" id="ccChip"></span>
        </div>
        <p class="cc-hint">секрет: 5 быстрых кликов по круглой печати ✦ справа сверху</p>
      </div>
      <div class="cc-clock" id="ccClock" role="timer">
        <div class="cc-unit"><div class="cc-num" id="ccD">00</div><div class="cc-lab" id="ccDl">дней</div></div>
        <span class="cc-colon" aria-hidden="true">:</span>
        <div class="cc-unit"><div class="cc-num" id="ccH">00</div><div class="cc-lab">часов</div></div>
        <span class="cc-colon" aria-hidden="true">:</span>
        <div class="cc-unit"><div class="cc-num" id="ccM">00</div><div class="cc-lab">минут</div></div>
        <span class="cc-colon" aria-hidden="true">:</span>
        <div class="cc-unit"><div class="cc-num" id="ccS">00</div><div class="cc-lab">секунд</div></div>
      </div>
    </div>
  </div>`;

  const $ = id => document.getElementById(id);
  const chip = $('ccChip'), dateEl = $('ccDate'), ics = $('ccIcs'), clock = $('ccClock');
  const setNum = (el, v) => { const s = p(v); if(el.textContent !== s){ el.textContent = s; el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); } };

  if(!target){
    clock.innerHTML = `<div class="cc-tba"><div class="cc-tba-month">${monthLabel}</div><div class="cc-tba-sub">точная дата и время — скоро</div></div>`;
    chip.textContent = 'дата уточняется'; chip.className = 'cc-chip tba';
    dateEl.textContent = 'Церемония награждения во всех номинациях. Как только организатор назовёт день — здесь появится живой отсчёт.';
    ics.disabled = true; ics.title = 'Дата пока не объявлена';
  } else {
    dateEl.textContent = new Date(target).toLocaleDateString('ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'long',year:'numeric'}) + ' · ' + p(CEREMONY_HOUR) + ':00 МСК';
    ics.addEventListener('click', () => {
      const fmt = t => new Date(t).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
      const body = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//SABL//2027//RU','BEGIN:VEVENT','UID:sabl-2027-ceremony@sabl','DTSTAMP:'+fmt(Date.now()),'DTSTART:'+fmt(target),'DTEND:'+fmt(target+2*3600000),'SUMMARY:Церемония SABL 2027','DESCRIPTION:Объявление победителей премии SABL. Онлайн.','END:VEVENT','END:VCALENDAR'].join('\r\n');
      const url = URL.createObjectURL(new Blob([body],{type:'text/calendar'}));
      const a = document.createElement('a'); a.href = url; a.download = 'sabl-2027-ceremony.ics'; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  function tick(){
    if(!target) return;
    const now = Date.now();
    if(endT && now > endT){
      chip.textContent = 'сезон закрыт'; chip.className = 'cc-chip past';
      dateEl.textContent = 'Церемония прошла. Увидимся в следующем сезоне.';
      ['ccD','ccH','ccM','ccS'].forEach(id => setNum($(id), 0));
      return;
    }
    const left = target - now;
    if(left <= 0){
      chip.textContent = 'идёт сейчас'; chip.className = 'cc-chip live';
      dateEl.textContent = 'Церемония идёт прямо сейчас — подключайся.';
      ['ccD','ccH','ccM','ccS'].forEach(id => setNum($(id), 0));
      return;
    }
    chip.textContent = 'отсчёт идёт'; chip.className = 'cc-chip soon';
    const d = Math.floor(left/86400000), h = Math.floor(left%86400000/3600000), m = Math.floor(left%3600000/60000), s = Math.floor(left%60000/1000);
    setNum($('ccD'), d); setNum($('ccH'), h); setNum($('ccM'), m); setNum($('ccS'), s);
    $('ccDl').textContent = plural(d, ['день','дня','дней']);
  }
  tick();
  setInterval(tick, 1000);

let taps = 0, tapTimer = null;
  const seal = $('ccSeal'), sealCount = $('ccSealCount');
  seal.addEventListener('click', () => {
    taps++;
    if(tapTimer) clearTimeout(tapTimer);
    tapTimer = setTimeout(() => { taps = 0; sealCount.textContent = ''; seal.classList.remove('armed'); }, 2500);
    seal.classList.remove('tap'); void seal.offsetWidth; seal.classList.add('tap');
    setTimeout(() => seal.classList.remove('tap'), 320);
    if(taps >= 5){
      taps = 0; sealCount.textContent = ''; seal.classList.remove('armed');
      if(window.sablKonami) window.sablKonami();
    } else {
      sealCount.textContent = '×' + taps;
      seal.classList.add('armed');
    }
  });
})();