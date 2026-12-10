'use strict';

function whatYear(){
    let years = document.querySelectorAll('[id^="year"]');
    let activeYear = null;
    for (let year of years) {
        if (year.style.display !== 'none') { activeYear = year; break; }
    }
    return activeYear;
}

function showYear(event, year){
    document.querySelectorAll('[id^="year"]').forEach(el => { el.style.display = 'none'; });
    const target = document.getElementById('year' + year);
    if(target){
        target.style.display = 'flex';
        target.classList.add('visible');
    }
    document.querySelectorAll('.archive-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    showNom(event, 'main');
    let activeYear = whatYear();
    if (!activeYear) return;
    let btns = activeYear.querySelectorAll('.switch-btn');
    btns.forEach(btn => btn.classList.remove('active'));
    btns[0].classList.add('active');
    restartReveal(activeYear);
}

function showNom(event, category) {
    let activeYear = whatYear();
    if (!activeYear) return;
    let mainNoms = activeYear.querySelector('.main-noms');
    let dopNoms = activeYear.querySelector('.dop-noms');
    if (category === 'main') {
        mainNoms.style.display = 'block';
        dopNoms.style.display = 'none';
    } else {
        mainNoms.style.display = 'none';
        dopNoms.style.display = 'block';
    }
    let btns = activeYear.querySelectorAll('.switch-btn');
    btns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    restartReveal(category === 'main' ? mainNoms : dopNoms);
}

function restartReveal(container) {
    const cards = container.querySelectorAll('.nomcard.reveal');
    cards.forEach(c => c.classList.remove('visible', 'settled'));
    void container.offsetWidth;
    cards.forEach((c, i) => {
        c.style.transitionDelay = (i % 6) * 80 + 'ms';
        c.classList.add('visible');
        if(window.exSettle) window.exSettle(c);
    });
}

let faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    let question = item.querySelector('.faq-question');
    question.addEventListener('click', () => item.classList.toggle('active'));
});

document.addEventListener('DOMContentLoaded', function() {
    const firstYearBtn = document.querySelectorAll('.archive-btn')[0];
    const firstSwitch = document.querySelectorAll('.switch-btn')[0];
    if(firstYearBtn) firstYearBtn.classList.add('active');
    if(firstSwitch) firstSwitch.classList.add('active');
});