/*
  Página de pago simulada de Sunixia.
  Incluye confirmación personalizada, validación,
  vaciado del carrito y melodía de celebración.
*/

import { formatearPrecio, guardarCarrito, leerCarrito, totalCarrito } from "./carritoDatos";

import { sonidoCompra } from "./sonidos";

export function iniciarPago(): void {
  const contenido = document.querySelector<HTMLElement>("[data-pago-contenido]");
  const vacio = document.querySelector<HTMLElement>("[data-pago-vacio]");
  const exito = document.querySelector<HTMLElement>("[data-pago-exito]");
  const lista = document.querySelector<HTMLElement>("[data-pago-lista]");
  const total = document.querySelector<HTMLElement>("[data-pago-total]");
  const formulario = document.querySelector<HTMLFormElement>("[data-pago-formulario]");
  const mensaje = document.querySelector<HTMLElement>("[data-pago-mensaje]");
  const titulo = document.querySelector<HTMLElement>("[data-pago-exito-titulo]");

  if (!contenido || !vacio || !exito || !lista || !total || !formulario || !mensaje || !titulo) {
    return;
  }

  function dibujar(): void {
    const carrito = leerCarrito();
    const hayProductos = carrito.length > 0;

    contenido!.hidden = !hayProductos;
    vacio!.hidden = hayProductos;

    lista!.replaceChildren();

    carrito.forEach((producto) => {
      const fila = document.createElement("li");

      fila.className = "flex items-center justify-between gap-4 border-b border-borde py-3";

      const nombre = document.createElement("span");
      nombre.textContent = `${producto.nombre} × ${producto.cantidad}`;

      const subtotal = document.createElement("span");
      subtotal.className = "font-bold";

      subtotal.textContent = formatearPrecio(producto.precio * producto.cantidad);

      fila.append(nombre, subtotal);
      lista!.append(fila);
    });

    total!.textContent = formatearPrecio(totalCarrito(carrito));
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!exito.hidden || leerCarrito().length === 0) return;

    if (!formulario.reportValidity()) return;

    const datos = new FormData(formulario);

    const nombre = String(datos.get("nombre") ?? "").trim();
    const direccion = String(datos.get("direccion") ?? "").trim();

    if (!nombre || !direccion) {
      const campo = formulario.querySelector<HTMLInputElement>(
        !nombre ? '[name="nombre"]' : '[name="direccion"]',
      );

      campo?.setCustomValidity("Por favor, completa este campo.");
      campo?.reportValidity();

      campo?.addEventListener(
        "input",
        () => {
          campo.setCustomValidity("");
        },
        { once: true },
      );

      return;
    }

    const primerNombre = nombre.split(/\s+/)[0];

    // Confirmación personalizada.

    titulo.textContent = `¡Gracias por tu pedido, ${primerNombre}!`;

    mensaje.textContent =
      "Tus souvenirs ya están renaciendo en nuestro taller creativo y muy pronto van a brillar contigo.";

    // Mostrar únicamente la confirmación.

    contenido.hidden = true;
    vacio.hidden = true;
    exito.hidden = false;

    // Vaciar el carrito.

    guardarCarrito([]);

    // Limpiar los datos del formulario.

    formulario.reset();

    // Melodía de celebración.

    void sonidoCompra();

    titulo.focus();
  });

  window.addEventListener("carrito:cambio", () => {
    if (exito.hidden) dibujar();
  });

  dibujar();
}
