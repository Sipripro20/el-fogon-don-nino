# Prompt para crear la web de El Fogón de Don Nino

Copiá y pegá el siguiente prompt en la herramienta que vayas a usar (Claude, ChatGPT, v0, Lovable, etc.).

---

```
Actuá como diseñador web y desarrollador front-end senior. Creá una página web
one-page, pensada primero para celular (mobile-first), para "El Fogón de Don
Nino", una parrilla familiar con 40 años en el mismo barrio.

## OBJETIVO
Que la gente joven los encuentre y los elija desde el celular. Objetivos
secundarios: mostrar la carta de forma apetitosa, facilitar reservas / take away /
cómo llegar, y llevar tráfico a su Instagram.

## PRIORIDAD DE DISEÑO (la más importante)
La carta o su gancho visual debe verse ARRIBA DE TODO, sin scrollear, para que
quien entre "entre con hambre". El hero debe tener una foto potente de la
parrilla y un botón visible "Ver la carta" que baje a esa sección.

## TONO Y ESTILO
- Sensación: calor de hogar, brasa, lo familiar. Cálido, artesanal, auténtico.
- Frase guía: "Somos de fierro y madera, no de neón."
- EVITAR: look moderno y frío, estética de hamburguesería "careta", neón,
  degradados fríos, exceso de minimalismo.
- Paleta: rojos, naranjas y brasa, tonos madera y negro. Fondo oscuro cálido
  con acentos de fuego.
- Tipografía: un título con carácter (slab serif o estilo cartel de madera /
  hierro) y una sans legible para el cuerpo.
- Texturas sutiles de madera o hierro. Fotos grandes, con buena luz y
  apetitosas.
- Copy cercano, rioplatense (voseo): "Pedí", "Reservá", "Vení".

## ESTRUCTURA (una sola página, en este orden)

1. **Hero**
   - Nombre: El Fogón de Don Nino
   - Frase corta, por ejemplo: "40 años haciendo fuego en el barrio"
   - Foto grande de la parrilla
   - Botón principal "Ver la carta" y botón secundario "Reservá por WhatsApp"

2. **Carta** (con fotos de los platos)
   - Parrilla: asado, vacío, chorizo, morcilla, provoleta
   - Milanesas
   - Pastas caseras
   - Ensaladas
   - Postres, con el **flan casero** destacado como "el orgullo de la casa"
     (tarjeta más grande o bloque propio: "El flan de la casa")
   - Precios: NO escribir precios fijos. Dejar los precios cargados desde una
     planilla de Google Sheets (publicada como CSV) que se lee con JavaScript
     al cargar la página, así el cliente los cambia sin tocar el código.
     Dejar un objeto de ejemplo con precios ficticios como respaldo si la
     planilla no carga, e indicar claramente dónde pegar el link del CSV.
   - Si no hay precio disponible, mostrar "Consultá el precio por WhatsApp".

3. **Pedí / Reservá**
   - Botones grandes: WhatsApp, Llamar, Take away, Delivery por app
   - Aviso muy visible de fin de semana: "Los fines de semana el salón se llena:
     reservá o te quedás afuera" (con tono amable y llamativo)
   - Reservas para grupos grandes y cumpleaños
   - Botón de WhatsApp flotante en toda la página, con mensaje prellenado:
     "Hola, quiero reservar para X personas el..."

4. **Nuestra historia**
   - Don Nino (el abuelo), Ricardo (el hijo) y Facu (el nieto)
   - 40 años en el mismo barrio, contado con orgullo y calidez
   - Espacio para una foto de la familia o del local

5. **Cómo llegar**
   - Dirección visible con mapa de Google Maps embebido
   - Mencionar que están sobre una avenida conocida del barrio
   - Horarios:
     - Martes a domingo: mediodía y noche
     - Lunes: cerrado
   - Botón "Cómo llegar" que abra Google Maps

6. **Instagram**
   - Sección con el link al perfil y una grilla de fotos de los platos del día
   - Botón "Seguinos en Instagram"

7. **Footer**
   - Datos de contacto, dirección, horarios y redes

## REQUISITOS TÉCNICOS
- HTML, CSS y JavaScript en un solo archivo (o carpeta simple), sin frameworks
  pesados.
- Mobile-first, responsive, carga muy rápida (imágenes optimizadas, lazy
  loading excepto el hero).
- Accesible: buen contraste, textos alternativos, botones grandes y tocables.
- SEO local: title y meta description con palabras como "parrilla en [BARRIO]",
  "asado", "pastas caseras", "take away"; etiquetas Open Graph; datos
  estructurados schema.org tipo Restaurant (nombre, dirección, teléfono,
  horarios, link a redes).
- Enlaces con formato correcto: `tel:` para llamar y `https://wa.me/NUMERO?text=...`
  para WhatsApp.

## DATOS PENDIENTES (usar placeholders claros y fáciles de reemplazar)
- [DIRECCION], [BARRIO]
- [TELEFONO], [WHATSAPP]
- [USUARIO_INSTAGRAM]
- [APP_DELIVERY] y [LINK_DELIVERY]
- [HORARIO_MEDIODIA] y [HORARIO_NOCHE] (apertura y cierre exactos)
- [LINK_CSV_PRECIOS] (Google Sheets)
- Fotos: usar imágenes de marcador de posición con nombres descriptivos
  (parrilla.jpg, asado.jpg, flan.jpg, etc.) listas para reemplazar.
- Logo: usar un texto estilizado provisorio hasta tener el logo real.

## ENTREGA
1. El código completo, listo para abrir en el navegador.
2. Una lista breve de qué placeholders reemplazar y dónde.
3. Una explicación de 3 pasos de cómo Facu puede actualizar los precios desde
   la planilla de Google Sheets.
```

---

## Consejos para usarlo

- **Antes de pegarlo**, si ya conseguiste algún dato de la sección 7 de tus notas (dirección, WhatsApp, Instagram), reemplazá los placeholders directamente: el resultado sale mucho más completo.
- **Subí las fotos de Facu** si la herramienta lo permite; mejora muchísimo el resultado.
- **Si querés iterar**, pedí cambios por partes: primero el hero, después la carta, etc.
- No te olvides de la **ficha de Google Business**: es clave para el objetivo de "que los encuentren" y va en paralelo a la web.
