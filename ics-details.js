/* =========================================================
   ics-details.js — Beneficios y detalles técnicos de ICS
   (se muestran dentro de la sección de ICS)
   ========================================================= */

const ICS_TEXT = {
  benefitsTitle: { en: "Business benefits", es: "Beneficios para tu negocio" },
  detailsTitle: { en: "Technical details by module", es: "Detalles técnicos por módulo" },
  detailsSub: {
    en: "Tap a module to see how it works inside ICS.",
    es: "Toca un módulo para ver cómo funciona por dentro."
  }
};

/* ---------- Beneficios ---------- */
const ICS_BENEFITS = [
  { icon: "✅",
    t: { en: "Fewer operational errors", es: "Menos errores en la operación" },
    d: { en: "Validations at every step stop over-receiving, wrong locations and incorrect quantities.",
         es: "Las validaciones en cada paso evitan recibir de más, ubicaciones equivocadas y cantidades incorrectas." } },
  { icon: "📦",
    t: { en: "Complete inventory control", es: "Control total del inventario" },
    d: { en: "Every movement updates on-hand and history in a consistent, auditable way.",
         es: "Cada movimiento actualiza el inventario y el historial de forma consistente y auditable." } },
  { icon: "⚡",
    t: { en: "Faster workflows", es: "Trabajo más rápido" },
    d: { en: "Smart auto-fill, guided steps and Excel-like tables speed up daily operations.",
         es: "Autollenado inteligente, pasos guiados y tablas tipo Excel aceleran el trabajo diario." } },
  { icon: "🎓",
    t: { en: "Easier training", es: "Entrenamiento más fácil" },
    d: { en: "Clear screens and clear error messages shorten the learning curve for new operators.",
         es: "Pantallas claras y mensajes de error claros hacen que los nuevos operadores aprendan más rápido." } },
  { icon: "🛡️",
    t: { en: "Clean data from the first step", es: "Datos limpios desde el primer paso" },
    d: { en: "Inbound files are checked for structure, part numbers and duplicate shipments before they reach the floor.",
         es: "Los archivos de entrada se revisan (formato, números de parte y embarques duplicados) antes de llegar al piso." } }
];

/* ---------- Detalles técnicos de los 11 módulos ---------- */
const ICS_MODULES = [
  {
    id: "dashboard", icon: "📈",
    t: { en: "Dashboard", es: "Dashboard" },
    s: { en: "A real-time snapshot of the whole operation, built to grow with more KPIs and alerts.",
         es: "Una vista en tiempo real de toda la operación, hecha para crecer con más indicadores y alertas." },
    g: [
      { h: { en: "What it shows", es: "Lo que muestra" }, i: [
        { en: "Products: total, active and inactive", es: "Productos: total, activos e inactivos" },
        { en: "Locations: total, active and inactive", es: "Ubicaciones: total, activas e inactivas" },
        { en: "Notes from recent physical counts that need review", es: "Notas de conteos físicos recientes que hay que revisar" },
        { en: "Movements today and all-time", es: "Movimientos de hoy y del total" } ] },
      { h: { en: "Interactive charts", es: "Gráficas interactivas" }, i: [
        { en: "Bar, line, pie and doughnut", es: "Barras, líneas, pastel y dona" },
        { en: "Movements by type (Inbound, Put Away, Ship, Adjustments…)", es: "Movimientos por tipo (Inbound, Put Away, Ship, Ajustes…)" },
        { en: "Movements by user, today and all-time", es: "Movimientos por usuario, hoy y en total" },
        { en: "Inventory counts by user", es: "Conteos de inventario por usuario" } ] }
    ]
  },
  {
    id: "onhand", icon: "📦",
    t: { en: "Inventory On Hand", es: "Inventario disponible" },
    s: { en: "Real-time stock levels in a table that works like a modern spreadsheet.",
         es: "El inventario en tiempo real en una tabla que funciona como una hoja de Excel moderna." },
    g: [
      { h: { en: "Key capabilities", es: "Lo principal" }, i: [
        { en: "Quantities update continuously", es: "Las cantidades se actualizan solas" },
        { en: "Quick filters and multi-criteria advanced filters", es: "Filtros rápidos y filtros avanzados con varios criterios" },
        { en: "Excel-style row selection and active-cell highlight", es: "Selección de fila y celda activa como en Excel" },
        { en: "Export to Excel or CSV and built-in web report", es: "Exportar a Excel o CSV y reporte web integrado" } ] },
      { h: { en: "Fields", es: "Campos" }, i: [
        { en: "Part number, description, U/M", es: "Número de parte, descripción, U/M" },
        { en: "Monthly usage and status", es: "Uso mensual y estatus" },
        { en: "Quantity on hand and months of inventory", es: "Cantidad disponible y meses de inventario" } ] }
    ]
  },
  {
    id: "bylocation", icon: "📍",
    t: { en: "Inventory by Location", es: "Inventario por ubicación" },
    s: { en: "Not just a table — an operational engine for every rack and bin, with WMS-grade validation.",
         es: "No es solo una tabla — es el motor de la operación para cada rack, con validaciones de nivel WMS." },
    g: [
      { h: { en: "Real-time actions", es: "Acciones en tiempo real" }, i: [
        { en: "Sub-Transfer: move between locations, adjusting both sides", es: "Sub-Transfer: mover entre ubicaciones ajustando origen y destino" },
        { en: "Ship: remove stock, logging what, where, when and who", es: "Ship: sacar material registrando qué, de dónde, cuándo y quién" },
        { en: "Receive: add stock with full validation", es: "Receive: agregar material con validación completa" } ] },
      { h: { en: "Bulk tools", es: "Herramientas masivas" }, i: [
        { en: "Full inventory replacement after a physical count", es: "Reemplazo total del inventario después de un conteo físico" },
        { en: "Mass adjustments without manual entry", es: "Ajustes masivos sin capturar a mano" } ] },
      { h: { en: "Strict validation", es: "Validación estricta" }, i: [
        { en: "Blocks part numbers that don't exist", es: "Bloquea números de parte que no existen" },
        { en: "Blocks unregistered locations", es: "Bloquea ubicaciones no registradas" },
        { en: "Every action is written to History", es: "Cada acción queda en el Historial" } ] }
    ]
  },
  {
    id: "masterdata", icon: "🗂️",
    t: { en: "Item & Location lists", es: "Artículos y ubicaciones" },
    s: { en: "The master data and \"source of truth\" every validation and transaction depends on.",
         es: "Los datos maestros: la \"fuente de verdad\" de la que dependen todas las validaciones y movimientos." },
    g: [
      { h: { en: "Item List", es: "Lista de artículos" }, i: [
        { en: "Part number, description, U/M, monthly usage, status", es: "Número de parte, descripción, U/M, uso mensual, estatus" },
        { en: "Inactive items stay for history but can't be moved", es: "Los inactivos se quedan para el historial pero no se pueden mover" },
        { en: "Bulk import — handles thousands of SKUs", es: "Importación masiva — maneja miles de SKUs" } ] },
      { h: { en: "Location List", es: "Lista de ubicaciones" }, i: [
        { en: "Location code and active / inactive status", es: "Código de ubicación y estatus activo / inactivo" },
        { en: "Obsolete areas blocked for new activity", es: "Áreas obsoletas bloqueadas para movimientos nuevos" },
        { en: "Bulk import and export to Excel / CSV", es: "Importación masiva y exportación a Excel / CSV" } ] }
    ]
  },
  {
    id: "po", icon: "🧾",
    t: { en: "Purchase Orders", es: "Órdenes de compra" },
    s: { en: "Inbound orders with color-coded status that updates itself as material is received.",
         es: "Órdenes de entrada con estatus en colores que cambia solo conforme se recibe el material." },
    g: [
      { h: { en: "Create orders", es: "Crear órdenes" }, i: [
        { en: "Import all POs at once from a standard template", es: "Importar todas las órdenes de una vez con una plantilla estándar" },
        { en: "Or enter them one by one (date fills in automatically)", es: "O capturarlas una por una (la fecha se pone sola)" } ] },
      { h: { en: "Automatic status", es: "Estatus automático" }, i: [
        { en: "Ordered — when the PO is created", es: "Ordered — al crear la orden" },
        { en: "Partial — received less than ordered", es: "Partial — se recibió menos de lo ordenado" },
        { en: "Completed — fully received, shown in green", es: "Completed — recibida completa, en verde" } ] },
      { h: { en: "Receiving rules", es: "Reglas de recibo" }, i: [
        { en: "Never receive more than ordered", es: "Nunca se recibe más de lo ordenado" },
        { en: "A second receipt only allows the remaining quantity", es: "Un segundo recibo solo permite lo que falta" },
        { en: "Blocks invalid parts and inactive suppliers", es: "Bloquea partes inválidas y proveedores inactivos" } ] }
    ]
  },
  {
    id: "requests", icon: "📨",
    t: { en: "Order Requests", es: "Pedidos de departamentos" },
    s: { en: "Internal material requests from each department — created, fulfilled and audited.",
         es: "Los pedidos internos de material de cada departamento — se crean, se surten y quedan auditados." },
    g: [
      { h: { en: "Guided request form", es: "Formulario guiado" }, i: [
        { en: "Part number, department, quantity", es: "Número de parte, departamento, cantidad" },
        { en: "Date and time needed, and who ordered it", es: "Fecha y hora que se necesita, y quién lo pidió" } ] },
      { h: { en: "Color-coded status", es: "Estatus en colores" }, i: [
        { en: "Ordered → In Progress → Completed", es: "Ordered → In Progress → Completed" },
        { en: "Partially Completed when only part was pulled", es: "Partially Completed si solo se surtió una parte" } ] },
      { h: { en: "Tracking", es: "Seguimiento" }, i: [
        { en: "Who completed it, when, and the actual quantity pulled", es: "Quién lo surtió, cuándo y la cantidad real" },
        { en: "Blocks invalid parts and inactive departments", es: "Bloquea partes inválidas y departamentos inactivos" } ] }
    ]
  },
  {
    id: "history", icon: "📜",
    t: { en: "Inventory History", es: "Historial de inventario" },
    s: { en: "The audit trail: every event that changes inventory, with who, when, where and why.",
         es: "La pista de auditoría: cada evento que cambia el inventario, con quién, cuándo, dónde y por qué." },
    g: [
      { h: { en: "It answers", es: "Responde" }, i: [
        { en: "Why did inventory go up or down?", es: "¿Por qué subió o bajó el inventario?" },
        { en: "Who did it, and when?", es: "¿Quién lo hizo y cuándo?" },
        { en: "From where to where did it move?", es: "¿De dónde a dónde se movió?" } ] },
      { h: { en: "Each record", es: "Cada registro" }, i: [
        { en: "Part, location(s), quantity change (+/−) and timestamp", es: "Parte, ubicación(es), cambio de cantidad (+/−) y fecha-hora" },
        { en: "Type: Receive, Put Away, Ship, Sub-Transfer, Adjustment, Order Request…", es: "Tipo: Receive, Put Away, Ship, Sub-Transfer, Ajuste, Pedido…" },
        { en: "User, notes, order number and put-away PIN", es: "Usuario, notas, número de pedido y PIN de put-away" } ] },
      { h: { en: "Used for", es: "Sirve para" }, i: [
        { en: "Audits, investigations and root-cause analysis", es: "Auditorías, investigaciones y análisis de causa raíz" },
        { en: "Inventory discrepancies and cycle counts", es: "Diferencias de inventario y conteos cíclicos" } ] }
    ]
  },
  {
    id: "picking", icon: "🛒",
    t: { en: "Picking / Replenishment", es: "Surtido / Reabastecimiento" },
    s: { en: "Fulfills department requests with FIFO logic and no two people on the same order.",
         es: "Surte los pedidos de los departamentos con lógica FIFO y sin que dos personas tomen la misma orden." },
    g: [
      { h: { en: "Automatic assignment", es: "Asignación automática" }, i: [
        { en: "Opening the window assigns the oldest pending order", es: "Al abrir la ventana se asigna la orden pendiente más antigua" },
        { en: "The order is locked to that user — no double picking", es: "La orden queda apartada para ese usuario — nadie más la toma" } ] },
      { h: { en: "Smart locations", es: "Ubicaciones inteligentes" }, i: [
        { en: "Suggests the oldest location first (FIFO)", es: "Sugiere primero la ubicación más antigua (FIFO)" },
        { en: "The user can switch location; the change is logged", es: "Se puede cambiar de ubicación y el cambio queda registrado" },
        { en: "If a location runs out, it suggests another", es: "Si una ubicación se acaba, sugiere otra" } ] },
      { h: { en: "Validation", es: "Validación" }, i: [
        { en: "Can't pull more than available or more than requested", es: "No deja sacar más de lo que hay ni más de lo pedido" },
        { en: "Sending less asks for confirmation", es: "Si se manda menos, pide confirmación" } ] }
    ]
  },
  {
    id: "packing", icon: "📋",
    t: { en: "Incoming Loads – Packing List", es: "Cargas entrantes – Packing List" },
    s: { en: "The gateway of every inbound load: the supplier's file is validated before anyone touches it.",
         es: "La puerta de entrada de cada carga: el archivo del proveedor se valida antes de que alguien lo toque." },
    g: [
      { h: { en: "File checks", es: "Revisión del archivo" }, i: [
        { en: "Standard Excel template (shipment, load, vendor, PO, pallet, part, boxes, qty…)", es: "Plantilla estándar de Excel (embarque, carga, proveedor, PO, tarima, parte, cajas, cantidad…)" },
        { en: "Validates file name, headers and structure", es: "Valida nombre del archivo, encabezados y estructura" },
        { en: "Blocks duplicate shipments", es: "Bloquea embarques duplicados" } ] },
      { h: { en: "Part number check", es: "Revisión de números de parte" }, i: [
        { en: "Wrong part numbers turn red and move to the top", es: "Los números de parte malos se ponen en rojo y suben arriba" },
        { en: "Suggests the closest correct part number", es: "Sugiere el número de parte correcto más parecido" },
        { en: "You can't continue until they're fixed", es: "No deja seguir hasta corregirlos" } ] },
      { h: { en: "Palletizing", es: "Paletizado" }, i: [
        { en: "Assign pallet numbers line by line", es: "Asignar número de tarima línea por línea" },
        { en: "Red alert when someone else already palletized that item", es: "Alerta roja si alguien más ya paletizó ese artículo" },
        { en: "% complete and who palletized the most", es: "% de avance y quién paletizó más" } ] }
    ]
  },
  {
    id: "verification", icon: "🏷️",
    t: { en: "Incoming Loads – Verification & LPN", es: "Cargas entrantes – Verificación y LPN" },
    s: { en: "Confirms quantities, assigns LPNs and prints labels — tracing each item from supplier to rack.",
         es: "Confirma cantidades, asigna LPNs e imprime etiquetas — sigue cada artículo del proveedor al rack." },
    g: [
      { h: { en: "LPN labels", es: "Etiquetas LPN" }, i: [
        { en: "Generate all LPNs at once, print blanks, or enter by hand", es: "Generar todos los LPN de una vez, imprimir en blanco o capturar a mano" },
        { en: "Print one line or all filtered lines", es: "Imprimir una línea o todas las filtradas" },
        { en: "8 standard sizes (2×1 to 5×3) or any custom size", es: "8 tamaños estándar (2×1 a 5×3) o cualquier tamaño" },
        { en: "Barcode (Code128) or QR, auto-scaled to the label", es: "Código de barras (Code128) o QR, ajustado solo a la etiqueta" } ] },
      { h: { en: "Discrepancies", es: "Diferencias" }, i: [
        { en: "Lines that don't match turn red", es: "Las líneas que no cuadran se ponen en rojo" },
        { en: "The load summary shows % received and if it's short", es: "El resumen de la carga muestra el % recibido y si viene corta" },
        { en: "Changes after confirming keep the before and after", es: "Los cambios después de confirmar guardan el antes y el después" } ] },
      { h: { en: "Traceability", es: "Rastreo" }, i: [
        { en: "Received by, date and time", es: "Recibido por, fecha y hora" },
        { en: "Put away by, date, time and final location", es: "Acomodado por, fecha, hora y ubicación final" },
        { en: "Delete actions limited to supervisors and owners", es: "Borrar solo para supervisores y dueños" } ] }
    ]
  },
  {
    id: "counts", icon: "🧮",
    t: { en: "Physical Counts", es: "Conteos físicos" },
    s: { en: "Cycle counts and full audits, with a controlled approval before inventory changes.",
         es: "Conteos cíclicos y auditorías completas, con aprobación antes de que cambie el inventario." },
    g: [
      { h: { en: "Counting", es: "El conteo" }, i: [
        { en: "Part number validated; description and U/M fill in", es: "Valida el número de parte; descripción y U/M se ponen solas" },
        { en: "Each user has their own tag sequence (JS-10000, JS-10001…)", es: "Cada usuario tiene su propia serie de tags (JS-10000, JS-10001…)" },
        { en: "Users only see their own counts; admins see all", es: "Cada usuario ve solo sus conteos; el admin ve todos" } ] },
      { h: { en: "Discrepancies", es: "Diferencias" }, i: [
        { en: "Counted vs. system quantity, calculated automatically", es: "Contado contra sistema, calculado solo" },
        { en: "Rows with differences are highlighted", es: "Las filas con diferencia se resaltan" },
        { en: "Notes like duplicate, ignored or damaged", es: "Notas como duplicado, ignorado o dañado" } ] },
      { h: { en: "Reconciliation", es: "Conciliación" }, i: [
        { en: "Inventory is NOT changed automatically", es: "El inventario NO cambia automáticamente" },
        { en: "Variances reviewed with finance and recounted if needed", es: "Las diferencias se revisan con finanzas y se recuentan si hace falta" },
        { en: "Only after approval is the final inventory loaded", es: "Solo después de aprobar se carga el inventario final" } ] }
    ]
  }
];

let ICS_OPEN = "dashboard";   // Módulo abierto al cargar

/* ---------- Armar el bloque (lo llama main.js dentro de la sección ICS) ---------- */
function renderIcsExtras() {
  const L = LANG;
  const benefits = ICS_BENEFITS.map(b => `
    <div class="ics-benefit">
      <span class="ics-b-ic">${b.icon}</span>
      <h5>${b.t[L]}</h5>
      <p>${b.d[L]}</p>
    </div>`).join("");

  const chips = ICS_MODULES.map(m => `
    <button type="button" class="ics-chip ${m.id === ICS_OPEN ? "active" : ""}"
            data-ics-module="${m.id}" aria-pressed="${m.id === ICS_OPEN}">
      <span>${m.icon}</span>${m.t[L]}
    </button>`).join("");

  return `
    <div class="wrap ics-extra">
      <h4 class="ics-h">${ICS_TEXT.benefitsTitle[L]}</h4>
      <div class="ics-benefits">${benefits}</div>

      <h4 class="ics-h">${ICS_TEXT.detailsTitle[L]}</h4>
      <p class="ics-sub">${ICS_TEXT.detailsSub[L]}</p>
      <div class="ics-chips" role="group">${chips}</div>
      <div class="ics-panel" id="icsPanel" aria-live="polite">${renderIcsPanel()}</div>
    </div>`;
}

/* ---------- Contenido del módulo abierto ---------- */
function renderIcsPanel() {
  const L = LANG;
  const m = ICS_MODULES.find(x => x.id === ICS_OPEN) || ICS_MODULES[0];
  const groups = m.g.map(gr => `
    <div class="ics-group">
      <h6>${gr.h[L]}</h6>
      <ul>${gr.i.map(it => `<li>${it[L]}</li>`).join("")}</ul>
    </div>`).join("");

  return `
    <div class="ics-panel-head">
      <span class="ics-panel-ic">${m.icon}</span>
      <div><h5>${m.t[L]}</h5><p>${m.s[L]}</p></div>
    </div>
    <div class="ics-groups">${groups}</div>`;
}

/* ---------- Cambiar de módulo ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("appList").addEventListener("click", e => {
    const chip = e.target.closest("[data-ics-module]");
    if (!chip) return;
    ICS_OPEN = chip.dataset.icsModule;
    document.querySelectorAll(".ics-chip").forEach(c => {
      const on = c.dataset.icsModule === ICS_OPEN;
      c.classList.toggle("active", on);
      c.setAttribute("aria-pressed", on);
    });
    const panel = document.getElementById("icsPanel");
    panel.innerHTML = renderIcsPanel();
    if (window.innerWidth < 760) panel.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});