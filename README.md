# Mybodyfit

Aplicación web instalable (PWA) en español para controlar el peso y las calorías. No necesita compilación: basta con servir esta carpeta por HTTPS (GitHub Pages, Netlify…).

- **Datos:** en `localStorage`, solo en el dispositivo. Copia de seguridad en Perfil.
- **Fotos:** `ia.js` llama a la API de Claude con la clave que cada persona pone en Perfil. La clave no sale del dispositivo salvo hacia `api.anthropic.com`. No escribas nunca una clave en el código.
- **Sin conexión:** `sw.js` guarda la app. Los cambios publicados se ven en la segunda apertura.
- **Dentro de Claude:** el mismo código, sin el bloque `<!--pwa-->` de `index.html`, usa `db`, `user` y `sample`.
- **Colores del día:** rojo si se come más de lo necesario, amarillo por debajo del 75 % (`LOW` en `app.js`), verde en el resto.

`vendor/` contiene el SDK de Anthropic (Apache-2.0) y la fuente Figtree (OFL), con sus licencias.

Prueba local: `python3 -m http.server` en esta carpeta.

`figuras/` contiene las fotos del cuerpo (cinco por sexo). Son personas ficticias generadas con IA; la app elige una según el IMC y ajusta su anchura.
