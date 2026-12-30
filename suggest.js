'use strict';
/* ===== Предложение номинантов: редактор списка, привязка к аккаунту ===== */
const SUG_URL = String.fromCharCode(104,116,116,112,115,58,47,47,118,111,116,101,45,49,53,51,53,45,115,97,98,108,45,100,101,102,97,117,108,116,45,114,116,100,98,46,101,117,114,111,112,101,45,119,101,115,116,49,46,102,105,114,101,98,97,115,101,100,97,116,97,98,97,115,101,46,97,112,112);
const SUG_LS = 'sabl2027_auth_user';
/* ⚙️ Окно приёма предложений (Предложный тур по правилам, МСК) */
const SUG_OPEN  = Date.parse('2026-11-07T00:00:00+03:00');
const SUG_CLOSE = Date.parse('2027-01-15T00:00:00+03:00');
/* ⚙️ Номинации, где по умолчанию ДВА номинанта */
const SUG_TWO = ['пара года', 'стиль года', 'событие года'];

(function(){
  const esc = s => String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = s => String(s||'').toLowerCase().replace(/\s+/g,' ').trim();
  const arr = x => !x?[]:Array.isArray(x)?x:Object.keys(x).sort((a,b)=>a-b).map(k=>x[k]);
  let currentNom = null, rows = [], allSugs = [];

  /* --- блокировка скролла без прыжка наверх (общая с кабинетом) --- */
  let _n = 0;
  window.sablLockScroll = () => {
    _n++;
    document.documentElement.classList.add('scroll-locked');
    document.body.classList.add('modal-open');
  };
  window.sablUnlockScroll = () => {
    _n = Math.max(0, _n-1);
    if(_n === 0){
      document.documentElement.classList.remove('scroll-locked');
      document.body.classList.remove('modal-open');
    }
  };

  const overlay = document.createElement('div');
  overlay.className = 'propose-overlay';
  overlay.id = 'proposeOverlay';
  overlay.innerHTML = `<div class="propose-panel">
    <button class="propose-close" type="button" aria-label="Закрыть">✕</button>
    <h3 id="proposeTitle"></h3>
    <p class="propose-sub" id="proposeSub"></p>
    <div class="propose-rows" id="proposeRows"></div>
    <button class="propose-add" type="button" id="proposeAdd">＋ Добавить номинанта</button>
    <div class="propose-error" id="proposeError"></div>
    <button class="propose-submit" type="button" id="proposeSubmit">Отправить предложение</button>
  </div>`;
  document.body.appendChild(overlay);

  const myKey = () => localStorage.getItem(SUG_LS);
  const myRecord = nom => allSugs.find(s => s.key === myKey() && norm(s.nom) === norm(nom));

  function renderRows(){
    const box = document.getElementById('proposeRows');
    box.innerHTML = rows.map((v,i) => `<div class="propose-row">
      <input type="text" data-i="${i}" maxlength="120" placeholder="Номинант ${i+1}: Фамилия Имя или название" value="${esc(v)}" autocomplete="off">
      <button class="propose-row-del" type="button" data-i="${i}" title="Убрать поле" ${rows.length<=1?'disabled':''}>🗑</button>
    </div>`).join('');
  }
  function syncRows(){
    overlay.querySelectorAll('#proposeRows input').forEach(inp => { rows[+inp.dataset.i] = inp.value; });
  }
  function open(nom){
    currentNom = nom;
    const rec = myRecord(nom);
    const def = SUG_TWO.includes(norm(nom)) ? 2 : 1;
    rows = rec && Array.isArray(rec.values) && rec.values.length ? rec.values.slice() : Array(def).fill('');
    document.getElementById('proposeTitle').textContent = 'Предложить · ' + nom;
    document.getElementById('proposeSub').textContent = rec
      ? 'Твои текущие предложения. Правь, добавляй или убирай — минимум одно поле.'
      : (def === 2 ? 'По умолчанию два номинанта. Добавляй сколько хочешь, минимум один.' : 'Впиши номинанта. Добавляй сколько хочешь, минимум один.');
    document.getElementById('proposeError').textContent = '';
    renderRows();
    overlay.classList.add('active');
    window.sablLockScroll();
    const first = overlay.querySelector('#proposeRows input'); if(first) first.focus();
  }
  function close(){
    overlay.classList.remove('active');
    window.sablUnlockScroll();
    currentNom = null;
  }
  function refreshButtons(){
    document.querySelectorAll('.propose-btn').forEach(b => {
      const has = !!myRecord(b.dataset.nom);
      b.innerHTML = has ? '✦ Предложить ещё' : '✦ Предложить';
    });
  }
  const toast = msg => {
    const t = document.createElement('div');
    t.className = 'propose-toast'; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  };

  document.addEventListener('click', e => {
    const pb = e.target.closest('.propose-btn');
    if(pb){ open(pb.dataset.nom); return; }
    if(e.target === overlay || e.target.closest('.propose-close')){ close(); return; }
    if(e.target.closest('#proposeAdd')){ syncRows(); rows.push(''); renderRows(); const ins=overlay.querySelectorAll('#proposeRows input'); ins[ins.length-1].focus(); return; }
    const del = e.target.closest('.propose-row-del');
    if(del && !del.disabled){ syncRows(); rows.splice(+del.dataset.i,1); renderRows(); return; }
  });
  document.addEventListener('input', e => {
    if(e.target.matches('#proposeRows input')) rows[+e.target.dataset.i] = e.target.value;
  });
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && overlay.classList.contains('active')) close(); });

  document.getElementById('proposeSubmit').addEventListener('click', async () => {
    const err = document.getElementById('proposeError');
    const now = Date.now();
    if(now < SUG_OPEN || now >= SUG_CLOSE){ err.textContent = 'Приём предложений сейчас закрыт.'; return; }
    const key = myKey();
    if(!key){ err.textContent = 'Сначала войди в кабинет, чтобы предложить номинанта.'; return; }
    syncRows();
    const values = rows.map(v => String(v||'').trim());
    if(!values.length || values.some(v => !v)){ err.textContent = 'Заполни все поля (минимум одно).'; return; }
    const rec = { nom: currentNom, key, author: key.split('|')[0], values, t: now };
    const idx = allSugs.findIndex(s => s.key === key && norm(s.nom) === norm(currentNom));
    if(idx >= 0) allSugs[idx] = rec; else allSugs.push(rec);
    const r = await fetch(SUG_URL + '/suggestions_2027.json', {method:'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify(allSugs)});
    if(!r.ok){ err.textContent = 'Не удалось отправить (код ' + r.status + '). Попробуй ещё раз.'; return; }
    refreshButtons();
    close();
    toast(idx >= 0 ? 'Предложения обновлены ✦' : 'Предложение отправлено организатору ✦');
  });

  document.addEventListener('DOMContentLoaded', async () => {
    allSugs = arr(await (await fetch(SUG_URL + '/suggestions_2027.json')).json().catch(() => null));
    refreshButtons();
    const now = Date.now();
    const closed = now < SUG_OPEN || now >= SUG_CLOSE;
    document.querySelectorAll('.propose-btn').forEach(b => { if(closed){ b.disabled = true; b.title = 'Приём предложений закрыт'; } });
  });
})();