const menu = document.querySelector('.menu');
const nav = document.querySelector('#site-nav');
const header = document.querySelector('.header');
const narrow = matchMedia('(max-width: 820px)');
const toggle = (open) => {
  header.classList.toggle('is-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};
header.classList.add('has-menu');
menu.hidden = false;
menu.addEventListener('click', () => toggle(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (event) => { if (event.target.closest('a')) toggle(false); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggle(false);
    menu.focus();
  }
});
narrow.addEventListener('change', () => toggle(false));
