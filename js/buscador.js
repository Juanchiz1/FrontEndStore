document.addEventListener('DOMContentLoaded', () => {
  const campo = document.querySelector('#buscador');
  const productos = document.querySelectorAll('.producto');
  const sinResultados = document.querySelector('.buscador__sin-resultados');

  if (!campo || !productos.length) return;

  campo.addEventListener('input', () => {
    const texto = campo.value.trim().toLowerCase();
    let visibles = 0;

    productos.forEach((producto) => {
      const nombre = producto
        .querySelector('.producto__nombre')
        .textContent.toLowerCase();

      const coincide = nombre.includes(texto);
      producto.classList.toggle('producto--filtrado', !coincide);

      if (coincide) visibles++;
    });

    sinResultados.classList.toggle('buscador__sin-resultados--oculto', visibles > 0);
  });
});