document.addEventListener('DOMContentLoaded', () => {
  const boton = document.querySelector('.scroll-arriba');
  if (!boton) return;

  window.addEventListener('scroll', () => {
    boton.classList.toggle('scroll-arriba--visible', window.scrollY > 400);
  });

  boton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});