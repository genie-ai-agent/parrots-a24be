import { species, facts, tips } from './data.js';

// date
const today = new Date();
const opts = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
document.getElementById('today').textContent = today.toLocaleDateString('en-US', opts);

// clock
function tick() {
  const t = new Date();
  const hh = String(t.getHours()).padStart(2, '0');
  const mm = String(t.getMinutes()).padStart(2, '0');
  const ss = String(t.getSeconds()).padStart(2, '0');
  document.getElementById('clock').textContent = `● ${hh}:${mm}:${ss}`;
}
tick(); setInterval(tick, 1000);

// facts
const fg = document.getElementById('facts-grid');
fg.innerHTML = facts.map(f => `
  <div class="fact">
    <span class="n">${f.n}</span>
    <span class="label">${f.label}</span>
  </div>
`).join('');

// species
const sg = document.getElementById('species-grid');
sg.innerHTML = species.map(s => `
  <article class="card" data-name="${s.name}">
    <div class="swatch" style="background: linear-gradient(135deg, ${s.color}, ${s.accent});">
      <span>${s.emoji}</span>
    </div>
    <h3>${s.name}</h3>
    <div class="sci">${s.sci}</div>
    <div class="stats">
      <span class="stat">→ ${s.region}</span>
      <span class="stat">↔ ${s.size}</span>
      <span class="stat">◷ ${s.lifespan}</span>
    </div>
    <p class="blurb">${s.blurb}</p>
    <span class="more">tap to read →</span>
  </article>
`).join('');

sg.addEventListener('click', e => {
  const card = e.target.closest('.card');
  if (!card) return;
  card.classList.toggle('open');
  const more = card.querySelector('.more');
  more.textContent = card.classList.contains('open') ? '↓ less' : 'tap to read →';
});

// tips
const tg = document.getElementById('tips-grid');
tg.innerHTML = tips.map(t => `
  <div class="tip">
    <span class="icon">${t.icon}</span>
    <h3>${t.title}</h3>
    <p>${t.body}</p>
  </div>
`).join('');

// wordmark stagger hover (mobile-safe)
document.querySelectorAll('.wordmark span').forEach((el, i) => {
  el.style.transitionDelay = `${i * 30}ms`;
});
