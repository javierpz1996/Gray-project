# Extracción 4 — fondos de namidaame-anime.com

Origen: <https://namidaame-anime.com/> (capturado el 2026-11-19).

Contenido:

- `css/namidaame_style.css`: hoja de estilos original del sitio (fuente de las rutas de fondo).
- `assets/images/…`: todos los fondos, texturas, marcos, ramas botánicas y decoraciones
  usados como `background-image` (prefijos `fv_bg`, `leaves`, `news_bg`, `comics_line`,
  `char_hr_bg`, etc.), más los recursos referenciados con `url()` desde el HTML.
- `urls.txt`: lista de las 54 rutas detectadas, con su estado de descarga.

Notas:

- 50 archivos descargados correctamente, 0 errores de formato.
- 4 recursos aparecen referenciados en el CSS original pero devuelven **404** en el servidor
  del sitio: `dot_pack_alpha.png`, `image_modal_close.svg`, `image_modal_next.svg`,
  `image_modal_prev.svg`. Se conservan en `urls.txt` para referencia.
- Las rutas dentro de `assets/images` reproducen el nombre original de cada archivo.
