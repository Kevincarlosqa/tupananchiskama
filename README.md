# Tupananchiskama · Corazones en Acción

Web del voluntariado arequipeño **Tupananchiskama**, fundado por Valeria Huerta Fernández.
Hecha con **Vite + React**, animaciones con **GSAP ScrollTrigger**, scroll suave con **Lenis** y mapa con **Leaflet**.

## Comandos

```bash
npm install       # instalar dependencias
npm run dev       # desarrollo en http://localhost:5173
npm run build     # genera la carpeta dist/ lista para publicar
npm run preview   # prueba la versión de producción
```

## ✏️ Cómo cambiar el contenido

**Casi todo el contenido está en un solo archivo: `src/data/site.js`.**
Lo que dice `// TODO: real` es contenido de ejemplo que hay que reemplazar:

| Qué | Dónde |
| --- | --- |
| Número de Yape y titular | `yape` en `src/data/site.js` |
| **QR de Yape** | Reemplaza `public/yape-qr.png` por la imagen real del QR (mismo nombre) |
| WhatsApp, correo, Instagram | `contact` |
| Fecha, hora y metas de la próxima misión | `nextMission` (las barras se calculan con `current` / `goal`) |
| Cifras de impacto | `stats` |
| Misiones (fotos, fechas, coordenadas del mapa) | `missions` |
| Blog / historias | `posts` |
| Testimonios, muro de donantes, FAQ, puntos de acopio | `testimonials`, `donors`, `faqs`, `dropPoints` |
| Foto de Valeria | `src/components/Founder.jsx` (ahora usa `/img/grupo-atardecer.webp`) |

**Fotos:** coloca tus fotos en `public/img/` (ideal en `.webp` y de ~1400 px de ancho) y usa la ruta `/img/nombre.webp`.
Si reemplazas las fotos de Wikimedia, actualiza también `photoCredits`.

## 🎨 Marca

- `brand/logo-original.png` — logo original.
- `brand/logo-transparente.png` — logo sin fondo blanco (para fondos claros).
- `brand/emblem-512.png` — emblema circular (llama + niño) para avatar de redes, favicon, stickers.
- Paleta (de `src/styles/base.css`): terracota `#c4572f`, crema `#f7efe3`, café `#4a2c1d`, sol `#e9b45c`, salvia `#7f8f62`.
- Tipografías: Fraunces (títulos), Manrope (texto), Caveat (manuscrita).

## 🚀 Publicar

El proyecto es un sitio estático: sube la carpeta `dist/` a cualquier hosting.

- **Vercel**: importa el repositorio → framework *Vite* → Deploy (no necesita configuración).
- **Netlify**: build command `npm run build`, publish directory `dist`.
- **GitHub Pages / Cloudflare Pages**: mismo comando y carpeta.

Después de publicar, cambia en `index.html` la etiqueta `og:image` por la URL completa
(`https://tu-dominio/og-image.jpg`) para que la vista previa en WhatsApp/Facebook salga siempre.

## Secciones

Preloader · Hero con parallax del Misti y cuenta regresiva · Manifiesto · Fundadora · Impacto (contadores) ·
Misiones (scroll horizontal) · Mapa interactivo · Próxima misión Mosopuquio (cuenta regresiva + metas + agenda) ·
Cómo ayudar (Yape con QR, calculadora de impacto, formas de ayudar) · Formulario de voluntarios (envía por WhatsApp) ·
Galería con lightbox · Testimonios · Blog con lector · Muro de corazones · FAQ y transparencia · Cierre · Footer.

Respeta la opción “reducir movimiento” del sistema y funciona en móviles (barra fija de Donar / Voluntario).
