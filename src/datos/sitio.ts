/*
  Datos generales del sitio, en un solo lugar.
  Salen del brief (pack/brief.md).
  Encabezado, pie de página y head leen de aquí.
*/

export const sitio = {
  nombre: "Sunixia",
  descripcion:
    "Agencia creativa: ayudamos a emprender con marca propia, creamos campañas, contenido y fotografía, y diseñamos souvenirs.",
  correo: "hola@sunixia.com",
  pie: "Ideas que brillan, marcas que renacen.",
  animacion: "marcada" as "ninguna" | "sutil" | "marcada",
};

/*
  Configuración del encabezado y menú.
*/

export const encabezado = {
  menu: "desplegable" as "barra" | "desplegable" | "desplegable-siempre",
  fijo: true,
};

/* Menú principal */

export const menu: { texto: string; href: string }[] = [
  { texto: "Inicio", href: "/" },
  { texto: "Nosotros", href: "/nosotros" },
  { texto: "Servicios", href: "/servicios" },
  { texto: "Souvenirs", href: "/souvenirs" },
  { texto: "Contacto", href: "/contacto" },
];

/*
  E1: enlaces funcionales de redes sociales.

  Sunixia es una marca ficticia de carácter académico.
  Se utilizan perfiles personales como destinos
  demostrativos, conservando la identidad de la marca.
*/

export const redes: { nombre: string; href: string }[] = [
  {
    nombre: "Instagram",
    href: "https://www.instagram.com/sol_melu_cm/",
  },
  {
    nombre: "TikTok",
    href: "https://www.tiktok.com/@sol_cm3",
  },
  {
    nombre: "Facebook",
    href: "https://www.facebook.com/solange.collaguazomorales",
  },
];
