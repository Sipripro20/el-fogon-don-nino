/* ============================================================
   El Fogón de Don Nino — script
   - Carga los precios desde la planilla de Google Sheets (CSV).
   - Si la planilla no carga, usa precios de ejemplo de respaldo.
   ============================================================ */

/* >>> ÚNICO LUGAR A EDITAR PARA LOS PRECIOS <<<
   Pegá acá abajo, entre las comillas, el link CSV de la planilla.
   Recomendado (soporta CORS): en Google Sheets, con la hoja abierta, la URL es:
   https://docs.google.com/spreadsheets/d/ID_DE_LA_PLANILLA/gviz/tq?tqx=out:csv&sheet=NOMBRE_HOJA
   (ID_DE_LA_PLANILLA y NOMBRE_HOJA salen del link de tu planilla).
   También sirve el link de "Publicar en la web > CSV".                */
const LINK_CSV_PRECIOS = "[LINK_CSV_PRECIOS]";

/* Precios de ejemplo (solo se usan si el link de arriba no carga).
   Cuando la planilla funcione, podés dejar esto como está.            */
const PRECIOS_RESPALDO = {
  "asado-tira": "18500",
  "vacio": "17900",
  "chorizo": "4200",
  "morcilla": "3800",
  "provoleta": "6500",
  "milanesa-ternera": "14500",
  "milanesa-napolitana": "15900",
  "ravioles": "12500",
  "noquis": "11900",
  "sorrentinos": "13500",
  "tallarines": "11900",
  "ensalada-mixta": "5200",
  "ensalada-casa": "6400",
  "flan": "3800",
  "panqueques": "3900",
  "queso-dulce": "4200"
};

/* ---------- Utilidades ---------- */
function formatearPrecio(valor) {
  const v = String(valor || "").trim();
  if (!v) return "";                                  // vacío -> se muestra "Consultá por WhatsApp"
  if (/consult/i.test(v)) return "";                  // "consultar" -> mismo criterio
  if (/[$\p{L}$]/u.test(v)) return v;                 // ya trae símbolo o texto -> tal cual
  const num = Number(v.replace(/[^\d.,]/g, "").replace(/\./g, "").replace(",", "."));
  if (!Number.isNaN(num) && num > 0) {
    return "$ " + num.toLocaleString("es-AR", { maximumFractionDigits: 0 });
  }
  return v;
}

function aplicarPrecios(mapa) {
  document.querySelectorAll("[data-precio]").forEach((el) => {
    const clave = el.getAttribute("data-precio");
    const valor = mapa[clave];
    el.textContent = formatearPrecio(valor);
  });
}

function parsearCSV(texto) {
  const mapa = {};
  const lineas = texto.split(/\r?\n/).filter((l) => l.trim() !== "");
  lineas.forEach((linea, i) => {
    // soporta separador por coma o punto y coma
    const partes = linea.split(/[,;]/).map((p) => p.replace(/^"|"$/g, "").trim());
    if (partes.length < 2) return;
    const id = partes[0].toLowerCase();
    const precio = partes[1];
    // saltea encabezados tipo "id,precio"
    if (i === 0 && /precio|price/i.test(partes[1]) && /id|item|plato|producto/i.test(partes[0])) return;
    if (id) mapa[id] = precio;
  });
  return mapa;
}

async function cargarPrecios() {
  const link = (LINK_CSV_PRECIOS || "").trim();
  const esPlaceholder = link === "" || link.includes("[LINK_CSV_PRECIOS]");

  if (esPlaceholder) {
    aplicarPrecios(PRECIOS_RESPALDO);
    return;
  }
  try {
    const r = await fetch(link, { cache: "no-store" });
    if (!r.ok) throw new Error("No se pudo leer la planilla");
    const texto = await r.text();
    const mapa = parsearCSV(texto);
    if (Object.keys(mapa).length === 0) throw new Error("Planilla vacía");
    aplicarPrecios(mapa);
  } catch (e) {
    console.warn("[precios] No cargó la planilla, uso respaldo:", e.message);
    aplicarPrecios(PRECIOS_RESPALDO);
  }
}

/* ---------- Arranque ---------- */
document.addEventListener("DOMContentLoaded", () => {
  cargarPrecios();
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
