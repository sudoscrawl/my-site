(() => {
  const STORAGE_KEY = 'theme';
  const root = document.documentElement;

  const getTheme = () => (root.dataset.theme === 'light' ? 'light' : 'dark');

  const syncButtons = (theme) => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.textContent = next;
      btn.setAttribute('aria-label', `Switch to ${next} mode`);
      btn.setAttribute('aria-pressed', String(theme === 'light'));
    });
  };

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted contexts.
    }
    syncButtons(theme);
  };

  syncButtons(getTheme());

  document.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-theme-toggle]');
    if (!btn) return;
    applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
  });
})();
