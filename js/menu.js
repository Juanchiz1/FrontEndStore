document.addEventListener('DOMContentLoaded', () => {
  const boton = document.querySelector('.header__menu-boton');
  const nav = document.querySelector('.navegacion');

  if (!boton || !nav) return;

  boton.addEventListener('click', () => {
    const abierto = nav.classList.toggle('navegacion--activa');
    boton.setAttribute('aria-expanded', abierto);
    boton.textContent = abierto ? '✕' : '☰';
  });

  // Cierra el menú al hacer clic en un enlace (mejor UX en móvil)
  nav.querySelectorAll('.navegacion__enlace').forEach((enlace) => {
    enlace.addEventListener('click', () => {
      nav.classList.remove('navegacion--activa');
      boton.setAttribute('aria-expanded', 'false');
      boton.textContent = '☰';
    });
  });
});