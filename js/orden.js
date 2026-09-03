document.addEventListener('DOMContentLoaded', () => {
  const selectOrden = document.querySelector('#orden');
  const grid = document.querySelector('.grid');

  if (!selectOrden || !grid) return;

  // Guardamos el orden original de las tarjetas para poder restaurarlo
  const productosOriginales = Array.from(document.querySelectorAll('.producto'));

  function obtenerValor(producto, criterio) {
    if (criterio === 'nombre') {
      return producto.querySelector('.producto__nombre').textContent.trim().toLowerCase();
    }
    const precioTexto = producto.querySelector('.producto__precio').textContent;
    return Number(precioTexto.replace(/[^\d.]/g, ''));
  }

  selectOrden.addEventListener('change', () => {
    const valor = selectOrden.value;

    if (valor === 'original') {
      productosOriginales.forEach((producto) => grid.appendChild(producto));
      reubicarGraficos();
      return;
    }

    const [criterio, direccion] = valor.split('-');
    const productos = Array.from(document.querySelectorAll('.producto'));

    productos.sort((a, b) => {
      const valorA = obtenerValor(a, criterio);
      const valorB = obtenerValor(b, criterio);

      if (valorA < valorB) return direccion === 'asc' ? -1 : 1;
      if (valorA > valorB) return direccion === 'asc' ? 1 : -1;
      return 0;
    });

    productos.forEach((producto) => grid.appendChild(producto));
    reubicarGraficos();
  });

  // Los .grafico tienen grid-row/grid-column fijos por CSS,
  // así que al mover productos con appendChild siguen respetando su posición.
  // Esta función queda como gancho por si luego decides cambiar esa lógica.
  function reubicarGraficos() {}
});