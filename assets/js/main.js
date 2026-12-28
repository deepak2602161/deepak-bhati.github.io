// Theme toggle functionality
document.addEventListener('DOMContentLoaded', function() {
  const themeToggle = document.querySelector('.theme-toggle');
  const html = document.documentElement;

  // Load saved theme or use system preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    html.setAttribute('data-theme', savedTheme);
  }

  // Theme cycle: system → light → dark → system
  themeToggle.addEventListener('click', function() {
    const currentTheme = html.getAttribute('data-theme');
    let newTheme;

    if (currentTheme === 'light') {
      newTheme = 'dark';
    } else if (currentTheme === 'dark') {
      newTheme = null; // System default
    } else {
      newTheme = 'light';
    }

    if (newTheme) {
      html.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
    } else {
      html.removeAttribute('data-theme');
      localStorage.removeItem('theme');
    }

    updateToggleLabel();
  });

  function updateToggleLabel() {
    const currentTheme = html.getAttribute('data-theme');
    if (currentTheme === 'light') {
      themeToggle.setAttribute('aria-label', 'Switch to dark theme');
    } else if (currentTheme === 'dark') {
      themeToggle.setAttribute('aria-label', 'Switch to system theme');
    } else {
      themeToggle.setAttribute('aria-label', 'Switch to light theme');
    }
  }

  updateToggleLabel();
});
