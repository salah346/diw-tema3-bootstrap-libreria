# Librería Kursaal · Trabajo de Bootstrap (Tema 3: CSS)

Proyecto de la asignatura **Diseño de Interfaces Web** (IES Kursaal, Cádiz).
Consiste en una **web de venta de libros con carrito, facturas y detalles de envío**,
elaborada con **Bootstrap 5.3** y una hoja de estilos propia.

> Nota: siguiendo las indicaciones del alumno, **no se incluye el apartado
> “Preguntas del docente (hasta 20%)”** de la rúbrica. El resto de criterios sí
> se trabaja: comentarios en el código y repositorio (10%), nivel técnico con
> plantillas de Bootstrap (30%), cobertura del temario CSS (30%) y aspecto
> formal (10%).

## Cómo verlo

No necesita servidor ni instalación: abre `index.html` en el navegador.
Bootstrap está descargado en `vendor/`, así que funciona sin conexión.

Si prefieres servirlo localmente:

```bash
cd "Trabajo_Bootstrap_Tema3"
python3 -m http.server 8000
```

Después visita `http://localhost:8000`.

## Páginas

| Archivo | Contenido |
| --- | --- |
| `index.html` | Portada con carrusel, novedades y categorías. |
| `libro.html` | Ficha de producto, tabla técnica, acordeón y modal de confirmación. |
| `carrito.html` | Tabla de artículos con cantidades y total recalculado. |
| `envio.html` | Formulario validado con opciones domicilio/locker. |
| `factura.html` | Factura imprimible (estilos `@media print`). |

## Plantillas de Bootstrap utilizadas (más de tres)

- **Navbar** con menú colapsable y badge del carrito.
- **Carousel** con tres destacados.
- **Cards** en rejilla para los libros.
- **List group** de categorías.
- **Alert**, **Badge**, **Breadcrumb** y **Button group**.
- **Accordion** en la ficha del libro.
- **Modal** de confirmación al añadir al carrito.
- **Form validation** (`was-validated`, `invalid-feedback`) en el envío.
- **Table responsive** en carrito y factura.

## Cobertura del temario CSS

`css/estilos.css` contiene comentarios explicando cada bloque:

- **Selectores**: universal, elemento, clase, id, descendiente, hijo directo
  (`>`), atributo (`[target="_blank"]`), `:hover`, `:focus-visible`,
  `:nth-child(odd)`, `:first-of-type`, `:not()` y pseudo-elementos
  `::before` / `::after`.
- **Propiedades de texto**: `font-family`, `font-size`, `line-height`,
  `letter-spacing`, `text-transform`, `text-decoration`, `text-align`,
  `text-shadow`, `font-weight` y `color`.
- **Propiedades de contenedor**: `max-width`, `margin`, `padding`, `display:
  flex` / `grid`, `gap`, `border`, `border-radius`, `box-shadow`, `min-height`.
- **Propiedades de imagen**: `width`, `height`, `object-fit`,
  `object-position`, `opacity`, `filter` y `border-radius`.
- **Propiedades de tabla**: `border-collapse`, `border-spacing`,
  `caption-side`, `table-layout`, `vertical-align` y celdas con borde/relleno.
- **Media queries** para móvil y **@media print** para la factura.

## Estructura

```
Trabajo_Bootstrap_Tema3/
├── assets/img/          Portadas SVG creadas para el proyecto
├── css/estilos.css      CSS propio, totalmente comentado
├── js/app.js            Carrito, totales, locker, validación y modal
├── vendor/              Bootstrap 5.3.3 (CSS + JS bundle) en local
├── index.html
├── libro.html
├── carrito.html
├── envio.html
├── factura.html
└── README.md
```

## Autor

Salah Rachid Al-saleh · CFGS DAW a distancia · IES Kursaal (Cádiz).
Repositorio propuesto: `diw-tema3-bootstrap-libreria` (GitHub: `salah346`).
