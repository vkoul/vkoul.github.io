(() => {
  const root = document.documentElement;
  const button = document.querySelector('.theme-toggle');
  const stored = localStorage.getItem('theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const setTheme = (theme) => {
    root.dataset.theme = theme;
    button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#201f1c' : '#f7f5ef';
  };
  setTheme(stored || (systemDark ? 'dark' : 'light'));
  button.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    setTheme(next);
  });
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
