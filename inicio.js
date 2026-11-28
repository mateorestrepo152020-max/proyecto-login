const bienvenida = document.querySelector("#bienvenida");
const cerrarSesion = document.querySelector("#cerrarSesion");

// Obtener usuario activo
const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));

// Verificar sesión
if (!usuario) {
  window.location.href = "index.html";
} else {
  bienvenida.textContent = usuario.nombre;
}

// Cerrar sesión
cerrarSesion.addEventListener("click", function () {
  localStorage.removeItem("usuarioActivo");
  window.location.href = "index.html";
});

/* ============================================================
   FORMULARIO DE PRODUCTO (FormData + querySelector)
   - Validar que no haya campos vacíos
   - Guardar en localStorage
   - Mostrar los datos registrados
   ============================================================ */

const formProducto = document.querySelector("#formProducto");
const listaProductos = document.querySelector("#listaProductos");
const mensajeForm = document.querySelector("#mensajeForm");

// Clave en localStorage
const KEY_PRODUCTOS = "productosRegistrados";

/**
 * Valida con FormData que ningún campo esté vacío.
 * Devuelve true si todo está completo, false si hay vacíos.
 */
function validarFormularioConFormData(form) {
  const formData = new FormData(form);
  let hayVacios = false;

  // Recorremos todas las entradas del FormData
  for (const [nombre, valor] of formData.entries()) {
    if (String(valor).trim() === "") {
      hayVacios = true;
      break;
    }
  }

  return !hayVacios;
}

/**
 * Convierte FormData a un objeto plano
 */
function formDataToObject(formData) {
  const obj = {};
  for (const [key, value] of formData.entries()) {
    obj[key] = String(value).trim();
  }
  return obj;
}

/**
 * Guarda el producto en localStorage
 */
function guardarProducto(producto) {
  const productos = JSON.parse(localStorage.getItem(KEY_PRODUCTOS)) || [];
  // Añadimos un id simple basado en timestamp
  producto.id = Date.now();
  productos.push(producto);
  localStorage.setItem(KEY_PRODUCTOS, JSON.stringify(productos));
  return productos;
}

/**
 * Renderiza la lista de productos en el DOM
 */
function mostrarProductos() {
  const productos = JSON.parse(localStorage.getItem(KEY_PRODUCTOS)) || [];

  if (productos.length === 0) {
    listaProductos.innerHTML =
      '<p class="vacio">Aún no hay productos registrados.</p>';
    return;
  }

  listaProductos.innerHTML = productos
    .map(
      (p) => `
    <div class="producto-card">
      <strong>${p.codigo} — ${p.nombre}</strong>
      <div class="meta">
        ${p.categoria} · ${p.marca} ${p.modelo}<br>
        Precio: $${p.precio} · Stock: ${p.stock} ${p.unidad}<br>
        Proveedor: ${p.proveedor} · Ubicación: ${p.ubicacion}<br>
        Ingreso: ${p.fechaIngreso} · Color: ${p.color} · Material: ${p.material}<br>
        Peso: ${p.peso} kg · Garantía: ${p.garantia} meses<br>
        <em>${p.descripcion}</em>
      </div>
    </div>
  `
    )
    .join("");
}

// Evento submit del formulario
formProducto.addEventListener("submit", function (e) {
  e.preventDefault();

  // 1. Validar con FormData que no haya campos vacíos
  if (!validarFormularioConFormData(formProducto)) {
    mensajeForm.textContent = "Por favor completa todos los campos.";
    mensajeForm.className = "mensaje error";
    return;
  }

  // 2. Crear objeto a partir de FormData
  const formData = new FormData(formProducto);
  const producto = formDataToObject(formData);

  // 3. Guardar en localStorage
  guardarProducto(producto);

  // 4. Feedback y limpiar
  mensajeForm.textContent = "Producto guardado correctamente.";
  mensajeForm.className = "mensaje exito";
  formProducto.reset();

  // 5. Mostrar lista actualizada
  mostrarProductos();
});

// Mostrar productos al cargar la página
mostrarProductos();
