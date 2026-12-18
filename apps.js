/* =========================================================
   apps.js — Contenido de las 4 aplicaciones (EN / ES)
   Cada app: textos, funciones y todas sus capturas.
   ========================================================= */

const APPS = [
  /* ---------------- 1. ICS – Inventory Control System ---------------- */
  {
    id: "ics",
    icon: "📦",
    accent: "#3b82f6",
    name: { en: "ICS – Inventory Control System", es: "ICS – Sistema de Control de Inventario" },
    tag: { en: "Warehouse & inventory", es: "Almacén e inventario" },
    headline: {
      en: "Every pallet, part and location — under control.",
      es: "Cada tarima, cada parte y cada ubicación — bajo control."
    },
    intro: {
      en: "ICS runs the whole product cycle in the browser: purchase order, receiving, put-away by LPN, department requests, FIFO picking, shipping, transfers and counts. Every move is saved in real time with the user and the date, so you always know what you have, where it is and who touched it.",
      es: "ICS controla todo el ciclo del producto desde el navegador: orden de compra, recibo, acomodo por LPN, pedidos de los departamentos, surtido FIFO, embarque, transferencias y conteos. Cada movimiento se guarda en tiempo real con usuario y fecha, así siempre sabes qué tienes, dónde está y quién lo movió."
    },
    features: [
      { en: "Operations Center with one big button per task: Open PO, Receive, Put Away, Order Request, Picking, Ship, Sub Transfer, Physical Count, Cycle Count and Adjust by ID.",
        es: "Centro de Operaciones con un botón grande por tarea: Open PO, Receive, Put Away, Order Request, Picking, Ship, Sub Transfer, Physical Count, Cycle Count y Adjust by ID." },
      { en: "Dashboard with inventory coverage, location coverage, low inventory (under 10 months), today's movements and charts.",
        es: "Dashboard con cobertura de inventario, ubicaciones ocupadas, inventario bajo (menos de 10 meses), movimientos del día y gráficas." },
      { en: "Incoming loads tracked from the supplier to the shelf: Packing List → Incoming Load → Open Load Detail by LPN.",
        es: "Embarques seguidos desde el proveedor hasta el rack: Packing List → Incoming Load → Open Load Detail por LPN." },
      { en: "Barcode and QR label generator for LPNs — choose how many, the size and the style.",
        es: "Generador de etiquetas LPN con código de barras o QR — eliges cuántas, el tamaño y el estilo." },
      { en: "FIFO picking with split lines, reserved vs. available stock, and checks that stop you from shipping more than you have.",
        es: "Surtido FIFO con división de líneas, inventario reservado y disponible, y validaciones para no embarcar de más." },
      { en: "11 tables with quick filters, advanced filters, sorting, column widths, custom colors and export to CSV or Excel.",
        es: "11 tablas con filtro rápido, filtros avanzados, orden, ancho de columnas, colores propios y exportación a CSV o Excel." },
      { en: "Web Reports (On Hand, Master Report, by Location, History, Orders, Requests) with Print, Excel and PDF.",
        es: "Reportes Web (On Hand, Master Report, por ubicación, History, Orders, Requests) con Imprimir, Excel y PDF." },
      { en: "Picking locks the oldest order to one user, so two people never pick the same order.",
        es: "El surtido aparta la orden más antigua para un solo usuario: dos personas nunca surten la misma orden." },
      { en: "Supplier packing lists are validated: wrong part numbers turn red and the closest match is suggested.",
        es: "Valida el packing list del proveedor: los números de parte malos salen en rojo y sugiere el correcto." },
      { en: "Bulk import from Excel for items, locations, purchase orders and inventory.",
        es: "Importación masiva desde Excel de artículos, ubicaciones, órdenes de compra e inventario." },
      { en: "Per-button permissions, full audit history and automatic log-out after 10 minutes of inactivity.",
        es: "Permisos por botón, historial completo de movimientos y cierre de sesión automático tras 10 minutos sin actividad." }
    ],
    highlights: [
      { n: "10", en: "warehouse operations", es: "operaciones de almacén" },
      { n: "11", en: "smart tables", es: "tablas inteligentes" },
      { n: "6", en: "web reports", es: "reportes web" }
    ],
    hero: "ics-11.jpg",
    gallery: [
      ["ics-02.jpg", "Main screen – Inventory on Hand", "Pantalla principal – Inventory on Hand"],
      ["ics-11.jpg", "Operations Center", "Centro de Operaciones"],
      ["ics-06.jpg", "Key indicators", "Indicadores principales"],
      ["ics-07.jpg", "Inventory chart", "Gráfica de inventario"],
      ["ics-08.jpg", "Movements by type", "Movimientos por tipo"],
      ["ics-09.jpg", "Order status", "Estado de órdenes"],
      ["ics-10.jpg", "Low Inventory detail", "Detalle de Low Inventory"],
      ["ics-01.jpg", "Login screen", "Pantalla de login"],
      ["ics-03.jpg", "Side menu", "Menú lateral"],
      ["ics-04.jpg", "Open tabs bar", "Barra de pestañas abiertas"],
      ["ics-05.jpg", "LPN label generator with the FORM SIZE bar", "Generador de etiquetas LPN con la barra FORM SIZE"],
      ["ics-12.jpg", "Create PO", "Crear orden de compra"],
      ["ics-13.jpg", "Receive", "Recibir mercancía"],
      ["ics-22.jpg", "Receive: open orders", "Recibo: órdenes abiertas"],
      ["ics-14.jpg", "Put Away – scan LPN", "Put Away – escanear LPN"],
      ["ics-15.jpg", "Department request", "Pedido de departamento"],
      ["ics-16.jpg", "Picking window", "Ventana de surtido"],
      ["ics-17.jpg", "Ship", "Embarque"],
      ["ics-18.jpg", "Sub Transfer", "Transferencia entre ubicaciones"],
      ["ics-19.jpg", "Physical Count", "Conteo físico"],
      ["ics-20.jpg", "Cycle Count", "Conteo cíclico"],
      ["ics-21.jpg", "Adjust by ID", "Ajuste por ID"],
      ["ics-23.jpg", "Incoming Load", "Carga entrante"],
      ["ics-24.jpg", "Incoming Load advanced filters", "Filtros avanzados de carga entrante"],
      ["ics-25.jpg", "Open Load Detail by LPN", "Detalle por LPN"],
      ["ics-26.jpg", "Open Load Detail toolbar", "Barra de herramientas de Open Load Detail"],
      ["ics-27.jpg", "LPN movement history", "Historial del LPN"],
      ["ics-28.jpg", "Packing List", "Lista de empaque"],
      ["ics-29.jpg", "Packing List toolbar", "Barra de herramientas de Packing List"],
      ["ics-30.jpg", "Quick filter", "Filtro rápido"],
      ["ics-31.jpg", "Advanced filters panel", "Panel de filtros avanzados"],
      ["ics-32.jpg", "Sort by any column", "Ordenar por cualquier columna"],
      ["ics-33.jpg", "Column width", "Ancho de columna"],
      ["ics-34.jpg", "Export to CSV / Excel", "Exportar a CSV / Excel"],
      ["ics-35.jpg", "Table color theme", "Tema de colores de la tabla"],
      ["ics-36.jpg", "Pagination and record count", "Paginación y total de registros"],
      ["ics-37.jpg", "Inventory by Location", "Inventario por ubicación"],
      ["ics-38.jpg", "History (audit log)", "Historial de movimientos"],
      ["ics-39.jpg", "Item List", "Catálogo de artículos"],
      ["ics-40.jpg", "Locations List", "Catálogo de ubicaciones"],
      ["ics-41.jpg", "Purchase Orders", "Órdenes de compra"],
      ["ics-42.jpg", "Order Requests", "Pedidos de departamentos"],
      ["ics-43.jpg", "Physical Counts Summary", "Resumen de conteos físicos"],
      ["ics-44.jpg", "Report criteria", "Criterios del reporte"],
      ["ics-45.jpg", "On Hand report", "Reporte On Hand"],
      ["ics-46.jpg", "Master Web Report", "Master Web Report"],
      ["ics-47.jpg", "Permissions", "Permisos"],
      ["ics-48.jpg", "Login on the phone", "Login en el celular"],
      ["ics-49.jpg", "Dashboard on the phone", "Dashboard en el celular"],
      ["ics-50.jpg", "Menu on the phone", "Menú en el celular"],
      ["ics-51.jpg", "Operations Center on the phone", "Centro de Operaciones en el celular"]
    ]
  },

  /* ---------------- 2. Comida Rápida – Restaurant ---------------- */
  {
    id: "restaurant",
    icon: "🍽️",
    accent: "#22c55e",
    name: { en: "Comida Rápida – Restaurant Orders", es: "Comida Rápida – Órdenes para Restaurante" },
    tag: { en: "Restaurants", es: "Restaurantes" },
    headline: {
      en: "The paperless restaurant.",
      es: "El restaurante sin papel."
    },
    intro: {
      en: "Replaces the order pad, the kitchen tickets and the cash-register calculator. The server takes the order on a phone — with \"no, light or on the side\" ingredients, notes and seats — and it reaches the kitchen and drinks screens instantly. The owner sees sales, the cash count and staff hours live.",
      es: "Reemplaza la libreta de comandas, los papelitos de la cocina y la calculadora de la caja. El mesero toma la orden en su teléfono —con ingredientes \"sin, poco o aparte\", notas y personas— y llega al instante a la pantalla de cocina y bebidas. El dueño ve en vivo las ventas, el corte de caja y las horas del personal."
    },
    features: [
      { en: "Orders by seat with 4-state ingredient buttons: normal → NO → LIGHT → ON THE SIDE, shown in color to the kitchen.",
        es: "Órdenes por persona con botones de ingredientes de 4 estados: normal → SIN → POCO → APARTE, en colores para la cocina." },
      { en: "Live table map: free, open, in the kitchen, food ready and check requested — with total and minutes open.",
        es: "Mapa de mesas en vivo: libre, abierta, en cocina, comida lista y pidió la cuenta — con total y minutos abierta." },
      { en: "Kitchen tickets New → Preparing → Ready, with sound alerts for take-out orders when it's time to start.",
        es: "Tickets de cocina Nueva → Preparando → Lista, con alertas y sonido para los pedidos para llevar." },
      { en: "Changes and cancellations after sending, approved by the kitchen and logged with reason and user.",
        es: "Cambios y cancelaciones después de enviar, aprobados por la cocina y registrados con motivo y usuario." },
      { en: "Automatic check: tax, suggested tip, split by groups or equal parts, cash or card, and change due.",
        es: "Cuenta automática: tax, propina sugerida, división por grupos o partes iguales, efectivo o tarjeta y el cambio." },
      { en: "Phone take-out orders, waitlist with wait times, shared shopping list and time clock for payroll.",
        es: "Pedidos para llevar por teléfono, lista de espera con minutos, lista de compras compartida y reloj checador." },
      { en: "Owner tools: sales today vs. last week, cash count that tells you if the drawer balances, sales by dish and by server.",
        es: "Para el dueño: ventas de hoy contra la semana pasada, corte de caja que dice si cuadra, ventas por platillo y por mesero." },
      { en: "Roles for admin, server and kitchen, enforced by the database. English / Spanish and six color themes.",
        es: "Roles de administrador, mesero y cocina, protegidos en la base de datos. Español / inglés y seis temas de color." }
    ],
    highlights: [
      { n: "3", en: "roles: admin, server, kitchen", es: "roles: admin, mesero, cocina" },
      { n: "0", en: "paper tickets", es: "papelitos" },
      { n: "⚡", en: "real-time sync", es: "sincronización al instante" }
    ],
    hero: "rest-05.jpg",
    gallery: [
      ["rest-01.jpg", "Order with ingredients and quick options", "Orden con ingredientes y rápidos"],
      ["rest-02.jpg", "Table map", "Mapa de mesas"],
      ["rest-03.jpg", "Kitchen tickets with take-out alerts", "Tickets de cocina con alertas de Para llevar"],
      ["rest-04.jpg", "Check split by groups", "Cuenta dividida por grupos"],
      ["rest-05.jpg", "Today, live (admin)", "Hoy en vivo (administración)"],
      ["rest-06.jpg", "Cash count", "Corte de caja"]
    ]
  },

  /* ---------------- 3. Professional Painting Estimator ---------------- */
  {
    id: "painting",
    icon: "🎨",
    accent: "#f59e0b",
    name: { en: "Professional Painting Estimator", es: "Estimador Profesional de Pintura" },
    tag: { en: "Painting & pressure washing", es: "Pintura y lavado a presión" },
    headline: {
      en: "From the first visit to getting paid.",
      es: "Desde la primera visita hasta que te pagan."
    },
    intro: {
      en: "Enter the customer and the job measurements — interior, exterior or both — and the app calculates labor, materials, overhead, profit and tax. You get a professional quote with your company name, ready to show, print or email as a PDF. It also does pressure-washing quotes and turns any quote into a numbered invoice.",
      es: "Escribes los datos del cliente y las medidas del trabajo — interior, exterior o los dos — y la aplicación calcula mano de obra, materiales, gastos generales, ganancia e impuesto. Sale una cotización profesional con el nombre de tu compañía, lista para mostrar, imprimir o mandar en PDF. También hace cotizaciones de lavado a presión y convierte cualquier cotización en un invoice numerado."
    },
    features: [
      { en: "Interior, exterior or mixed projects, with paint coats and primer coats for each side.",
        es: "Proyectos interior, exterior o mixtos, con capas de pintura y de primer para cada lado." },
      { en: "Exterior details: surface type, stories (automatic surcharge for 2–3 stories), eaves, fascia, gutters, fences, decks and more.",
        es: "Exterior completo: tipo de superficie, pisos (recargo automático para 2 y 3 pisos), aleros, fascia, canaletas, cercas, decks y más." },
      { en: "Material list with suggested quantities, rounded to full gallons, rolls or tubes.",
        es: "Lista de materiales con cantidades sugeridas, redondeadas a galones, rollos o tubos completos." },
      { en: "Your labor rates, product coverage and business settings saved once and used on every project.",
        es: "Tus tarifas, rendimientos y ajustes del negocio se guardan una vez y se usan en cada proyecto." },
      { en: "Step-by-step cost summary so you know your real cost and profit before giving a price.",
        es: "Resumen de costos paso a paso para saber tu costo real y tu ganancia antes de dar un precio." },
      { en: "Professional PDF quote — you choose whether the customer sees only the total or the full breakdown.",
        es: "Cotización profesional en PDF — tú decides si el cliente ve solo el total o el desglose completo." },
      { en: "Pressure-washing quote in under a minute, and numbered invoices (INV-00001…) with deposit and balance due.",
        es: "Cotización de lavado a presión en menos de un minuto e invoices numerados (INV-00001…) con depósito y saldo." },
      { en: "Built for the phone, private cloud account per user, and a pre-1978 lead-paint warning.",
        es: "Hecha para el teléfono, cuenta privada en la nube para cada usuario y aviso de pintura con plomo antes de 1978." }
    ],
    highlights: [
      { n: "3", en: "document types: quote, pressure wash, invoice", es: "documentos: cotización, lavado, invoice" },
      { n: "PDF", en: "ready to email", es: "listo para email" },
      { n: "📱", en: "works at the customer's door", es: "funciona en la casa del cliente" }
    ],
    hero: "paint-15.jpg",
    gallery: [
      ["paint-01.jpg", "Painting quote (PDF)", "Cotización de pintura (PDF)"],
      ["paint-02.jpg", "Pressure-washing quote (PDF)", "Cotización de lavado a presión (PDF)"],
      ["paint-03.jpg", "Invoice (PDF)", "Invoice (PDF)"],
      ["paint-15.jpg", "The quote on screen, with what the customer sees", "La cotización en pantalla, con lo que ve el cliente"],
      ["paint-16.jpg", "Quote – page 2", "Cotización – hoja 2"],
      ["paint-17.jpg", "Quote – page 3", "Cotización – hoja 3"],
      ["paint-06.jpg", "My company", "Mi compañía"],
      ["paint-07.jpg", "Project information", "Información del proyecto"],
      ["paint-08.jpg", "Interior: paint and primer coats", "Interior: capas de pintura y de primer"],
      ["paint-09.jpg", "Exterior: surface, stories, coats", "Exterior: superficie, pisos, capas"],
      ["paint-10.jpg", "Material list with suggested quantities", "Lista de materiales con cantidades sugeridas"],
      ["paint-11.jpg", "Settings: your rates", "Configuración: tus tarifas"],
      ["paint-12.jpg", "Business settings", "Ajustes del negocio"],
      ["paint-13.jpg", "Service / Labor", "Servicio / Mano de obra"],
      ["paint-14.jpg", "Cost summary", "Resumen de costos"],
      ["paint-18.jpg", "Pressure-washing window", "Ventana de lavado a presión"],
      ["paint-19.jpg", "Invoice window", "Ventana del invoice"],
      ["paint-20.jpg", "Invoices tab", "Pestaña Invoices"],
      ["paint-21.jpg", "Master summary", "Resumen general"],
      ["paint-04.jpg", "Sign-in on the phone", "Entrada en el teléfono"],
      ["paint-05.jpg", "Tabs and buttons on the phone", "Pestañas y botones en el teléfono"],
      ["paint-22.jpg", "Project info on the phone", "Información del proyecto en el teléfono"],
      ["paint-23.jpg", "Materials on the phone", "Materiales en el teléfono"],
      ["paint-24.jpg", "Cost summary on the phone", "Resumen de costos en el teléfono"],
      ["paint-25.jpg", "Pressure washing on the phone", "Lavado a presión en el teléfono"],
      ["paint-26.jpg", "Invoice on the phone", "Invoice en el teléfono"],
      ["paint-27.jpg", "Invoices tab on the phone", "Pestaña Invoices en el teléfono"]
    ]
  },

  /* ---------------- 4. Barbershop / Salon Management ---------------- */
  {
    id: "barber",
    icon: "✂️",
    accent: "#ec4899",
    name: { en: "Salon & Barbershop Manager", es: "Panel de Gestión – Estética / Barbería" },
    tag: { en: "Barbers & stylists", es: "Barberos y estilistas" },
    headline: {
      en: "Your whole shop in the palm of your hand.",
      es: "Tu negocio completo en la palma de tu mano."
    },
    intro: {
      en: "Built for barbers, stylists and salons: appointments, clients with photos, today's cuts, services and prices, inventory and income reports — all in one place. Each barber has a private account and sees only their own clients, appointments and earnings.",
      es: "Hecha para barberos, estilistas y estéticas: citas, clientes con fotos, los cortes del día, servicios y precios, inventario y reportes de ingresos — todo en un solo lugar. Cada barbero tiene su cuenta privada y ve solo sus clientes, sus citas y sus ganancias."
    },
    features: [
      { en: "Smart schedule that shows the open slots of the day and warns you when two appointments overlap.",
        es: "Agenda inteligente que muestra los huecos libres del día y avisa si dos citas se cruzan." },
      { en: "Before and after photos from 4 angles (front, back, left and right) for every client.",
        es: "Fotos de antes y después desde 4 ángulos (frente, atrás, izquierda y derecha) para cada cliente." },
      { en: "One-tap WhatsApp reminders with the message already written — fewer no-shows.",
        es: "Recordatorios por WhatsApp con un toque y el mensaje ya escrito — menos clientes que no llegan." },
      { en: "Today's income in real time: completed appointments plus walk-in cuts.",
        es: "Lo que ganaste hoy en tiempo real: citas completadas más cortes sin cita." },
      { en: "50+ preloaded barber and women's salon services, each with duration and price.",
        es: "Más de 50 servicios de barbería y estética para mujer ya cargados, con duración y precio." },
      { en: "Client notes, VIP clients, monthly calendar, quick walk-in cuts and full cut history.",
        es: "Notas de cada cliente, clientes VIP, calendario del mes, corte rápido sin cita e historial completo." },
      { en: "Product inventory with low-stock alerts on the dashboard.",
        es: "Inventario de productos con alerta de stock bajo en el dashboard." },
      { en: "Reports: income by date range, best-selling services and most frequent clients.",
        es: "Reportes: ingresos por rango de fechas, servicios más vendidos y clientes más frecuentes." }
    ],
    highlights: [
      { n: "50+", en: "services ready to use", es: "servicios listos" },
      { n: "4", en: "photo angles per client", es: "ángulos de fotos por cliente" },
      { n: "1", en: "tap WhatsApp reminders", es: "toque para recordar por WhatsApp" }
    ],
    hero: "barber-01.jpg",
    gallery: [
      ["barber-01.jpg", "Dashboard: income, alerts, today's appointments, low inventory", "Dashboard: ingresos, alertas, citas de hoy, inventario bajo"],
      ["barber-03.jpg", "Dashboard on the phone", "Así se ve en el celular"],
      ["barber-02.jpg", "Sign-in with username or email", "Inicio de sesión con usuario o correo"],
      ["barber-04.jpg", "Clients with notes, VIP and search", "Clientes con notas, VIP y buscador"],
      ["barber-05.jpg", "BEFORE photos from 4 sides", "Fotos de ANTES desde los 4 lados"],
      ["barber-06.jpg", "AFTER photos from 4 sides", "Fotos de DESPUÉS desde los 4 lados"],
      ["barber-07.jpg", "New appointment: tap an open slot", "Nueva cita: toca un hueco libre"],
      ["barber-08.jpg", "Appointments with filters, Complete and WhatsApp", "Citas con filtros, Completar y WhatsApp"],
      ["barber-09.jpg", "Monthly calendar", "Calendario del mes"],
      ["barber-10.jpg", "Day detail: appointments and open times", "Detalle del día: citas y horarios libres"],
      ["barber-11.jpg", "Quick cut for walk-ins", "Corte rápido sin cita"],
      ["barber-12.jpg", "Today's cuts and full history", "Cortes del día e historial"],
      ["barber-13.jpg", "Services with duration, price and status", "Servicios con duración, precio y estado"],
      ["barber-14.jpg", "Inventory with low-stock alert", "Inventario con alerta de stock bajo"],
      ["barber-15.jpg", "Income reports, top services and frequent clients", "Reportes de ingresos, servicios y clientes frecuentes"],
      ["barber-16.jpg", "Working hours", "Horario de trabajo"]
    ]
  }
];