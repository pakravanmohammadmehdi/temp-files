// --------- THEME TOGGLE ---------
const root = document.documentElement;
const toggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');

// Initialize theme
if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  root.classList.add('dark');
}

// Toggle theme
toggle?.addEventListener('click', () => {
  root.classList.toggle('dark');
  localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
  updateToggleAria();
});

function updateToggleAria() {
  if (!toggle) return;
  const isDark = root.classList.contains('dark');
  toggle.setAttribute('aria-pressed', String(isDark));
}

updateToggleAria();