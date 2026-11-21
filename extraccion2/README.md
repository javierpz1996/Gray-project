# Extracción 2 — fondos de shibatsukibukken.com

Origen: <https://shibatsukibukken.com/en/> (capturado el 2026-11-18).

Contenido:

- `css/shibatsuki_style.css`: hoja de estilos original del sitio (fuente de las rutas de fondo).
- `assets/images/…`: fondos, texturas, patrones y decoraciones usados como `background-image`,
  más las imágenes de fondo/decorativas referenciadas desde el HTML (`fv_bg`, `staff_bg`,
  `*_bg01`, `*_tile01`, huellas, sellos, etc.).
- `urls.txt`: lista de todas las rutas detectadas.

Notas:

- 40 archivos descargados correctamente.
- `dot_pack_alpha.png`, `paw.png` y `hand.png` aparecen referenciados en el CSS original
  pero devuelven **404** en el servidor del sitio; se conservan en `urls.txt` para referencia.
- Las rutas dentro de `assets/images` reproducen la estructura original del sitio.
