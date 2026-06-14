# Rancho Segundo Cruz — Sitio web

Sitio estático de 4 páginas para el restaurante **Rancho Segundo Cruz**
(Playa Huehuete, Carazo, Nicaragua), hecho con HTML, CSS y JavaScript puro
(sin frameworks ni instalación).

## Estructura

```
rancho/
├── index.html      → Inicio
├── menu.html       → Menú completo
├── galeria.html    → Galería de fotos (con visor / lightbox)
├── contacto.html   → Ubicación, horarios, mapa y formulario
├── css/style.css   → Todos los estilos
├── js/script.js    → Menú móvil, scroll, galería, formulario
└── img/            → Aquí van tus fotos reales
```

## 1. Cómo verlo en tu computadora

Solo abre `index.html` con doble clic (se abre en el navegador). También
puedes navegarlo desde cualquier dispositivo conectado a la misma red si
usas un servidor local, por ejemplo:

```bash
cd rancho
python3 -m http.server 8000
```

y luego visita `http://localhost:8000` en el navegador.

## 2. Agregar tus fotos reales

El sitio ya está armado con "espacios" de imagen (recuadros de color) que
muestran el nombre del archivo que esperan, por ejemplo
`img/hero-playa-huehuete.jpg`. Cuando agregues una foto con ese nombre
exacto dentro de la carpeta `img/`, aparecerá automáticamente en su lugar.

Lista de imágenes recomendadas (puedes usar .jpg, .jpeg, .png o .webp,
solo ajusta la extensión en el HTML si cambias el formato):

| Archivo                          | Dónde aparece                  | Sugerencia                          |
|-----------------------------------|---------------------------------|--------------------------------------|
| `hero-playa-huehuete.jpg`         | Inicio, fondo del encabezado     | Foto panorámica de la playa / rancho |
| `rancho-fachada.jpg`              | Inicio, sección "Nuestra historia" | Fachada o interior del rancho       |
| `pargo-rojo-frito.jpg`            | Inicio, plato estrella           | Foto del pargo rojo servido          |
| `atardecer-huehuete.jpg`          | Inicio, ubicación rápida         | Atardecer en la playa                |
| `galeria-rancho-atardecer.jpg`    | Galería (foto grande)            | Vista amplia del rancho al atardecer |
| `galeria-pargo-1.jpg`             | Galería                          | Pargo rojo                           |
| `galeria-mesas.jpg`               | Galería                          | Mesas / ambiente                     |
| `galeria-playa.jpg`               | Galería                          | Playa                                 |
| `galeria-mariscada.jpg`           | Galería                          | Mariscada                             |
| `galeria-cocina.jpg`              | Galería                          | Cocina / preparación                  |
| `galeria-camarones.jpg`           | Galería                          | Camarones al ajillo                   |
| `galeria-atardecer-mar.jpg`       | Galería                          | Mar al atardecer                      |
| `galeria-familias.jpg`            | Galería                          | Clientes / ambiente familiar          |

Recomendaciones rápidas de tamaño:
- Foto de portada (hero): al menos 1600 px de ancho.
- Fotos de galería: al menos 1000 px en su lado más largo.
- Comprime las fotos antes de subirlas (por ejemplo con squoosh.app) para
  que el sitio cargue rápido.

## 3. Personalizar datos del negocio

Busca y reemplaza en los 4 archivos `.html`:
- Teléfono: `+50500000000` (también en los enlaces de WhatsApp `wa.me/...`)
- Horarios: en `contacto.html`, tabla `.hours-table`
- Precios y platos del menú: en `menu.html`
- Enlaces de Facebook / Instagram: en `contacto.html` (actualmente son `#`)
- El mapa: reemplaza el `src` del `iframe` en `contacto.html` con el enlace
  "Insertar mapa" de tu ubicación exacta en Google Maps (Maps → Compartir →
  Insertar un mapa → copiar el `src` del `<iframe>`).

## 4. Publicarlo en internet (dominio propio)

Ver la explicación completa en la respuesta del chat. Resumen rápido:

1. Sube esta carpeta a un hosting gratuito de sitios estáticos:
   **Netlify**, **Vercel**, **Cloudflare Pages** o **GitHub Pages**.
2. Compra un dominio (ej: `ranchosegundocruz.com`) en un registrador como
   **Namecheap**, **GoDaddy**, **Cloudflare Registrar** o **Google Domains
   (ahora vía Squarespace)**.
3. En el panel del hosting, conecta tu dominio (te darán registros DNS tipo
   `A` o `CNAME` que debes copiar al panel del registrador).
4. Espera unos minutos/horas a que el DNS se propague y listo: tu sitio
   estará disponible en tu propio dominio con HTTPS automático.
