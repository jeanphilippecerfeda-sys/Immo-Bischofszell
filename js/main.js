// Nav scroll
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
});
nav.classList.toggle('scrolled', window.scrollY > 30);

// Hamburger
const ham = document.querySelector('.hamburger');
const links = document.querySelector('.nav-links');
if (ham) ham.addEventListener('click', () => links.classList.toggle('open'));

// Active link
const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  if (a.getAttribute('href') === page) a.classList.add('active');
});

// Scroll reveal
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

// Counter animation
function counter(el) {
  const target = +el.dataset.target;
  const suffix = el.dataset.suffix || '';
  const dur = 1600, step = target / (dur / 16);
  let cur = 0;
  const t = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = Math.floor(cur) + suffix;
    if (cur >= target) clearInterval(t);
  }, 16);
}
const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-target]').forEach(counter);
      statsObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
const sb = document.querySelector('.stats-bar');
if (sb) statsObs.observe(sb);

// Form
const form = document.getElementById('kontakt-form');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    btn.textContent = 'Gesendet ✓';
    btn.style.cssText = 'background:#2E6E45;color:#fff;pointer-events:none';
    setTimeout(() => { btn.textContent = 'Anfrage senden'; btn.style.cssText = ''; form.reset(); }, 4000);
  });
}
