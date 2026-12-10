# El Fogón de Don Nino — Web

Sitio de una sola página (one-page), mobile-first, sin frameworks.
Para abrirlo: hacé doble clic en **`index.html`**.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Todo el contenido y la estructura |
| `styles.css` | Los estilos (fuego, madera, negro) |
| `script.js` | Carga de precios desde Google Sheets |
| `precios-ejemplo.csv` | Planilla de ejemplo para pegar en Google Sheets |
| `portada.jpg`, `milanesas.jpg`, etc. | Tus fotos, en la raíz junto al `index.html` |

---

## 1. Placeholders a reemplazar y dónde

Buscá y reemplazá estos textos (aparecen en `index.html`, salvo el último).
Se puede hacer "Buscar y reemplazar todo" en cualquier editor de texto.

> Ya dejé cargados **un teléfono de ejemplo (+54 11 4455-6677)** y **PedidosYa**
> como delivery, para que se vea cómo queda. Reemplazalos por los reales.

| Placeholder | Reemplazar por | Aparece en |
|---|---|---|
| `[DIRECCION]` | Avenida y número (ej: Av. San Martín 1234) | dirección, mapa, schema, footer |
| `[BARRIO]` | Nombre del barrio | título, SEO, dirección, mapa |
| `[TELEFONO]` | Teléfono (ej: +54 11 4455-6677) | botón llamar, footer, schema |
| `[WHATSAPP]` | Solo números con código país (ej: `5491144556677`) | todos los botones de WhatsApp |
| `[USUARIO_INSTAGRAM]` | Usuario sin la arroba (ej: `elfogondedonnino`) | sección Instagram, footer, schema |
| `[APP_DELIVERY]` | Nombre de la app (ej: PedidosYa) | botón delivery |
| `[LINK_DELIVERY]` | Link al perfil del local en esa app | botón delivery |
| `[HORARIO_MEDIODIA]` | Ej: `12:00 a 15:00` | sección Cómo llegar, schema |
| `[HORARIO_NOCHE]` | Ej: `20:00 a 23:30` | sección Cómo llegar, schema |
| `[LINK_CSV_PRECIOS]` | Link de la planilla publicada (ver punto 3) | **solo en `script.js`** |

> Tip: muchos de estos datos también están en el bloque `schema.org` (arriba de
> `index.html`) y en las etiquetas `og:` — al reemplazar, quedan todos bien.

### Fotos
Ya están puestas las fotos, en la **misma carpeta que el `index.html`**.
Si querés cambiarlas, reemplazá los archivos manteniendo el mismo nombre
(`portada.jpg`, `milanesas.jpg`, `pastas-caseras.jpg`, `ensaladas.jpg`,
`flan-casero.jpg`, `ambiente-1.jpg`, `ambiente-2.jpg`, `ambiente-3.jpg`).

### Logo
Por ahora el nombre va como texto estilizado. Cuando tengan el logo real, se
reemplaza en `.topbar__logo` y `.footer__logo`.

---

## 2. Cómo se ven los precios

- **No hay precios fijos escritos en la web.**
- Si la planilla carga, muestra el precio de cada plato.
- Si un plato no tiene precio, muestra "Consultá por WhatsApp".
- Si la planilla no carga, usa los precios de ejemplo (y avisa).

---

## 3. Cómo actualiza Facu los precios (3 pasos)

1. **Abrí la planilla** en Google Sheets con dos columnas: `id` y `precio`
   (podés importar `precios-ejemplo.csv` desde *Archivo → Importar*).
   Cambiá solo la columna `precio` cuando haga falta. No toques la columna `id`.

2. **Sacá el link CSV de la planilla.** Dos opciones (la primera es la que
   mejor funciona desde la web):
   - **Recomendada:** copiá la URL de la planilla y armá este link, cambiando
     `ID_DE_LA_PLANILLA` y `NOMBRE_HOJA` por los tuyos:
     `https://docs.google.com/spreadsheets/d/ID_DE_LA_PLANILLA/gviz/tq?tqx=out:csv&sheet=NOMBRE_HOJA`
   - Alternativa: *Archivo → Compartir → Publicar en la web* → formato **CSV**
     → **Publicar** → copiá el link.

3. **Pegá el link** en `script.js`, en la primera línea, entre las comillas:
   ```js
   const LINK_CSV_PRECIOS = "https://docs.google.com/spreadsheets/d/.../gviz/tq?tqx=out:csv&sheet=Hoja1";
   ```
   Guardá y subí el archivo. Listo: los precios nuevos aparecen solos al recargar
   la página, sin tocar nada más.

---

## 4. Para "que los encuentren" (Google)

- Crear o completar la **ficha de Google Business**: nombre, dirección, horarios,
  teléfono, fotos y el link a esta web. Es clave para el mapa y las búsquedas.
- El sitio ya incluye títulos y descripción con palabras como
  "parrilla en [BARRIO]", "asado", "pastas caseras" y "take away".
- Ya tiene datos estructurados `schema.org` (tipo Restaurant) para Google.
