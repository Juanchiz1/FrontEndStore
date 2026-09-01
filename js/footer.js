document.addEventListener('DOMContentLoaded', () => {
  const anioEl = document.querySelector('.footer__anio');
  if (anioEl) {
    anioEl.textContent = `© ${new Date().getFullYear()}`;
  }
});