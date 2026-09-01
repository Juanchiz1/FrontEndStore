document.addEventListener('DOMContentLoaded', () => {
  const tarjetas = document.querySelectorAll('.producto');

  if (!tarjetas.length) return;

  const observer = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada, i) => {
        if (entrada.isIntersecting) {
          setTimeout(() => {
            entrada.target.classList.add('producto--visible');
          }, i * 80); // efecto cascada
          observer.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  tarjetas.forEach((tarjeta) => observer.observe(tarjeta));
});