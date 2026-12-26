# Sitio de Andrea Basmagi

Sitio estático, sin instalación ni compilación. Se abre con doble clic en `index.html`.

- **Todo el contenido** (contacto, bio, muestra de febrero, trabajos, series, obras, precios) está en `js/contenido.js`.
- `borrador: true` muestra los avisos rosas de lo que falta. Con `false` los avisos se ocultan.
- **Obra vendida:** `estado: 'vendida'` en su línea. Aparece con punto rojo.
- **Obra nueva:** guardar dos imágenes en `img/obras/` (`xx-01.webp`, de unos 800 px, y `xx-01-g.webp`, de unos 1800 px) y copiar una línea de `obras` cambiando los datos.
- Los colores de fondo de cada serie se cambian en `series`.
- **Transiciones:** los tiempos y distancias están arriba de todo en `css/transiciones.css` (adaptadas de transitions.dev).

## Publicación

Se publica con GitHub Pages desde la rama `main`: cada push actualiza la página.
Mientras sea de prueba, cada `.html` tiene una línea `noindex` para que no aparezca en buscadores. Al lanzar el sitio, borrarla.
