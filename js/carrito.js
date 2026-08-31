
const CARRITO_KEY = 'frontendstore_carrito';

function leerCarrito() {
  const datos = localStorage.getItem(CARRITO_KEY);
  return datos ? JSON.parse(datos) : [];
}

function guardarCarrito(carrito) {
  localStorage.setItem(CARRITO_KEY, JSON.stringify(carrito));
  actualizarContador();
}

function agregarAlCarrito(item) {
  const carrito = leerCarrito();

  // Si el mismo producto y talla ya está en el carrito, suma la cantidad
  const existente = carrito.find(
    (p) => p.id === item.id && p.talla === item.talla
  );

  if (existente) {
    existente.cantidad += item.cantidad;
  } else {
    carrito.push(item);
  }

  guardarCarrito(carrito);
}

function eliminarDelCarrito(index) {
  const carrito = leerCarrito();
  carrito.splice(index, 1);
  guardarCarrito(carrito);
}

function vaciarCarrito() {
  guardarCarrito([]);
}

function totalCarrito() {
  return leerCarrito().reduce((total, item) => total + item.precio * item.cantidad, 0);
}

function cantidadTotalCarrito() {
  return leerCarrito().reduce((total, item) => total + item.cantidad, 0);
}

function actualizarContador() {
  const contadores = document.querySelectorAll('.carrito__contador');
  const cantidad = cantidadTotalCarrito();

  contadores.forEach((el) => {
    el.textContent = cantidad;
    el.classList.toggle('carrito__contador--oculto', cantidad === 0);
  });
}

document.addEventListener('DOMContentLoaded', actualizarContador);