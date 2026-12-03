/*
  Configuración de contacto de Sunixia.
  Marca ficticia con canales de contacto reales.
*/

// WhatsApp

export const NUMERO_WHATSAPP = "593964212407";

export const MENSAJE_WHATSAPP = "Hola Sunixia, quiero cotizar una idea para mi marca.";

export const ENLACE_WHATSAPP = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(MENSAJE_WHATSAPP)}`;

// Correo electrónico

// Dirección visible en la página.
export const CORREO_SUNIXIA = "hola@sunixia.com";

// Dirección real que recibe los mensajes.
export const CORREO_DESTINO = "solangecollaguazo76@gmail.com";

// Asunto predeterminado.
export const ASUNTO_CORREO = "Quiero cotizar mi idea";

// Enlace funcional de correo.
export const ENLACE_CORREO = `mailto:${CORREO_DESTINO}?subject=${encodeURIComponent(ASUNTO_CORREO)}`;
