# FrontEnd Store

Catálogo de camisetas para developers, con los logos de los lenguajes y frameworks que más usamos: React, Vue, Angular, Node, GraphQL, TypeScript, y varios más.

Empezó como un ejercicio de un curso de HTML y CSS con Grid. Lo retomé para el portafolio y terminé agregándole bastante más: página de producto dinámica, carrito, favoritos, buscador y algunas animaciones.

![Catálogo de productos](screenshots/catalogo.png)

## Qué tiene

- **Catálogo dinámico**: cada camiseta lleva a su propia página de producto (`producto.html?id=`), generada a partir de un array de datos en JS.
- **Carrito de compras**: agregar, quitar y vaciar productos, con persistencia en `localStorage` y contador en tiempo real en el nav.
- **Favoritos**: marca productos con el corazón y revísalos después en su propia página.
- **Buscador y orden**: filtra por nombre en tiempo real, y ordena por nombre o precio.
- **Menú responsive**: nav colapsable en móvil.
- **Animaciones al hacer scroll**: las tarjetas entran en cascada usando `IntersectionObserver`, con overlay al pasar el mouse.
- **Página 404** personalizada.

![Buscador, orden y favoritos](screenshots/busqueda-y-favoritos.png)

| Producto | Carrito |
|---|---|
| ![Página de producto](screenshots/detalle-producto.png) | ![Carrito de compras](screenshots/carrito.png) |

## Tecnologías

HTML5, CSS3 (Grid, variables CSS, animaciones) y JavaScript vanilla. Sin frameworks ni librerías — todo el estado (carrito, favoritos) se maneja con `localStorage`.

## Estructura

FrontEndStore/
├── css/ # un archivo por componente (header, nav, footer, productos...)
├── js/ # productos.js (datos), carrito.js, favoritos.js, etc.
├── img/
├── index.html # catálogo
├── producto.html # detalle dinámico por ?id=
├── carrito.html
├── favoritos.html
├── nosotros.html
└── 404.html


## Correrlo local

No necesita build ni instalación, es HTML/CSS/JS plano. Clona el repo y ábrelo con Live Server (extensión de VS Code) para que `localStorage` y las rutas funcionen bien:

```bash
git clone https://github.com/TU_USUARIO/FrontEndStore.git
```

Abre `index.html` con Live Server o cualquier servidor local.

## Demo

[TU_LINK_LIVE](https://juanchiz1.github.io/FrontEndStore/)

---

Hecho por [Juan Diego Negrete](https://github.com/Juanchiz1)