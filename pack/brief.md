# Brief de la marca

> Versión 3 — Actualización E1.
> Este documento reúne las decisiones de diseño, contenido
> y funcionalidades de la versión actual de Sunixia.
> Se conserva la identidad original de la marca y se incorporan
> las mejoras realizadas durante el desarrollo.

## 1. Marca

| Campo | Decisión |
| --- | --- |
| Nombre | Sunixia |
| Tipo | Ficticia |
| Qué hace | Agencia creativa especializada en creación de marca, campañas de marketing, contenido para redes sociales, fotografía y diseño de souvenirs. |
| Público objetivo | Emprendedores, marcas, organizadores de concursos y eventos, y personas interesadas en souvenirs con diseño propio. |
| Personalidad | Luminosa, auténtica y en constante evolución. |
| Eslogan | Ideas que brillan, marcas que renacen. |
| Descripción para Google | Agencia creativa: ayudamos a emprender con marca propia, creamos campañas, contenido y fotografía, y diseñamos souvenirs. |

## 2. Referencias visuales

| Referencia | Sitio | Aplicación |
| --- | --- | --- |
| 1a | https://proudandpunch.com.au/ | Tarjetas de productos con fondos de colores intensos. |
| 1b | https://proudandpunch.com.au/ | Movimiento de imágenes y productos. |
| 2a | https://duck.design/ | Animación de botones, aro al pasar el cursor y desplazamiento de flechas. |
| 2b | https://duck.design/ | Animación de tarjetas e iconos de los valores de la marca. |

Se incorporan adicionalmente interacciones de escritura
animada, contadores, preguntas frecuentes y galería
arrastrable, adaptadas a la identidad de Sunixia.

## 3. Paleta de color

Se conserva la paleta original de la marca.

| Token | Hex | Uso |
| --- | --- | --- |
| fondo | #FFFFFF | Fondo principal |
| superficie | #FFE6D2 | Tarjetas y bloques destacados |
| texto | #0A0A0A | Texto principal |
| texto-suave | #4A4F5C | Texto secundario |
| borde | #F06A17 | Bordes, iconos y elementos destacados |
| marca | #0066FF | Botones y resaltados |
| marca-contraste | #FFFFFF | Texto sobre fondo azul |

Se mantienen los criterios de contraste establecidos
en la verificación del proyecto.

## 4. Tipografías

| Uso | Fuente | Archivo | Grosor |
| --- | --- | --- | --- |
| Títulos | Fraunces | pack/fuentes/Fraunces-Bold.ttf | 700 |
| Texto | DM Sans | pack/fuentes/DMSans-Regular.ttf | 400 |
| Texto destacado | DM Sans | pack/fuentes/DMSans-Bold.ttf | 700 |

Las nuevas tipografías buscan transmitir una personalidad
creativa y auténtica, manteniendo una lectura clara.

Las fuentes se almacenan localmente en el proyecto.

## 5. Forma

| Elemento | Decisión |
| --- | --- |
| Esquinas | 16px |
| Grosor de borde | 2px |
| Sombra | 0 4px 12px rgb(0 0 0 / 0.12) |
| Ancho máximo | max-w-5xl |

Se conservan las tarjetas redondeadas, los bordes naranjas
y las sombras suaves de la propuesta original.

## 6. Animación e interactividad

Intensidad de animación: marcada.

### Truco principal

Ubicación: página Souvenirs.

El título SOUVENIRS aparece en gran tamaño sobre un fondo
color durazno, acompañado de una imagen de los productos.

Al desplazarse por la página:

- El título disminuye progresivamente de tamaño.
- El título desaparece de manera gradual.
- La imagen asciende y aumenta de tamaño.
- Al finalizar la animación, continúa la navegación normal.

El efecto se adapta a diferentes tamaños de pantalla.

### Gadget 1: Escritura animada

Ubicación: Inicio.

La frase "Ideas que brillan," permanece fija, mientras
la segunda parte cambia mediante una animación de escritura.

Frases utilizadas:

- marcas que renacen
- historias que conectan
- experiencias que inspiran
- identidades que perduran

### Gadget 2: Preguntas frecuentes

Ubicación: Servicios.

Acordeón interactivo con seis preguntas relacionadas con:

- Servicios disponibles.
- Atención a pequeños emprendimientos.
- Contratación de servicios individuales.
- Precios de los proyectos.
- Tiempo de desarrollo.
- Inicio de un proyecto.

Solo se mantiene una pregunta abierta a la vez.

### Gadget 3: Contadores animados

Ubicación: Nosotros.

Los contadores se activan cuando aparecen en pantalla.

- 4 áreas creativas.
- 3 valores esenciales.
- 100% actitud creativa.

El último porcentaje representa una expresión de la
personalidad de la marca, no una estadística comercial.

### Gadget 4: Galería arrastrable

Ubicación: catálogo de Souvenirs.

Permite explorar los productos mediante:

- Arrastre con el mouse.
- Desplazamiento táctil.
- Flechas de navegación.
- Navegación mediante teclado.
- Indicador de progreso.

Se conservan los botones de compra y la funcionalidad
del carrito.

Las animaciones contemplan las preferencias de
movimiento reducido del usuario.

## 7. Logo y encabezado

| Elemento | Decisión |
| --- | --- |
| Logo | pack/logos/logo-sunixia.svg |
| Logo blanco | pack/logos/logo-sunixia-blanco.svg |
| Texto alternativo | Sunixia |
| Tipo de menú | Desplegable en pantallas pequeñas y barra en computadora |
| Encabezado fijo | Sí |
| Carrito | Botón con contador de productos |
| Sonido | Icono para activar o desactivar los efectos sonoros |

El encabezado aparece en las páginas principales,
excepto en la página de error 404.

## 8. Mapa del sitio

| Página | Ruta | Archivo | Menú |
| --- | --- | --- | --- |
| Inicio | / | src/pages/index.astro | Sí |
| Nosotros | /nosotros | src/pages/nosotros.astro | Sí |
| Servicios | /servicios | src/pages/servicios.astro | Sí |
| Souvenirs | /souvenirs | src/pages/souvenirs.astro | Sí |
| Contacto | /contacto | src/pages/contacto.astro | Sí |
| Pago | /pago | src/pages/pago.astro | No |
| Error 404 | /404 | src/pages/404.astro | No |

La página 404 funciona como respaldo para direcciones
inexistentes. No se incorpora al menú de navegación.

## 9. Contenido por página

### Página: Inicio

#### Portada

- Etiqueta: Agencia creativa.
- Título fijo: Ideas que brillan,
- Segunda parte: escritura animada.
- Texto: Un equipo de especialistas que crea tu marca,
  tus campañas, tu contenido y tus souvenirs.
- Imagen: pack/imagenes/equipo-sunixia.jpg
- Etiqueta de imagen: Equipo creativo de Sunixia.
- Botón: Ver servicios.
- Destino: /servicios

En computadora se utilizan dos columnas.
En celular, el contenido se presenta verticalmente.

#### Lo que hacemos

Cuatro tarjetas correspondientes a las áreas creativas:

- Creación de marca: Te ayudamos a crear tu marca propia:
  nombre, identidad y todo lo que la hace única.
- Campañas: Campañas de marketing con una idea clara,
  pensadas para que tu marca se note.
- Contenido en redes: Publicaciones y contenido para
  redes con la voz y la luz de tu marca.
- Fotografía: Fotografía de producto, de marca y de
  eventos para contar tu historia.

#### Souvenirs

- Título: Souvenirs con identidad.
- Texto: Premios para concursos creados por nosotros,
  y piezas que también puedes comprar.
- Imagen: pack/imagenes/souvenirs-inicio.jpg
- Botón: Ver souvenirs.
- Destino: /souvenirs

#### Llamado a contactar

- Título: ¿Listo para que tu idea renazca?
- Texto: Cuéntanos tu proyecto y armamos la propuesta.
- Botón: Cotiza tu idea.
- Destino: WhatsApp con mensaje predefinido.

### Página: Nosotros

#### Historia

- Etiqueta: Nosotros.
- Título: Sunixia es evolución.
- Texto: Es cada proyecto que dejamos atrás para dar
  vida a uno mejor, y cada renacer que nos mueve a crear.
- Imagen: pack/imagenes/nosotros-equipo.jpg
- Etiqueta: Foto: el equipo de Sunixia.

#### Misión

Impulsar la creatividad a través de la reinvención
constante, usando el diseño y la expresión visual
para transformar experiencias en proyectos con
identidad y propósito.

#### Visión

Ser una agencia reconocida por su autenticidad y
su evolución constante, que inspire a otros a
descubrir su propia voz creativa.

#### Valores

- Renacimiento: Reinventarnos siempre: cada idea
  y cada proceso nos permite empezar de nuevo
  con más fuerza y claridad.

- Luz interior: La energía creativa que ilumina
  cada proyecto, guía las decisiones y mantiene
  vivo el propósito.

- Evolución: Una creatividad que nunca se queda
  quieta: experimenta, cambia y crece.

Se conservan los iconos originales y sus animaciones.

#### Contadores

Bloque azul con cifras animadas en color durazno.

- 4 áreas creativas.
- 3 valores esenciales.
- 100% actitud creativa.

#### Llamado a contactar

- Título: Creemos algo juntos.
- Texto: Cuéntanos tu proyecto.
- Botón: Cotiza tu idea.
- Destino: WhatsApp.

### Página: Servicios

#### Encabezado

- Etiqueta: Servicios.
- Título: Un equipo, todas las áreas.
- Texto: Cada área trabaja con la misma idea:
  que tu marca tenga luz propia.

#### Creación de marca

Te ayudamos a crear tu marca propia: nombre,
identidad y todo lo que la hace única.

Imagen: pack/imagenes/servicio-marca.jpg

#### Campañas

Campañas de marketing con una idea clara,
pensadas para que tu marca se note.

Imagen: pack/imagenes/servicio-campanas.jpg

#### Contenido en redes

Publicaciones y contenido para redes con la
voz y la luz de tu marca.

Imagen: pack/imagenes/servicio-redes.jpg

#### Fotografía

Fotografía de producto, de marca y de eventos
para contar tu historia.

Imagen: pack/imagenes/servicio-fotografia.jpg

#### Preguntas frecuentes

Sección interactiva de preguntas y respuestas
desplegables, ubicada después de los servicios.

#### Llamado a contactar

- Título: Hablemos de tu proyecto.
- Botón: Cotiza tu idea.
- Destino: WhatsApp.

### Página: Souvenirs

#### Encabezado interactivo

- Título: SOUVENIRS.
- Imagen: pack/imagenes/souvenirs-inicio.jpg
- Fondo: #FFE6D2
- Título: #F06A17

Se implementa el truco principal mediante una
animación vinculada al desplazamiento de la página.

#### Para concursos

Premios diseñados por Sunixia para tu concurso
o evento.

#### A la venta

Souvenirs disponibles para comprar, con diseño propio.

#### Catálogo

| Producto | Precio | Imagen |
| --- | --- | --- |
| Gorra | $15 | pack/imagenes/souvenir-gorra.jpg |
| Termo | $20 | pack/imagenes/souvenir-termo.jpg |
| Camiseta | $18 | pack/imagenes/souvenir-camiseta.jpg |
| Portacelular | $8 | pack/imagenes/souvenir-portacelular.jpg |

Cada producto dispone de:

- Imagen.
- Nombre.
- Precio.
- Botón Comprar.

El catálogo se presenta mediante una galería
horizontal arrastrable.

El botón Comprar agrega el producto al carrito
y permite continuar con el proceso de compra.

### Página: Contacto

#### Encabezado

- Etiqueta: Contacto.
- Título: Cuéntanos tu idea.
- Texto: Toda gran marca comienza con una idea.
  Hagamos que la tuya brille.

#### Formulario

- Título: Hablemos de tu proyecto.
- Texto: Cuéntanos un poco sobre lo que tienes en mente.

Campos:

| Campo | Obligatorio |
| --- | --- |
| Nombre completo | Sí |
| Correo electrónico | Sí |
| Servicio de interés | No |
| Cuéntanos tu idea | Sí |

Opciones de servicio:

- Creación de marca.
- Campañas.
- Contenido en redes.
- Fotografía.
- Souvenirs.

Botón: Enviar mensaje.

El formulario realiza el envío real de mensajes
mediante Formspree, sin abrir aplicaciones externas
de correo electrónico.

Funcionalidades:

- Validación de campos obligatorios.
- Indicador de procesamiento durante el envío.
- Prevención de envíos duplicados.
- Confirmación visual personalizada.
- Limpieza automática de campos tras un envío exitoso.
- Conservación de los datos si ocurre un error.
- Botón para enviar otro mensaje.

Mensaje de confirmación:

MENSAJE ENVIADO

¡Tu mensaje se envió correctamente!

¡Gracias, [nombre]! Las grandes ideas comienzan
con un hola. Gracias por compartir la tuya
con nosotros.

Pronto nos pondremos en contacto contigo.

Se incorpora un icono de confirmación, un símbolo
solar decorativo y el eslogan de Sunixia.

Se conserva el enlace de correo electrónico como
alternativa de contacto directo.

No se incluyen respuestas automáticas por correo.

#### WhatsApp

- Título: ¿Conversamos?
- Texto: Las grandes ideas también empiezan con un hola.
- Botón: Iniciar conversación.

El botón dirige a una conversación de WhatsApp
con un mensaje predefinido.

#### Redes sociales

- Título: Nuestro universo digital.
- Texto: Descubre lo que creamos, imaginamos
  y hacemos brillar.

Se incluyen tres tarjetas con enlaces funcionales:

- Instagram.
- TikTok.
- Facebook.

Se incorpora un símbolo solar decorativo y el
eslogan de Sunixia.

En computadora, el formulario se ubica a la
izquierda y los canales de contacto a la derecha.

En celular, los elementos se presentan verticalmente.

### Página: Pago

#### Carrito de compras

El carrito permite:

- Agregar productos.
- Aumentar y disminuir cantidades.
- Eliminar productos.
- Consultar subtotales y total.
- Conservar los productos al recargar la página.
- Continuar al proceso de compra.

#### Finalizar compra

- Etiqueta: Pago.
- Título: Finalizar compra.

Se presenta el resumen del pedido y un formulario
con los siguientes campos obligatorios:

- Nombre completo.
- Correo electrónico.
- Dirección de entrega.

La compra es simulada. No se realizan cobros
ni se envían productos.

#### Confirmación personalizada

Después de confirmar la compra se muestra:

PEDIDO CONFIRMADO

¡Gracias por tu pedido, [nombre]!

Tus souvenirs ya están renaciendo en nuestro
taller creativo y muy pronto van a brillar contigo.

Se incorpora un icono de confirmación, un símbolo
solar decorativo y el eslogan de la marca.

Botones:

- Volver al inicio: /
- Explorar souvenirs: /souvenirs

Al confirmar:

- Se muestra el nombre del usuario.
- Se vacía el carrito.
- Se reproduce el sonido de confirmación,
  si el usuario tiene activado el audio.

Aviso:

Compra simulada. No se ha realizado ningún
cobro ni se enviará ningún producto.

#### Carrito vacío

Mensaje: No hay productos en tu carrito.

Botón: Ver souvenirs.

Destino: /souvenirs

### Página: Error 404

Página independiente para direcciones inexistentes.

No contiene encabezado, menú, footer, carrito
ni control de sonido.

Elementos:

- Número 404 en naranja.
- Símbolo solar azul animado en lugar del cero.
- Etiqueta: Error 404 · Página no encontrada.
- Título: ¡Ups! Perdimos el rumbo creativo.

Texto:

La página que buscas no está disponible.
Es posible que la dirección sea incorrecta,
que el enlace haya cambiado o que la página
ya no exista.

Llamado:

¿Buscabas Sunixia?

Estás a un clic de volver a nuestro universo creativo.

Botón único: Haz clic aquí.

Destino: /

Eslogan: Ideas que brillan, marcas que renacen.

El contenido se presenta centrado sobre un fondo
color durazno y se adapta a diferentes pantallas.

## 10. Contacto y pie de página

| Canal | Información |
| --- | --- |
| Correo visible | hola@sunixia.com |
| Correo de destino para pruebas | solangecollaguazo76@gmail.com |
| WhatsApp | https://wa.me/593964212407 |
| Instagram | https://www.instagram.com/sol_melu_cm/ |
| TikTok | https://www.tiktok.com/@sol_cm3 |
| Facebook | https://www.facebook.com/solange.collaguazomorales |

Mensaje de WhatsApp:

Hola Sunixia, quiero cotizar una idea para mi marca.

Asunto del correo:

Quiero cotizar mi idea

Los botones Cotiza tu idea de Inicio, Nosotros
y Servicios dirigen directamente a WhatsApp.

Los enlaces de redes sociales corresponden a
cuentas reales utilizadas para demostrar la
funcionalidad de la marca ficticia.

### Footer

Incluye:

- Nombre de la marca.
- Eslogan.
- Correo electrónico.
- WhatsApp.
- Instagram.
- TikTok.
- Facebook.
- Derechos: © Sunixia.

El footer conserva el fondo oscuro y los
elementos gráficos de la identidad original.

No aparece en la página 404.

## 11. Identidad sonora

Se incorpora una identidad sonora mediante
Web Audio API, sin necesidad de archivos de audio.

El sonido se encuentra desactivado inicialmente.

El usuario puede activarlo o desactivarlo mediante
el icono ubicado en el encabezado.

La preferencia se conserva en el navegador.

| Acción | Frecuencias | Duración por nota |
| --- | --- | --- |
| Activación del sonido | 523 y 659 Hz | 0.12 s |
| Navegación entre páginas | 440 Hz | 0.10 s |
| Agregar producto o aumentar cantidad | 660 y 880 Hz | 0.15 s |
| Confirmación de compra | 523, 659, 784 y 1047 Hz | 0.12 s |

Volumen máximo de ganancia: 15%.

Los sonidos son breves y diferenciados según
la acción realizada.

No se reproduce sonido cuando el usuario
mantiene desactivada esta opción.

## 12. Identidad digital y metadatos

Se conservan los recursos de identidad digital
implementados previamente:

- Favicon personalizado.
- Iconos de aplicación.
- Manifest.
- Imagen Open Graph.
- Títulos y descripciones de las páginas.

La imagen Open Graph utiliza el archivo og.jpg
con las dimensiones de 1200 × 630 px.

## 13. Diseño responsive

El sitio se adapta a celulares, tablets y computadoras.

Resoluciones revisadas:

- 360 px.
- 768 px.
- 1280 px.

Se consideran los siguientes elementos:

- Encabezado y menú desplegable.
- Escritura animada.
- Imágenes y tarjetas.
- Contadores.
- Preguntas frecuentes.
- Truco interactivo.
- Galería de souvenirs.
- Formulario de contacto.
- Carrito y proceso de compra.
- Página de error 404.

Se conserva la identidad visual en las diferentes
resoluciones.

## 14. Funcionalidades finales

- Navegación entre páginas.
- Menú desplegable.
- Botones con destinos funcionales.
- Escritura animada.
- Preguntas frecuentes interactivas.
- Contadores animados.
- Truco vinculado al desplazamiento.
- Galería arrastrable.
- Contacto directo por WhatsApp.
- Enlaces funcionales de redes sociales.
- Formulario de contacto funcional mediante Formspree.
- Confirmación personalizada de envío y limpieza automática de campos.
- Enlace alternativo de contacto por correo electrónico.
- Carrito con persistencia local.
- Compra simulada.
- Confirmación personalizada.
- Identidad sonora opcional.
- Página de error 404 independiente.

## 15. Verificación y entrega

La versión final debe comprobarse mediante:

npm run verificar

Se mantiene el historial de cambios en GitHub
como evidencia del proceso de desarrollo.

Los ajustes realizados durante la E1 se
documentan en CAMBIOS.md.

El README contiene la descripción del proyecto,
las instrucciones de instalación y ejecución,
y las funcionalidades principales.

La entrega final excluye las carpetas generadas
automáticamente y las dependencias instaladas:

- node_modules
- dist
- .astro

Sunixia es un proyecto académico de una marca
ficticia. Las compras son simuladas y los canales
reales de contacto se utilizan con fines demostrativos.