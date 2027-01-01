# Mybodyfit

Aplicación web instalable (PWA) en español para controlar el peso y las calorías. No necesita compilación: basta con servir esta carpeta por HTTPS (GitHub Pages, Netlify…).

- **Datos:** en `localStorage`, solo en el dispositivo. Copia de seguridad en Perfil.
- **Calorías:** `alimentos.js` tiene la tabla de alimentos y lee frases («dos huevos fritos y una cerveza»). Todo se calcula en el dispositivo, sin claves, servicios externos ni coste.
- **Sin conexión:** `sw.js` guarda la app. Los cambios publicados se ven en la segunda apertura.
- **Dentro de Claude:** el mismo código, sin el bloque `<!--pwa-->` de `index.html`, usa `db`, `user` y, solo para las fotos de platos, `sample`.
- **Colores del día:** rojo si se come más de lo necesario, amarillo por debajo del 75 % (`LOW` en `app.js`), verde en el resto.

`vendor/` contiene la fuente Figtree (OFL) con su licencia.

Prueba local: `python3 -m http.server` en esta carpeta.

`figuras/` contiene las fotos del cuerpo (cinco por sexo). Son personas ficticias generadas con IA; la app elige una según el IMC y ajusta su anchura.
