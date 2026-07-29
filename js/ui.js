export const actualizarContador = (carrito) => {
  const contador = document.getElementById("contador-carrito");

  if (contador) {
    contador.textContent = carrito.length;
  }
};

export const mostrarMensaje = (texto) => {
  Swal.fire({
    position: "bottom-end",
    icon: "success",
    title: "Producto Agregado",
    showConfirmButton: false,
    timer: 1000,
  });
};
