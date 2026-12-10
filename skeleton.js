'use strict';
document.addEventListener('DOMContentLoaded', () => {
  const key = localStorage.getItem('sabl2027_auth_user');
  const rows = n => Array.from({length:n}, () =>
    '<div class="skel-row"><div class="skel skel-rank"></div><div class="skel skel-name"></div><div class="skel skel-val"></div></div>'
  ).join('');

  const top = document.getElementById('topWeek');
  if(top && !top.innerHTML.trim()){
    top.innerHTML = '<div class="skel-card"><div class="skel skel-line short"></div>' + rows(6) + '</div>';
  }

  const quote = document.getElementById('quoteHome');
  if(quote && !quote.innerHTML.trim()){
    quote.innerHTML = '<div class="skel-card"><div class="skel skel-line short"></div><div class="skel skel-line"></div><div class="skel skel-line"></div><div class="skel skel-line short"></div></div>';
  }

  const hype = document.getElementById('hypeHome');
  if(hype && key && !hype.hidden){
    hype.innerHTML = '<div class="skel-card"><div class="skel skel-gauge"></div><div class="skel skel-num"></div><div class="skel skel-line"></div><div class="skel skel-line short"></div></div>';
  }
});