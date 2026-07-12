function applyTheme(theme) {
  const resolvedTheme = theme === 'dark' ? 'dark' : 'light';
  document.body.setAttribute('data-theme', resolvedTheme);
  document.documentElement.setAttribute('data-theme', resolvedTheme);
  document.documentElement.style.colorScheme = resolvedTheme;
  localStorage.setItem('pulse-theme', resolvedTheme);

  document.querySelectorAll('[data-theme-toggle]').forEach((toggle) => {
    toggle.setAttribute('aria-pressed', resolvedTheme === 'dark' ? 'true' : 'false');
    toggle.innerHTML = resolvedTheme === 'dark' ? '☀️' : '🌙';
    toggle.setAttribute('title', resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  });
}

export function initTheme() {
  const saved = localStorage.getItem('pulse-theme');
  applyTheme(saved === 'dark' ? 'dark' : 'light');
}

export function toggleTheme() {
  const current = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(current);
  return current;
}
