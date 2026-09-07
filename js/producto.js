document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));

  const producto = productos.find((p) => p.id === id) || productos[0];

  document.title = `FrontEnd Store - ${producto.nombre}`;
  document.querySelector('.producto-detalle__titulo').textContent = producto.nombre;
  document.querySelector('.camisa__imagen').src = producto.imagen;
  document.querySelector('.camisa__imagen').alt = `Camiseta de ${producto.nombre}`;
  document.querySelector('.camisa__descripcion').textContent = producto.descripcion;
  document.querySelector('.camisa__precio').textContent = `$${producto.precio}`;

  const formulario = document.querySelector('.formulario');
  const mensaje = document.querySelector('.formulario__mensaje');

  formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    const talla = document.querySelector('#talla').value;
    const cantidadInput = document.querySelector('#cantidad');
    const cantidad = Number(cantidadInput.value);

    if (!talla) {
      mostrarMensaje('Selecciona una talla', 'error');
      return;
    }

    if (!cantidad || cantidad < 1) {
      mostrarMensaje('Indica una cantidad válida', 'error');
      return;
    }

    agregarAlCarrito({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      imagen: producto.imagen,
      talla,
      cantidad,
    });

    mostrarMensaje('¡Producto agregado al carrito!', 'exito');
    formulario.reset();
  });

  function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = `formulario__mensaje formulario__mensaje--${tipo}`;
    mensaje.classList.remove('formulario__mensaje--oculto');

    setTimeout(() => {
      mensaje.classList.add('formulario__mensaje--oculto');
    }, 2500);
  }

  // --- Favoritos ---
  const botonFavorito = document.querySelector('.producto-detalle__favorito');

  function pintarFavorito() {
    if (esFavorito(producto.id)) {
      botonFavorito.classList.add('producto-detalle__favorito--activo');
      botonFavorito.textContent = '♥';
      botonFavorito.setAttribute('aria-label', 'Quitar de favoritos');
    } else {
      botonFavorito.classList.remove('producto-detalle__favorito--activo');
      botonFavorito.textContent = '♡';
      botonFavorito.setAttribute('aria-label', 'Agregar a favoritos');
    }
  }

  pintarFavorito();

  botonFavorito.addEventListener('click', () => {
    toggleFavorito(producto.id);
    pintarFavorito();
  });
});