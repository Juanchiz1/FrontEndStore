// Manejo de favoritos usando localStorage
// Guarda solo los IDs de los productos marcados

const FAVORITOS_KEY = 'frontendstore_favoritos';

function leerFavoritos() {
  const datos = localStorage.getItem(FAVORITOS_KEY);
  return datos ? JSON.parse(datos) : [];
}

function guardarFavoritos(favoritos) {
  localStorage.setItem(FAVORITOS_KEY, JSON.stringify(favoritos));
  actualizarContadorFavoritos();
}

function esFavorito(id) {
  return leerFavoritos().includes(id);
}

function toggleFavorito(id) {
  const favoritos = leerFavoritos();
  const index = favoritos.indexOf(id);

  if (index === -1) {
    favoritos.push(id);
  } else {
    favoritos.splice(index, 1);
  }

  guardarFavoritos(favoritos);
  return index === -1; // true si quedó agregado, false si se quitó
}

function cantidadFavoritos() {
  return leerFavoritos().length;
}

function actualizarContadorFavoritos() {
  const contadores = document.querySelectorAll('.favoritos__contador');
  const cantidad = cantidadFavoritos();

  contadores.forEach((el) => {
    el.textContent = cantidad;
    el.classList.toggle('favoritos__contador--oculto', cantidad === 0);
  });
}

document.addEventListener('DOMContentLoaded', actualizarContadorFavoritos);