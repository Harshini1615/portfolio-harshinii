const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
const narrow = matchMedia('(max-width: 860px)');

function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

menu.hidden = false;
menu.addEventListener('click', () => showMenu(menu.getAttribute('aria-expanded') !== 'true'));
narrow.addEventListener('change', () => showMenu(false));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.navrow')) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    showMenu(false);
    menu.focus();
  }
});

// Keep navigation correct as project comparisons expand or collapse.
const sections = Array.from(document.querySelectorAll('main > section, main > footer'));
const links = Array.from(nav.querySelectorAll('a'));
let current;
function updateNav() {
  const bottom = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 1;
  const top = sections.filter(section => section.getBoundingClientRect().top <= 120).pop();
  const active = bottom ? 'contact' : top?.id || 'about';
  if (current === active) return;
  current = active;
  for (const link of links) {
    if (link.hash === '#' + active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll', updateNav, {passive: true});
addEventListener('resize', updateNav);
addEventListener('pageshow', updateNav);
document.querySelectorAll('details').forEach(item => item.addEventListener('toggle', updateNav));
updateNav();

// Content remains visible with scripting off or reduced motion enabled.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('enter');
      observer.unobserve(entry.target);
    }
  }, {threshold: 0.08});
  document.querySelectorAll('.card,.timeline-item,.skill-block,.cert').forEach(el => observer.observe(el));
}
