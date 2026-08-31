document.addEventListener('DOMContentLoaded', () => {
  const cuerpoTabla = document.querySelector('.carrito__contenido');
  const tabla = document.querySelector('.carrito__tabla');
  const carritoVacio = document.querySelector('.carrito__vacio');
  const totalEl = document.querySelector('.carrito__total-cantidad');
  const btnVaciar = document.querySelector('.carrito__vaciar');

  function renderizar() {
    const carrito = leerCarrito();
    cuerpoTabla.innerHTML = '';

    if (carrito.length === 0) {
      tabla.classList.add('carrito__tabla--oculto');
      carritoVacio.classList.remove('carrito__vacio--oculto');
      totalEl.textContent = '$0';
      return;
    }

    tabla.classList.remove('carrito__tabla--oculto');
    carritoVacio.classList.add('carrito__vacio--oculto');

    carrito.forEach((item, index) => {
      const fila = document.createElement('tr');
      const subtotal = item.precio * item.cantidad;

      fila.innerHTML = `
        <td><img class="carrito__imagen" src="${item.imagen}" alt="${item.nombre}"></td>
        <td>${item.nombre}</td>
        <td>${item.talla}</td>
        <td>${item.cantidad}</td>
        <td>$${item.precio}</td>
        <td>$${subtotal}</td>
        <td><button class="carrito__eliminar" data-index="${index}" type="button">&times;</button></td>
      `;

      cuerpoTabla.appendChild(fila);
    });

    totalEl.textContent = `$${totalCarrito()}`;

    document.querySelectorAll('.carrito__eliminar').forEach((boton) => {
      boton.addEventListener('click', (e) => {
        const index = Number(e.target.dataset.index);
        eliminarDelCarrito(index);
        renderizar();
      });
    });
  }

  btnVaciar.addEventListener('click', () => {
    vaciarCarrito();
    renderizar();
  });

  renderizar();
});