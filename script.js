const root = document.documentElement;
const themeButton = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const themeLabel = document.querySelector('.theme-label');

function updateThemeControl() {
  const isDark = root.dataset.theme !== 'light';
  themeIcon.textContent = isDark ? '☀' : '☾';
  themeLabel.textContent = isDark ? 'Light mode' : 'Dark mode';
  themeButton.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

updateThemeControl();
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch (error) { /* Theme still works for this visit. */ }
  updateThemeControl();
});

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = `© ${new Date().getFullYear()}`;

// V3.1 project filters
const filterButtons = document.querySelectorAll('[data-filter]');
const showcaseCards = document.querySelectorAll('#projects [data-category]');
filterButtons.forEach(button => button.addEventListener('click', () => {
  const selected = button.dataset.filter;
  filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  let visible = 0;
  showcaseCards.forEach(card => { card.hidden = selected !== 'All' && card.dataset.category !== selected; if (!card.hidden) visible++; });
  document.querySelector('.filter-count').textContent = `${visible} project${visible === 1 ? '' : 's'} shown`;
}));
