// 신청 폼 링크: 네이버 폼 또는 구글 폼 주소를 여기에 한 번만 넣으세요.
const FORM_URL = '#';

document.querySelectorAll('[data-form-link]').forEach(a => {
  a.href = FORM_URL;
  if (FORM_URL !== '#') { a.target = '_blank'; a.rel = 'noopener'; }
});

const toggle = document.querySelector('.toggle');
const menu = document.querySelector('.menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}

const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });

// 과정별 탭 (courses.html)
const tabs = document.querySelectorAll('.tab');
tabs.forEach(t => t.addEventListener('click', () => {
  tabs.forEach(x => x.setAttribute('aria-selected', x === t));
  document.querySelectorAll('.panel').forEach(p => { p.hidden = p.id !== t.dataset.panel; });
}));
