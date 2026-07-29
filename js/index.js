import { agregarAlCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

const renderizarProductos = () => {
  const contenedor = document.getElementById("contenedor-tarjetas");
  fetch("./data/productos.json")
    .then((res) => res.json())
    .then((data) => {
      data.forEach((producto) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("card", "text-secondary");

        const img = document.createElement("img");
        img.src = `./${producto.img}`;
        img.alt = producto.nombre;

        const datosTarjeta = document.createElement("div");
        datosTarjeta.classList.add("datos-tarjeta", "text-secondary");

        const titulo = document.createElement("h3");
        titulo.textContent = producto.nombre;

        const precio = document.createElement("p");
        precio.textContent = `$ ${producto.precio.toLocaleString("es-AR")}`;

        const boton = document.createElement("button");
        boton.classList.add("btn", "btn-card");
        boton.textContent = "Agregar al carrito";

        boton.addEventListener("click", () => {
          agregarAlCarrito(producto);
        });

        tarjeta.appendChild(img);
        datosTarjeta.appendChild(titulo);
        datosTarjeta.appendChild(precio);
        datosTarjeta.appendChild(boton);
        tarjeta.appendChild(datosTarjeta);

        contenedor.appendChild(tarjeta);
      });
    })
    .catch((error) => console.log(error));
};

document.addEventListener("DOMContentLoaded", () => {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);
  renderizarProductos();
});
