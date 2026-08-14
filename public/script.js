document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('css-theme') || 'light';
  const toggleButtons = document.querySelectorAll('[data-theme-toggle]');

  const updateTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    toggleButtons.forEach((button) => {
      button.textContent = theme === 'dark' ? '☀' : '🌙';
      button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      button.title = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    });
    localStorage.setItem('css-theme', theme);
  };

  updateTheme(savedTheme);

  toggleButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      updateTheme(nextTheme);
    });
  });

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  const burger = document.querySelector('[data-mobile-toggle]');
  const mobileNav = document.querySelector('[data-mobile-nav]');
  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(isOpen));
    });
  }

  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  const form = document.getElementById('consultationForm');
  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const status = document.getElementById('formResponse');
      const submitButton = form.querySelector('button[type="submit"]');
      if (submitButton) submitButton.disabled = true;

      const payload = Object.fromEntries(new FormData(form).entries());

      try {
        const response = await fetch((location.origin.includes('localhost') ? 'http://localhost:3000' : '') + '/api/consultations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Request failed');

        if (status) status.textContent = data.message || 'Request sent successfully.';
        form.reset();
      } catch (error) {
        if (status) status.textContent = error.message || 'Unable to send request right now.';
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }
});
