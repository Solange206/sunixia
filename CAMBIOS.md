## 2026-12-02 · E14 · Formulario de contacto funcional

- Archivos: src/components/contacto/FormularioContacto.astro, pack/brief.md, README.md, CAMBIOS.md y pack/plan.pdf.
- Qué cambió: integración de Formspree para el envío real de mensajes desde el formulario de contacto.
- Se reemplazó el sistema anterior basado en mailto.
- Se incorporó un indicador de procesamiento y prevención de envíos duplicados.
- Se añadió una confirmación visual personalizada con el nombre del usuario.
- Los campos se limpian después de un envío exitoso.
- Si ocurre un error, se conservan los datos.
- Se incorporó el botón Enviar otro mensaje.
- Se conservó el enlace alternativo de correo directo.
- Se utiliza la versión gratuita de Formspree, sin respuestas automáticas por correo.
- Motivo: mejorar la experiencia del usuario y garantizar el envío funcional de mensajes.
- Verificación: compilación exitosa de 7 páginas y 15 recursos en 1.36 segundos.

## 2026-12-02 · E13 · Actualización del plan versión 3

- Archivos: pack/plan.pdf, CAMBIOS.md.
- Qué cambió: se actualizó el plan de mejoras según las funcionalidades y decisiones implementadas durante la E1.
- Se incorporaron los estados de cumplimiento, el truco interactivo, los cuatro gadgets y la identidad sonora.
- Se conservó el plan original como anexo.
- Motivo: documentar la evolución del proyecto y mantener la coherencia entre la planificación y el sitio desarrollado.

## 2026-12-02 · E12 · Actualización del README

- Archivos: README.md.
- Qué cambió: se reemplazó la descripción de la plantilla original por la presentación completa de Sunixia.
- Se documentaron la identidad visual, las tecnologías, el mapa del sitio, el truco interactivo, los gadgets y las funcionalidades.
- Se incorporaron las instrucciones de instalación, ejecución y verificación.
- Se añadió la estructura del proyecto y el historial de mejoras.
- Motivo: facilitar la comprensión del proyecto y su ejecución desde GitHub.

## 2026-12-02 · E11 · Actualización del registro de cambios
- Archivos: CAMBIOS.md.
- Qué cambió: se documentaron las modificaciones realizadas durante la E1, respetando la numeración de los commits registrados en GitHub.
- Se conservaron las entradas anteriores como evidencia de la evolución del proyecto.
- Motivo: mantener un registro organizado de las decisiones, mejoras y funcionalidades implementadas.

## 2026-12-02 · E10 · Actualización del brief versión 3
- Archivos: pack/brief.md.
- Qué cambió: se actualizó el brief a su tercera versión, incorporando las nuevas decisiones de diseño, tipografías, animaciones, gadgets, canales de contacto, identidad sonora, proceso de compra y página de error 404.
- Se conservó la identidad original de Sunixia, incluyendo su paleta de colores, personalidad, misión, visión y valores.
- Motivo: mantener la documentación alineada con la versión actual del sitio.

## 2026-12-02 · Revisión responsive
- Archivos: páginas y componentes del sitio.
- Qué cambió: se revisó la adaptación visual del sitio en resoluciones de 360, 768 y 1280 px.
- Se comprobó la distribución del encabezado, menú, tarjetas, imágenes, contadores, preguntas frecuentes, formulario, galería y proceso de compra.
- Resultado: revisión completada según las pruebas realizadas por la estudiante.
- No se consideró necesario realizar modificaciones adicionales.
- Motivo: garantizar una experiencia de navegación adecuada en celulares, tablets y computadoras.

## 2026-12-02 · E9 · Página 404 independiente
- Archivos: src/pages/404.astro (nuevo).
- Qué cambió: se creó una página de error personalizada con el número 404 y un símbolo solar azul animado en lugar del cero.
- Se incorporó una explicación de las posibles causas del error.
- Se añadió el título “¡Ups! Perdimos el rumbo creativo!”.
- Se incorporó el mensaje “¿Buscabas Sunixia?”.
- Se eliminaron el encabezado, footer, carrito y control de sonido para convertirla en una pantalla independiente.
- Se dejó un único botón “Haz clic aquí”, que dirige al usuario a la página principal de Sunixia.
- La página no aparece en el menú y funciona como respaldo para direcciones inexistentes.
- Motivo: orientar al usuario cuando una página no está disponible, manteniendo la identidad visual de la marca y simplificando la navegación.

## 2026-12-02 · E8 · Identidad sonora y confirmación personalizada de compra
- Archivos: src/scripts/sonidos.ts (nuevo), src/components/Encabezado.astro, src/layouts/Layout.astro, src/scripts/carrito.ts, src/scripts/pago.ts, src/components/pago/FinalizarCompra.astro.

### Identidad sonora

- Qué cambió: se incorporaron efectos sonoros mediante Web Audio API, sin utilizar archivos externos de audio.
- Se añadió un icono en el encabezado para activar y desactivar el sonido.
- El sonido permanece desactivado inicialmente.
- La preferencia del usuario se conserva en el navegador.
- Se diferenciaron cuatro efectos sonoros:
  - Activación del sonido: dos notas ascendentes de 523 y 659 Hz.
  - Navegación entre páginas: una nota breve de 440 Hz.
  - Agregar productos o aumentar cantidades: dos notas de 660 y 880 Hz.
  - Confirmación de compra: cuatro notas ascendentes de 523, 659, 784 y 1047 Hz.
- Se estableció una ganancia máxima del 15%.
- El sonido es opcional y puede desactivarse desde el encabezado.

### Confirmación personalizada de compra

- Se rediseñó la pantalla de confirmación de compra.
- Se incorporó el nombre del usuario en el mensaje de agradecimiento.
- Mensaje principal: “¡Gracias por tu pedido, [nombre]!”.
- Mensaje secundario: “Tus souvenirs ya están renaciendo en nuestro taller creativo y muy pronto van a brillar contigo”.
- Se incorporó un icono de confirmación, un símbolo solar decorativo y el eslogan de Sunixia.
- Se añadieron los botones “Volver al inicio” y “Explorar souvenirs”.
- Al confirmar la compra, se vacía el carrito y se reproduce el sonido de confirmación si el audio está activado.
- Se mantiene el aviso de compra simulada, sin cobros ni envío de productos.
- Motivo: reforzar la identidad de marca mediante estímulos auditivos, proporcionar retroalimentación al usuario y personalizar la experiencia de compra.

## 2026-12-02 · E7 · Integración de canales de contacto funcionales en el footer
- Archivos: src/components/PiePagina.astro, src/scripts/contacto.ts, src/datos/sitio.ts.
- Qué cambió: se actualizaron los enlaces del pie de página.
- Se incorporó un enlace funcional de WhatsApp.
- Se actualizaron los enlaces de correo electrónico, Instagram, TikTok y Facebook.
- Se conservaron el fondo oscuro, el nombre de la marca, el eslogan y los derechos de autor.
- Motivo: facilitar el acceso a los canales de comunicación desde las páginas principales y eliminar enlaces provisionales.

## 2026-12-02 · E6 · Rediseño de Contacto e implementación del formulario funcional
- Archivos: src/components/contacto/Encabezado.astro, src/components/contacto/FormularioContacto.astro (nuevo), src/components/contacto/BotonesDeCorreoYRedes.astro, src/pages/contacto.astro, src/scripts/contacto.ts.
- Qué cambió: se rediseñó la página de Contacto mediante una distribución de dos columnas en computadora y una columna en celular.
- Se actualizó el texto del encabezado: “Toda gran marca comienza con una idea. Hagamos que la tuya brille”.
- Se incorporó un formulario con los siguientes campos:
  - Nombre completo.
  - Correo electrónico.
  - Servicio de interés.
  - Mensaje.
- Se añadió la validación de los campos obligatorios.
- El botón “Preparar mi mensaje” genera un correo electrónico con los datos introducidos mediante un enlace mailto.
- El mensaje debe enviarse desde la aplicación de correo del usuario; no se envía automáticamente desde el sitio.
- Se eliminó la tarjeta independiente de correo para evitar información redundante.
- Se incorporó una tarjeta de WhatsApp y tres tarjetas de redes sociales con sus respectivos iconos.
- Se añadió un símbolo solar decorativo acompañado del eslogan.
- Motivo: facilitar la comunicación con la agencia, mejorar la organización visual y ofrecer diferentes alternativas de contacto.

## 2026-12-02 · E5 · Integración funcional de WhatsApp, correo y redes sociales
- Archivos: src/scripts/contacto.ts (nuevo), src/datos/sitio.ts, src/components/ui/Boton.astro, src/components/ui/BandaLlamado.astro, src/components/contacto/BotonesDeCorreoYRedes.astro.
- Qué cambió: se reemplazaron los enlaces provisionales de redes sociales por enlaces funcionales de Instagram, TikTok y Facebook.
- Los botones “Cotiza tu idea” de Inicio, Nosotros y Servicios ahora dirigen directamente a WhatsApp.
- Se incorporó el mensaje predefinido: “Hola Sunixia, quiero cotizar una idea para mi marca”.
- Se configuró un correo de destino funcional para las pruebas de contacto.
- Se actualizaron las propiedades del componente Boton para admitir target y rel en enlaces externos.
- Los perfiles reales se utilizan con fines demostrativos, debido a que Sunixia es una marca ficticia.
- Motivo: eliminar enlaces sin destino y garantizar que los botones de contacto cumplan una función real.

## 2026-12-02 · E4 · Gadget de galería arrastrable en Souvenirs
- Archivos: src/components/souvenirs/Catalogo.astro.
- Qué cambió: se reemplazó la cuadrícula estática del catálogo por una galería horizontal interactiva.
- Se incorporó el desplazamiento mediante arrastre con el mouse, interacción táctil, flechas de navegación y teclado.
- Se añadió un indicador de progreso para orientar al usuario durante la exploración.
- Se conservaron las imágenes, colores, nombres y precios de los cuatro souvenirs:
  - Gorra: $15.
  - Termo: $20.
  - Camiseta: $18.
  - Portacelular: $8.
- Se mantuvieron los botones de compra y su integración con el carrito.
- Motivo: mejorar la exploración del catálogo y generar una experiencia más dinámica, especialmente en dispositivos móviles.

## 2026-12-02 · E2 · Gadget de contadores animados en Nosotros
- Archivos: src/components/nosotros/Contadores.astro (nuevo), src/pages/nosotros.astro.
- Qué cambió: se incorporó una sección de contadores animados después de los valores de la marca.
- Se utilizaron tres cifras:
  - 4 áreas creativas.
  - 3 valores esenciales.
  - 100% actitud creativa.
- El último porcentaje representa una expresión de la personalidad de la marca y no una estadística comercial.
- La animación se activa cuando la sección aparece en pantalla.
- Se utilizó el fondo azul de Sunixia con cifras en color durazno.
- Se contemplaron las preferencias de movimiento reducido.
- Motivo: comunicar las características de la agencia de una manera visual, breve e interactiva.

## 2026-12-02 · E3 · Gadget de preguntas frecuentes en Servicios
- Archivos: src/components/servicios/PreguntasFrecuentes.astro (nuevo), src/pages/servicios.astro.
- Qué cambió: se incorporó una sección de preguntas frecuentes después de las cuatro áreas de servicios.
- Se añadieron seis preguntas relacionadas con:
  - Servicios disponibles.
  - Atención a pequeños emprendimientos.
  - Contratación de servicios individuales.
  - Precios de los proyectos.
  - Tiempos de desarrollo.
  - Inicio de un proyecto.
- Las respuestas se muestran mediante un acordeón interactivo con indicadores de apertura y cierre.
- Solo se mantiene una pregunta abierta a la vez.
- Se utilizaron elementos HTML nativos details y summary.
- Motivo: resolver dudas habituales antes de que el usuario contacte con la agencia, evitando saturar la página con información.

## 2026-12-02 · E2 · Gadget de escritura animada en Inicio
- Archivos: src/components/inicio/Portada.astro.
- Qué cambió: se incorporó una animación de escritura en el título principal de Inicio.
- La frase “Ideas que brillan,” permanece fija, mientras la segunda parte cambia entre:
  - marcas que renacen
  - historias que conectan
  - experiencias que inspiran
  - identidades que perduran
- Se añadió un cursor animado.
- Se utilizó el color naranja de la marca para destacar las frases dinámicas.
- Se ajustó el tamaño del texto para evitar cortes innecesarios en las palabras.
- Se reservó espacio para las frases y se contemplaron las preferencias de movimiento reducido.
- Motivo: transmitir visualmente la evolución constante de Sunixia y generar una primera impresión más dinámica.

## 2026-12-02 · E1 · Implementación del truco interactivo en Souvenirs
- Archivos: src/components/souvenirs/Encabezado.astro.
- Qué cambió: se rediseñó el encabezado de Souvenirs mediante una animación vinculada al desplazamiento de la página.
- Se incorporó un título SOUVENIRS de gran tamaño en naranja sobre un fondo durazno.
- Durante el desplazamiento, el título disminuye de tamaño y desaparece progresivamente.
- Simultáneamente, la imagen de los productos asciende y aumenta de tamaño.
- Se utilizó un posicionamiento sticky para mantener la escena durante la animación.
- Al finalizar el efecto, continúa la navegación normal de la página.
- Se adaptaron las dimensiones y la intensidad del efecto a dispositivos móviles.
- Se contemplaron las preferencias de movimiento reducido.
- Motivo: crear una experiencia visual diferenciadora, adaptando el truco a la identidad gráfica de Sunixia.

## 2026-12-02 · E1 · Actualización de tipografías Fraunces y DM Sans
- Archivos: src/styles/global.css, pack/brief.md, pack/fuentes/Fraunces-Bold.ttf (nuevo), pack/fuentes/DMSans-Regular.ttf (nuevo), pack/fuentes/DMSans-Bold.ttf (nuevo).
- Qué cambió: se reemplazaron las tipografías originales Barlow Condensed y Lora por Fraunces y DM Sans.
- Fraunces Bold se utiliza en títulos y elementos destacados.
- DM Sans Regular y Bold se utilizan en los textos.
- Las fuentes se almacenan localmente y se incorporaron mediante @font-face.
- Se conservaron la paleta de colores, las formas y la identidad visual original.
- Motivo: aportar una personalidad más creativa y auténtica, mejorar la jerarquía visual y mantener una lectura clara.