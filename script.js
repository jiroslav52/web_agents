// CENTURY 21 — лендинг франшизы. Интерактив этапа 1 (вёрстка).
// Реальный калькулятор, формы и аналитика подключаются на следующих этапах.

// --- Мобильное меню ---
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => nav.classList.toggle('is-open'));
nav.addEventListener('click', e => { if (e.target.tagName === 'A') nav.classList.remove('is-open'); });

// --- Плавающая кнопка: кружок разворачивается в панель ---
const fab = document.getElementById('fab');
const fabToggle = document.getElementById('fabToggle');
const fabClose = document.getElementById('fabClose');
fabToggle.addEventListener('click', () => {
  fab.classList.add('is-open');
  fabToggle.setAttribute('aria-expanded', 'true');
});
fabClose.addEventListener('click', () => {
  fab.classList.remove('is-open');
  fabToggle.setAttribute('aria-expanded', 'false');
});

// --- Демо-калькулятор (визуализация, реальные данные подключаются позже) ---
const fmt = n => new Intl.NumberFormat('ru-RU').format(Math.round(n));
const pop = document.getElementById('c-pop');
const cityMul = { 'Москва':1.8, 'Город-миллионник':1, 'Региональный центр':.7 };
function calc(){
  const people = +pop.value;
  const f = people / 100000;
  const city = document.getElementById('c-city').value;
  const m = cityMul[city] || 1;
  const capex  = 1372030 * (0.6 + 0.4 * Math.min(f,12)) * (m>1?1.4:m);
  const rev1   = 7020656 * f * m / 10;
  const rev2   = 14512116 * f * m / 10;
  const agents = Math.max(5, Math.min(60, Math.round(15 * f * m / 10)));
  const income = rev2 / 12 * 0.18;
  document.getElementById('c-pop-label').textContent = fmt(people);
  document.getElementById('r-capex').textContent  = fmt(capex) + ' ₽';
  document.getElementById('r-rev1').textContent   = fmt(rev1) + ' ₽';
  document.getElementById('r-rev2').textContent   = fmt(rev2) + ' ₽';
  document.getElementById('r-agents').textContent = agents + ' чел.';
  document.getElementById('r-bep').textContent    = (m>1?'10–12':'8–11') + ' мес.';
  document.getElementById('r-income').textContent = 'от ' + fmt(Math.max(700000, income)) + ' ₽/мес';
}
pop.addEventListener('input', calc);
document.getElementById('c-city').addEventListener('change', calc);
document.getElementById('c-model').addEventListener('change', calc);
calc();

// --- Подсветка активного пункта навигации при скролле ---
const links = [...document.querySelectorAll('.nav a')];
const map = {};
links.forEach(a => { const id = a.getAttribute('href').slice(1); const s = document.getElementById(id); if (s) map[id] = a; });
const obs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting){
      links.forEach(l => l.style.color = '');
      if (map[en.target.id]) { map[en.target.id].style.color = 'var(--ink)'; map[en.target.id].style.background = 'var(--cream)'; }
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
Object.keys(map).forEach(id => obs.observe(document.getElementById(id)));
