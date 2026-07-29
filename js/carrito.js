import { obtenerCarrito } from "./storage.js";
import { eliminarProducto, vaciarCarrito } from "./funcionesCarrito.js";
import { actualizarContador } from "./ui.js";

const renderizarCarrito = () => {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);

  const contenedor = document.getElementById("contenedor-carrito");
  const divAcciones = document.getElementById("acciones-carrito");

  contenedor.innerHTML = "";
  divAcciones.innerHTML = "";

  if (!carrito.length) {
    const mensaje = document.createElement("p");
    mensaje.classList.add("mensaje-carrito-vacio");
    mensaje.textContent = "El carrito esta vacio";

    contenedor.appendChild(mensaje);
    return;
  }

  carrito.forEach((producto, index) => {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("card-carrito");

    const datosTarjeta = document.createElement("div");
    datosTarjeta.classList.add("datos-carrito");

    const img = document.createElement("img");
    img.src = `../${producto.img}`;
    img.alt = producto.nombre;

    const titulo = document.createElement("h3");
    titulo.textContent = producto.nombre;

    const precio = document.createElement("p");
    precio.textContent = `$ ${producto.precio.toLocaleString("es-AR")}`;

    const btnEliminar = document.createElement("button");
    btnEliminar.classList.add("btn");
    btnEliminar.classList.add("btn-eliminar-carrito");
    btnEliminar.textContent = "Eliminar";

    btnEliminar.addEventListener("click", () => {
      eliminarProducto(index);
      renderizarCarrito();
    });

    tarjeta.appendChild(img);
    datosTarjeta.appendChild(titulo);
    datosTarjeta.appendChild(precio);
    datosTarjeta.appendChild(btnEliminar);
    tarjeta.appendChild(datosTarjeta);

    contenedor.appendChild(tarjeta);
  });

  const btmVaciar = document.createElement("button");
  btmVaciar.classList.add("btn");
  btmVaciar.classList.add("btn-vaciar-carrito");
  btmVaciar.textContent = "Vaciar carrito";

  btmVaciar.addEventListener("click", () => {
    vaciarCarrito();
    renderizarCarrito();
  });

  divAcciones.appendChild(btmVaciar);
};

document.addEventListener("DOMContentLoaded", () => {
  renderizarCarrito();
});
