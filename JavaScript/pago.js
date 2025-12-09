/* -----------------------------
     CARGAR RESUMEN DE PAGO
--------------------------------*/
function cargarResumen() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const contenedor = document.getElementById("resumen-pedido");
  const totalTexto = document.getElementById("total-resumen");

  contenedor.innerHTML = "";
  let total = 0;

  carrito.forEach(item => {

    // Convertimos a número SIEMPRE
    const precio = Number(item.precio);
    const cantidad = Number(item.cantidad);
    const subtotal = precio * cantidad;

    contenedor.innerHTML += `
      <div style="display:flex;gap:12px;margin-bottom:14px;align-items:center">
        <img src="${item.imagen}" style="width:70px;height:70px;object-fit:cover;border-radius:8px">

        <div>
          <p><strong>${item.nombre}</strong></p>
          <p>Talla: ${item.talla}</p>
          <p>Cantidad: ${cantidad}</p>
          <p>$${precio} c/u</p>
        </div>

        <div style="margin-left:auto;font-weight:600;color:#8a6950">
          $${subtotal}
        </div>
      </div>
    `;

    total += subtotal;
  });

  totalTexto.textContent = "Total: $" + total;
}

/* Ejecutar al cargar */
document.addEventListener("DOMContentLoaded", cargarResumen);
