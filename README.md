# SEPRINCA C.A. — Nuevo sitio web (seprinca.net)

Sitio de una sola página, en HTML, CSS y JavaScript **sin dependencias** (sin frameworks, sin compilación). Listo para GitHub Pages o cualquier hosting estático.

## Contenido

```
index.html                      Página completa (textos, SEO y datos estructurados)
css/styles.css                  Estilos (paleta y tipografía del Brand Identity Kit V4)
js/main.js                      Interacciones: pestañas de sectores, botones "ver más",
                                tarjetas de valores, formulario y antispam
img/logo-seprinca-blanco.png    Logo blanco (encabezado y pie de página)
img/logo-seprinca-color.png     Escudo a color (sección de inicio)
robots.txt                      Permite que Google rastree el sitio
sitemap.xml                     Mapa del sitio para Google Search Console
```

## Cómo publicar (GitHub Pages)

1. Haga una copia de respaldo del sitio actual (rama o etiqueta, p. ej. `sitio-anterior`).
2. Reemplace los archivos de la raíz del repositorio por los de esta carpeta.
   **No borre el archivo `CNAME`** si existe, porque conecta el repositorio con el dominio `www.seprinca.net`.
3. Haga commit y push a la rama publicada. GitHub Pages actualiza el sitio en uno o dos minutos.
4. Revise la lista de "Pruebas antes de dar por terminado", más abajo.

## Formulario de cotización

El formulario está en `index.html` (`<form id="form-cotizacion" … data-endpoint="">`). Hay tres formas de recibir las solicitudes:

**A. Sin configurar nada (funciona ya).** Con `data-endpoint` vacío, al enviar se abre WhatsApp con la solicitud ya escrita: nombre, teléfono, ciudad, correo, empresa y detalle. La persona solo pulsa "enviar".

**B. Recibirlas por correo con Formspree (recomendado en GitHub Pages).**
1. Cree una cuenta en formspree.io y un formulario nuevo.
2. Indique el correo de SEPRINCA donde deben llegar las solicitudes.
3. Copie la URL que le dan (`https://formspree.io/f/XXXXXXX`) y péguela en `data-endpoint`.

También sirve cualquier servicio equivalente (Getform, Basin, etc.).

**C. Servidor propio.** El formulario envía un `POST` (multipart/form-data) con estos campos:
`nombre`, `telefono`, `ciudad`, `correo`, `empresa`, `mensaje`, `website` (campo trampa) y `origen`.
La respuesta debe ser un código 2xx; con cualquier otro, se muestra un aviso de error con enlace a WhatsApp.

### Antispam

- **Campo trampa `website`:** está oculto para las personas. Si llega con texto, es un robot.
- **Tiempo mínimo:** un envío en menos de 3 segundos se descarta.
- **Teléfono:** solo acepta dígitos, espacios, `+`, `-` y paréntesis, entre 7 y 20 caracteres.
- **Lo que ve el robot:** si se detecta spam, se muestra el mismo mensaje de gracias, pero no se envía nada.
- **Repetir en el servidor:** con la opción C, descarte también en el servidor las solicitudes con `website` no vacío. Las comprobaciones del navegador se pueden saltar.
- **Si aun así llega spam:** agregue Cloudflare Turnstile, que es gratuito y casi siempre invisible para el visitante.

## WhatsApp

Todos los enlaces de WhatsApp abren el chat con este mensaje ya escrito:

> ¡Hola SEPRINCA! 👋 Vengo de su página web y me gustaría recibir una cotización de seguridad.
> • Tipo de lugar (condominio, empresa, comercio o evento):
> • Ciudad:

La frase "Vengo de su página web" permite saber de dónde llegó cada cliente. Para Instagram (biografía, historias destacadas y publicaciones) se usa otro enlace que dice "Los vi en Instagram":

```
https://wa.me/584242318767?text=%C2%A1Hola%20SEPRINCA%21%20%F0%9F%91%8B%20Los%20vi%20en%20Instagram%20y%20me%20gustar%C3%ADa%20recibir%20una%20cotizaci%C3%B3n%20de%20seguridad.%0A%0A%E2%80%A2%20Tipo%20de%20lugar%20%28condominio%2C%20empresa%2C%20comercio%20o%20evento%29%3A%20%0A%E2%80%A2%20Ciudad%3A%20
```

El icono de WhatsApp está dibujado a mano en SVG. Si se prefiere el oficial, WhatsApp lo ofrece gratis en sus recursos de marca.

## SEO y búsqueda con IA (AEO)

- **Títulos:** título y descripción optimizados. El `<h1>` es "Vigilancia Privada y Seguridad Integral en Venezuela"; el lema "Protegemos lo que importa." se ve más grande, pero no es el `<h1>`.
- **Datos estructurados (JSON-LD) en el `<head>`:**
  - `LocalBusiness`: nombre, RIF, dirección, teléfono, fundación, zona de servicio y servicios.
  - `FAQPage`: las 8 preguntas frecuentes.
- **Las preguntas deben coincidir.** Si cambia una pregunta o respuesta en la sección `#preguntas`, cámbiela igual en el bloque `FAQPage` del `<head>`.
- **Contenido oculto pero legible:** los paneles de sectores, el "Conocer más" y la estructura organizativa están siempre en el HTML. Solo se ocultan visualmente, así que Google los lee.
- **Vista previa al compartir:** etiquetas Open Graph para WhatsApp y redes sociales.

Después de publicar:

1. Valide la página en la Prueba de resultados enriquecidos de Google (search.google.com/test/rich-results).
2. Dé de alta el sitio en Google Search Console y envíe `https://www.seprinca.net/sitemap.xml`.
3. Cree o actualice el Perfil de Empresa en Google con **exactamente** el mismo nombre, dirección y teléfono que el sitio.

## Pendientes por confirmar

- [ ] **Razón social:** el JSON-LD (`legalName`) dice "Servicios de Seguridad y Protección Integral Caracas, C.A.". Confirmar con el registro mercantil.
- [ ] **Textos de "Quiénes somos" (el "Conocer más"):** se reconstruyeron a partir del sitio anterior. Reemplazarlos por el texto exacto si se desea.
- [ ] **Favicon:** el ícono de la pestaña del navegador no está incluido. Hace falta una versión simple del escudo (solo el león) en 32×32 y 180×180 px.
- [ ] **Fotos (más adelante):** las fotos de oficiales deben mostrarlos de espaldas o sin rostro visible, con el uniforme a la vista.

## Pruebas antes de dar por terminado

- [ ] **Teléfono y computadora:** el menú, las pestañas de sectores, los botones "Conocer más" y "Ver nuestra estructura", las tarjetas de valores y las preguntas frecuentes funcionan en ambos.
- [ ] **Formulario:**
  - Envío normal: llega la solicitud (o se abre WhatsApp, con la opción A).
  - Sin nombre o con un teléfono inválido: se bloquea el envío.
- [ ] **Enlaces:** todos los de WhatsApp abren el chat con el mensaje ya escrito.
- [ ] **Imágenes:** los logos cargan, también en `https://www.seprinca.net` (rutas relativas `img/...`).
