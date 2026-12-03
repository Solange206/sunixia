/*
  Configuración centralizada de contacto de Sunixia.
  Permite reutilizar los enlaces en diferentes componentes.
*/

export const NUMERO_WHATSAPP = "593964212407";

export const MENSAJE_WHATSAPP = "Hola Sunixia, quiero cotizar una idea para mi marca.";

export const ENLACE_WHATSAPP = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(MENSAJE_WHATSAPP)}`;

export const CORREO_SUNIXIA = "hola@sunixia.com";

export const ENLACE_CORREO = `mailto:${CORREO_SUNIXIA}?subject=${encodeURIComponent("Quiero cotizar mi idea")}`;
