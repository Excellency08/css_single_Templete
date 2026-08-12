// Lightweight page script for public/ pages. Re-uses main script logic when loaded.
document.addEventListener('DOMContentLoaded', () => {
  // If the main script is available in parent scope, nothing to do.
  if (window.API) return;
  // Minimal interactions: set year and hook contact form
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const form = document.getElementById('consultationForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      try {
        const res = await fetch((location.origin.includes('localhost')? 'http://localhost:3000' : '') + '/api/consultations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        const json = await res.json();
        document.getElementById('formResponse').textContent = json?.message || 'Request sent';
        form.reset();
      } catch (err) {
        document.getElementById('formResponse').textContent = 'Error sending request';
      }
    });
  }
});
// Public script forwards to the root `script.js` during refactor.
// Keep this file minimal to preserve existing references.
@import url('../script.js');
