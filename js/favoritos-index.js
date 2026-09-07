document.addEventListener('DOMContentLoaded', () => {
  const botones = document.querySelectorAll('.producto__favorito');

  botones.forEach((boton) => {
    const id = Number(boton.dataset.id);

    if (esFavorito(id)) marcarActivo(boton);

    boton.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const quedoAgregado = toggleFavorito(id);
      quedoAgregado ? marcarActivo(boton) : marcarInactivo(boton);
    });
  });

  function marcarActivo(boton) {
    boton.classList.add('producto__favorito--activo');
    boton.textContent = '♥';
    boton.setAttribute('aria-label', 'Quitar de favoritos');
  }

  function marcarInactivo(boton) {
    boton.classList.remove('producto__favorito--activo');
    boton.textContent = '♡';
    boton.setAttribute('aria-label', 'Agregar a favoritos');
  }
});