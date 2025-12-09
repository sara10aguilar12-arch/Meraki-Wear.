/* -----------------------------
   AGREGAR PRODUCTOS AL CARRITO
   Ahora incluye talla + cantidad
--------------------------------*/
function agregarAlCarrito(nombre, precio, imagen, talla, cantidad) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    // Buscar si existe el mismo producto con la misma talla
    const existente = carrito.find(
        item => item.nombre === nombre && item.talla === talla
    );

    if (existente) {
        existente.cantidad += cantidad; // suma cantidades
    } else {
        carrito.push({
            nombre: nombre,
            precio: precio,
            imagen: imagen,
            talla: talla,
            cantidad: cantidad
        });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert("Producto agregado al carrito 🛒");
}


/* -----------------------------
            MOSTRAR CARRITO
--------------------------------*/
function mostrarCarrito() {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const contenedor = document.getElementById("lista-carrito");
    const totalHTML = document.getElementById("total");

    if (!contenedor) return;

    contenedor.innerHTML = "";
    let total = 0;

    carrito.forEach((item, index) => {
        const subtotal = item.precio * item.cantidad;

        contenedor.innerHTML += `
            <div class="item-carrito">
                <img src="${item.imagen}" width="80">
                <div>
                    <h4>${item.nombre}</h4>
                    <p>Talla: <strong>${item.talla}</strong></p>
                    <p>$${item.precio} x ${item.cantidad} = $${subtotal}</p>
                </div>

                <button onclick="sumar(${index})">+</button>
                <button onclick="restar(${index})">-</button>
                <button onclick="eliminarProducto(${index})">Eliminar</button>
            </div>
        `;

        total += subtotal;
    });

    totalHTML.textContent = "Total: $" + total;
}


/* -----------------------------
       SUMAR / RESTAR
--------------------------------*/
function sumar(i) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito[i].cantidad += 1;
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

function restar(i) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    if (carrito[i].cantidad > 1) {
        carrito[i].cantidad -= 1;
    } else {
        carrito.splice(i, 1);
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}


/* -----------------------------
         ELIMINAR PRODUCTO
--------------------------------*/
function eliminarProducto(i) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    carrito.splice(i, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}


/* -----------------------------
     INICIAR AL CARGAR
--------------------------------*/
document.addEventListener("DOMContentLoaded", mostrarCarrito);

/* Put in javascript/carrito.js */

/* agregarAlCarrito: nombre, precio (number), imagen (path), talla (string), cantidad (int) */
function agregarAlCarrito(nombre, precio, imagen, talla='M', cantidad=1) {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

  // find same product + talla
  const idx = carrito.findIndex(it => it.nombre === nombre && it.talla === talla);
  if (idx >= 0) {
    carrito[idx].cantidad = (carrito[idx].cantidad || 0) + cantidad;
  } else {
    carrito.push({ nombre, precio, imagen, talla, cantidad });
  }

  localStorage.setItem('carrito', JSON.stringify(carrito));
  // small non-blocking notification
  showToast('Producto agregado al carrito 🛒');
}

/* mostrarCarrito() -> used on carrito.html */
function mostrarCarrito() {
  const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  const cont = document.getElementById('lista-carrito');
  const totalEl = document.getElementById('total');

  if (!cont) return;

  cont.innerHTML = '';
  let total = 0;

  carrito.forEach((it, i) => {
    const subtotal = it.precio * it.cantidad;
    total += subtotal;

    const div = document.createElement('div');
    div.className = 'item-carrito';
    div.innerHTML = `
      <img src="${it.imagen}" alt="${it.nombre}">
      <div class="item-info">
        <h4>${it.nombre}</h4>
        <p>Talla: <strong>${it.talla}</strong></p>
        <p>$${it.precio} x ${it.cantidad} = $${subtotal}</p>
      </div>
      <div class="qty-controls">
        <button onclick="cambiarCantidad(${i}, 1)">+</button>
        <button onclick="cambiarCantidad(${i}, -1)">-</button>
        <button onclick="eliminarProducto(${i})">Eliminar</button>
      </div>
    `;
    cont.appendChild(div);
  });

  totalEl.textContent = 'Total: $' + total;
}

/* cambiar cantidad */
function cambiarCantidad(index, delta) {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  if (!carrito[index]) return;
  carrito[index].cantidad += delta;
  if (carrito[index].cantidad <= 0) carrito.splice(index,1);
  localStorage.setItem('carrito', JSON.stringify(carrito));
  mostrarCarrito();
}

function eliminarProducto(index) {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  carrito.splice(index,1);
  localStorage.setItem('carrito', JSON.stringify(carrito));
  mostrarCarrito();
}

function vaciarCarrito() {
  localStorage.removeItem('carrito');
  mostrarCarrito();
}

/* small toast */
function showToast(msg){
  let t = document.getElementById('mw-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'mw-toast';
    t.style.position='fixed';
    t.style.right='18px';
    t.style.bottom='18px';
    t.style.background='rgba(0,0,0,0.7)';
    t.style.color='white';
    t.style.padding='12px 16px';
    t.style.borderRadius='10px';
    t.style.zIndex=9999;
    t.style.fontSize='14px';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = '1';
  setTimeout(()=> t.style.opacity='0', 1600);
}

/* init on load for carrito page */
document.addEventListener('DOMContentLoaded', mostrarCarrito);