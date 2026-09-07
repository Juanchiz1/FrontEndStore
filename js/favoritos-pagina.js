document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('.favoritos__grid');
  const vacio = document.querySelector('.favoritos__vacio');

  function renderizar() {
    const idsFavoritos = leerFavoritos();
    const productosFavoritos = productos.filter((p) => idsFavoritos.includes(p.id));

    grid.innerHTML = '';

    if (productosFavoritos.length === 0) {
      vacio.classList.remove('favoritos__vacio--oculto');
      grid.classList.add('favoritos__grid--oculto');
      return;
    }

    vacio.classList.add('favoritos__vacio--oculto');
    grid.classList.remove('favoritos__grid--oculto');

    productosFavoritos.forEach((producto) => {
      const tarjeta = document.createElement('div');
      tarjeta.className = 'producto producto--visible';
      tarjeta.innerHTML = `
        <button class="producto__favorito producto__favorito--activo" type="button" data-id="${producto.id}" aria-label="Quitar de favoritos">♥</button>
        <a href="producto.html?id=${producto.id}">
            <img class="producto__imagen" src="${producto.imagen}" alt="Logo de ${producto.nombre}">
            <div class="producto__overlay"><span>Ver producto →</span></div>
            <div class="producto__informacion">
                <p class="producto__nombre">${producto.nombre}</p>
                <p class="producto__precio">$${producto.precio}</p>
            </div>
        </a>
      `;
      grid.appendChild(tarjeta);
    });

    grid.querySelectorAll('.producto__favorito').forEach((boton) => {
      boton.addEventListener('click', (e) => {
        e.preventDefault();
        const id = Number(boton.dataset.id);
        toggleFavorito(id);
        renderizar();
      });
    });
  }

  renderizar();
});