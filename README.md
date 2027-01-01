# Mybodyfit

Aplicación web instalable (PWA) en español para controlar el peso y las calorías. No necesita compilación: basta con servir esta carpeta por HTTPS (GitHub Pages, Netlify…).

- **Datos:** en `localStorage`, solo en el dispositivo. Copia de seguridad en Perfil.
- **Calorías:** `alimentos.js` tiene la tabla de alimentos y lee frases («dos huevos fritos y una cerveza»). Todo se calcula en el dispositivo, sin claves ni coste.
- **Código de barras:** `escaner.js` lee el código con la cámara (`BarcodeDetector` o ZXing) y busca el producto en [Open Food Facts](https://world.openfoodfacts.org) (licencia ODbL). Solo se envía el número del código. No está en la versión de dentro de Claude.
- **Sin conexión:** `sw.js` guarda la app. Al publicar cambios hay que subir el número de `CACHE` en `sw.js` y el de `VERSION` en `app.js`; la app se recarga sola al recibirlos.
- **Dentro de Claude:** el mismo código, sin el bloque `<!--pwa-->` de `index.html`, usa `db`, `user` y, solo para las fotos de platos, `sample`.
- **Colores del día:** rojo si se come más de lo necesario, amarillo por debajo del 75 % (`LOW` en `app.js`), verde en el resto.

`vendor/` contiene la fuente Figtree (OFL) y el lector EAN de ZXing (`@zxing/library` 0.21.3, Apache-2.0), con sus licencias.

Prueba local: `python3 -m http.server` en esta carpeta.

`figuras/` contiene las fotos del cuerpo (cinco por sexo). Son personas ficticias generadas con IA; la app elige una según el IMC y ajusta su anchura.
