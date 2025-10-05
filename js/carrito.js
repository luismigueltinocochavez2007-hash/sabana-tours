// Cargar carrito desde localStorage (si existe)
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Guardar carrito
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// 🔹 Agregar producto al carrito
function agregarAlCarrito(nombre, precio, imagen) {
  // 👉 Se recarga el carrito desde localStorage para evitar el bug
  carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  // Buscar si ya existe
  const producto = carrito.find(p => p.nombre === nombre);

  if (producto) {
    producto.cantidad++;
  } else {
    carrito.push({ nombre, precio, imagen, cantidad: 1 });
  }

  guardarCarrito();
  alert("✅ Producto agregado al carrito");
}

// 🔹 Mostrar carrito
function mostrarCarrito() {
  const tbody = document.getElementById("carrito-body");
  const totalSpan = document.getElementById("total");
  if (!tbody) return;

  tbody.innerHTML = "";
  let total = 0;

  carrito.forEach((producto, index) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td><img src="${producto.imagen}" width="60"></td>
      <td>${producto.nombre}</td>
      <td>$${producto.precio.toLocaleString()} COP</td>
      <td>
        <button onclick="cambiarCantidad(${index}, -1)">➖</button>
        ${producto.cantidad}
        <button onclick="cambiarCantidad(${index}, 1)">➕</button>
      </td>
      <td>$${(producto.precio * producto.cantidad).toLocaleString()} COP</td>
      <td><button onclick="eliminarProducto(${index})">❌</button></td>
    `;
    tbody.appendChild(fila);
    total += producto.precio * producto.cantidad;
  });

  totalSpan.textContent = `$${total.toLocaleString()} COP`;
}

// 🔹 Cambiar cantidad
function cambiarCantidad(index, cambio) {
  carrito[index].cantidad += cambio;
  if (carrito[index].cantidad <= 0) {
    carrito.splice(index, 1);
  }
  guardarCarrito();
  mostrarCarrito();
}

// 🔹 Eliminar producto
function eliminarProducto(index) {
  carrito.splice(index, 1);
  guardarCarrito();
  mostrarCarrito();
}

// 🔹 Finalizar compra
function finalizarCompra() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío");
    return;
  }
  alert("🎉 Gracias por tu compra. Te contactaremos pronto.");
  carrito = [];
  guardarCarrito();
  mostrarCarrito();
}

document.addEventListener("DOMContentLoaded", () => {
  // Solo mostrar el carrito si estamos en carrito.html
  if (window.location.pathname.includes("carrito.html")) {
    mostrarCarrito();
  }
});