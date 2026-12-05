# Marae Blue Studio — web

Web de Marae Blue Studio (antes Marea Studio), agencia de marketing digital. Sitio estático (HTML + CSS + JS, sin build), publicado con GitHub Pages desde la rama `main` (raíz del repo) en el dominio propio **https://maraebluestudio.com** (archivo `CNAME`; DNS en GoDaddy: 4 registros A de `@` a 185.199.108–111.153 y `www` como CNAME a `sendo407.github.io`; los registros MX/TXT/autodiscover son del correo de Microsoft 365 y no se tocan). Cada push a `main` se publica solo en 1–2 minutos.

## Estructura

```
index.html              Página única (diseño v2, actualizado 2026-11-23): hero · 01 servicios (#servicios, con #s-web, #s-ads, #s-seo, #s-social, #s-estrategia, #s-email) · 02 por qué Marae (#porque: texto, equipo pequeño, carrusel "Nos diferencia" y bento) · foto mesa · 03 cómo trabajamos (#nosotros / #metodo, con globo y "Para todo tipo de negocio") · 04 FAQ en chat (#faq) · 05 contacto (#contacto: presupuesto sin compromiso, formulario y postal con sello de lacre) · pie (#pie)
assets/css/styles.css   Estilos del diseño v2 + añadidos al final (privacidad del formulario, cursor propio y "Ajustes responsive")
aviso-legal.html, privacidad.html, cookies.html   Páginas legales (2026-12-05). Se generan con ../herramientas/generar-legales.py (cabecera y pie comunes): editar el texto allí y volver a ejecutarlo
assets/css/legal.css    Estilos de las páginas legales
assets/css/fonts.css, assets/fonts/   Fuentes alojadas en la web (Bebas Neue, Antonio, Montserrat; latin y latin-ext). No volver a cargar Google Fonts: envía la IP de los visitantes a Google
assets/js/cookies.js, assets/css/cookies.css   Banner de cookies. `GA_ID` arriba del archivo: vacío = sin Analytics y sin banner; con un ID G-… el banner pide permiso y solo entonces carga Google Analytics
assets/js/main.js       Modo claro/oscuro (se guarda en localStorage `marae-mode`), música generada con Web Audio (solo al pulsar), menú (desplegable de servicios y menú móvil), frases que se encienden palabra a palabra (`data-lw`), carrusel, FAQ en chat, formulario → Google Sheets con postal en directo, animaciones de scroll, parallax del hero y del pie, gráfica de "Resultados", red de "Cómo trabajamos" en móvil, cursor propio, desplazamiento suave
assets/img/             Fotos del diseño (hero-mar, svc-*, mesa-equipo…), logotipo (logo-marae-blue.svg), sello (sello.svg) y olas/islas en SVG
favicon.*, apple-touch-icon.png, site.webmanifest   Iconos
CNAME, robots.txt, sitemap.xml   Dominio propio y SEO (actualizar `lastmod` del sitemap al publicar cambios grandes)
assets/img/og-image.jpg  Imagen de 1200×630 para compartir en redes
design-tokens.json      Sistema de diseño "Marae Blue Studio" (colores, tipografía, espaciado, radios)
```
Para verla en local: `python3 -m http.server 8000` y abrir http://localhost:8000.

**Caché:** `index.html` y las páginas legales cargan `styles.css`, `fonts.css`, `cookies.css`, `legal.css`, `cookies.js` y `main.js` con `?v=…`. Cada vez que cambies el CSS o el JS, sube ese número (p. ej. `20261119-2`) para que los navegadores no usen la versión antigua.

## Diseño v2 (desde 2026-11-22)

La web sigue el diseño "Web Marea Studio · con fotos" hecho en Claude (artefacto de diseño https://claude.ai/code/artifact/297dce13-c3d9-4ed1-b58b-5e62a0df7eff, tablero `Inicio.dc.html`). Ese diseño manda sobre lo que se dice más abajo de colores y tipografía:
- Titulares en Bebas Neue (`.disp`), menú móvil en Antonio, texto en Montserrat. Fotos en blanco y negro, naranjas cálidos (`#E8743B`, `#F2A65A`, `#F2611A`) y azul pizarra (`#2E4A66`).
- Logotipo en imagen (`assets/img/logo-marae-blue.svg`). Sello solo en el pie (`.ft-sello`); ya no hay sello fijo en la esquina.
- Al pasar un cambio del diseño a la web: el HTML del tablero va casi tal cual al `<body>`; lo dinámico (`sc-if`, `sc-for`, `{{…}}`) se hace en `main.js`.
- Añadido fuera del diseño: casilla de privacidad y campo trampa en el formulario, cursor propio y desplazamiento suave.
- Desplazamiento de los enlaces internos (`initSmoothLinks`): curva easeInOutSine, entre 1,1 y 3,4 s según la distancia. Al cargar la página, las fotos se preparan en segundo plano para que el desplazamiento no se congele la primera vez.
- La frase "Estar presentes es el primer paso…" (`.svx-win-lead`) no lleva parallax: solo se encienden las palabras.
- Ajustes responsive propios (bloque "Ajustes responsive" al final de `styles.css`): por debajo de 1200 px el menú pasa a desplegable; en móvil el menú compacto cabe entero, el globo de "Cómo trabajamos" queda de fondo suave, en la FAQ van primero las preguntas y luego el chat, las flechas del carrusel van debajo de las tarjetas y el pie se reparte en dos columnas.
- Al actualizar desde el diseño: los pasos para convertir el tablero están en el historial de la sesión de 2026-11-23 (sacar `<style>` a `styles.css`, el cuerpo del div raíz a `index.html`, cambiar `/_blob/…` por `assets/img/…` y volver a añadir al final los bloques propios del CSS).

## Sistema de diseño anterior (referencia)

- Blanco y negro como estructura (~60/25 %), azules como profundidad (~10 %), naranja Studio solo para detalles (≤5 %).
- Colores: `#0a0a0b` tinta, `#ffffff` fondo, `#f4f5f7` fondo alterno, `#5c6170` texto secundario, `#e3e5ea` líneas, azul base `#1f3ccb`, azul profundo `#14205d`, `#c8d0f9` texto suave sobre azul, naranja `#ff5a1f` (texto naranja pequeño sobre blanco: `#c23c0c`).
- Logotipo: en texto HTML (`.wm` en `index.html` y `styles.css`), no en imagen. "Marae blue" en Agrandir Wide → Unbounded 200 mientras no haya licencia web; "STUDIO" en Bebas Neue naranja con punto; "Marketing Agency" debajo en el pie (`.wm-tag`).
- Sello: imagen fija abajo a la derecha (`.seal`). `initSeal()` en `main.js` cambia a la versión de tinta blanca cuando hay una sección `.on-dark` debajo.
- Tipografía: titulares en Agrandir Wide (aún sin licencia web → cae a Montserrat), texto en Montserrat. Etiquetas: 12px, 600, mayúsculas, tracking 0.12em.
- Botones y chips en píldora; tarjetas con radio 14px y borde, sin sombra.
- Movimiento: curva `cubic-bezier(0.22,1,0.36,1)`; 160ms micro, 320ms componentes, 600–900ms entradas. Animaciones de scroll una sola vez. Respetar `prefers-reduced-motion`.
- Voz: directa y breve. Nada de cifras inventadas: los datos pendientes van entre [corchetes].

## Animaciones de scroll

Clases en `index.html`, activadas por `initReveals()` en `main.js` (añade `.rvon` al contenedor y `.in` al entrar en pantalla):
`.rv` sube con fundido · `.rvl` titular con máscara · `.rvt` etiqueta que se cierra de tracking · `.rvw` frase palabra a palabra · `.dl1`–`.dl4` retardos escalonados.

## Formulario de contacto

Desde 2026-12-05 envía a **Google Apps Script** (`CONFIG.contactWebhook` en `main.js`, URL de aplicación web terminada en `/exec`), que guarda cada solicitud como fila en un Google Sheet de la cuenta maraebluestudio@gmail.com (pestaña "Solicitudes", con estado y notas; pestaña "Reuniones" a mano) y manda un email de aviso. Sustituye a n8n + Supabase, que quedan sin usar. El código del script está fuera del repo, en `../base-de-datos/google-sheets-apps-script.gs`; si se cambia, hay que publicar una versión nueva en la misma implementación (Implementar → Gestionar implementaciones → editar → Nueva versión) para no cambiar la URL.

Se envía como `application/x-www-form-urlencoded` con `mode: 'no-cors'`, para no depender de CORS. Formulario clásico (nombre*, email*, negocio, servicios en chips, mensaje) con la postal al lado. Campos: `request` (siempre "Reunión gratuita"), `name`, `company`, `email`, `service` (chips separados por comas: Diseño web, Publicidad digital, Posicionamiento SEO, Social Media, Estrategia digital, Email marketing, Aún no lo sé), `message`, `privacy` (casilla obligatoria), `source`, `page`, `sentAt`. Sin teléfono. Incluye honeypot `website` anti-spam (se comprueba en la web y en el script).

## Mensaje de marca (desde 2026-11-20)

Lo que hay que transmitir: cercanía, sensibilidad, que conectamos con las ideas del cliente, profesionalidad, puntualidad, confianza, que somos **una extensión de la empresa** del cliente (no un proveedor) y que hacemos **proyectos a medida** para cada empresa. En el diseño v2 el hero es el nombre "MARAE BLUE" con la frase "En los ojos correctos, hasta lo cotidiano se vuelve extraordinario."

## Lenguaje visual anterior (2026-11-20, sustituido por el diseño v2)

Inspirado en la estructura de agenciaicaro.com, con la paleta propia:
- Fondo de página gris claro (`#eef0f4`). Las secciones importantes van en paneles redondeados (`.panel`, radio 28px y 12px de margen), en blanco (`.panel-white`), negro (`.panel-ink`) o azul profundo (`.deep`).
- Menú flotante en píldora (`.topbar`), fijo arriba. Las secciones llevan `scroll-margin-top` para que el menú no las tape.
- Etiquetas de sección en píldora con este formato: `(01) — Nombre` (`.eyebrow`).
- Titulares a dos tonos: la segunda línea en gris (`.mute`).
- "Por qué nosotros" en cuadrícula de tarjetas (`.bento`), con mini maquetas en HTML/CSS: equipo, chat, agenda, idea → proyecto e informe. No llevan cifras inventadas.
- Servicios en filas sobre panel negro (`.srv`).

## Decisiones de contenido

- La primera reunión es gratuita y se pide con el formulario (no hay Calendly). Las reuniones se gestionan aparte, fuera de la web.
- La sección Proyectos está en el HTML con `hidden` hasta que haya casos reales: para mostrarla, quitar `hidden` y añadirla al menú.
- Sin "Quiénes somos" por ahora.

## Pendiente

- Datos de contacto (desde 2026-11-23): email maraebluestudio@gmail.com, Madrid (España), Instagram @maraebluemarketing. LinkedIn todavía no existe: no ponerlo hasta que lo haya.
- Contenido real en los [corchetes]: proyectos e imágenes. Datos del titular `[NOMBRE Y APELLIDOS]`, `[NIF]` y `[DOMICILIO]` en las páginas legales, el texto bajo el formulario (`.ct-info`) y `../legal/registro-actividades-tratamiento.md`.
- Legal (2026-12-05): titular provisional = persona física (aún no es autónomo ni hay marca registrada). Al darse de alta, actualizar los datos. Si se añade newsletter o publicidad por email, hace falta una casilla de consentimiento aparte (LSSI art. 21). Cualquier herramienta nueva que cargue algo de terceros (píxeles, mapas, vídeos, chats) va en `cookies.js` como categoría con consentimiento y en la política de cookies.
- Archivos .woff2 de Agrandir Wide (licencia web de Pangram Pangram) → `@font-face` en `styles.css`.
- Foto del hero a mayor resolución (la actual mide 740 px de ancho) y comprobar su licencia.
- SEO: en `<head>` van título, descripción, canonical, Open Graph y una ficha JSON-LD `ProfessionalService` (email, Madrid, Instagram). Si cambian los datos de contacto, actualizarlos también ahí.
- FAQ: respuesta sobre permanencia.
