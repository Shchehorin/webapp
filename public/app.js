const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.setAttribute('aria-label', isExpanded ? 'Відкрити меню' : 'Закрити меню');
  siteNav.classList.toggle('open', !isExpanded);
  document.body.classList.toggle('menu-open', !isExpanded);
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Відкрити меню');
    siteNav.classList.remove('open');
    document.body.classList.remove('menu-open');
  });
});

document.querySelector('#current-year').textContent = new Date().getFullYear();
