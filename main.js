/* =========================================================
   main.js — Idioma, armado de la página y menú
   ========================================================= */

let LANG = "en";                         // Por default se abre en inglés
const THUMBS_VISIBLE = 8;                // Miniaturas que se ven antes de "Ver todas"

/* Texto de un idioma con respaldo en inglés */
function t(key) {
  return (TEXT[LANG] && TEXT[LANG][key]) || TEXT.en[key] || key;
}

/* Guardar / leer idioma escogido (si el navegador lo permite) */
function loadLang() {
  try {
    const saved = localStorage.getItem("swa_lang");
    if (saved === "en" || saved === "es") return saved;
  } catch (e) { /* sin almacenamiento */ }
  return "en";
}
function saveLang(lang) {
  try { localStorage.setItem("swa_lang", lang); } catch (e) { /* nada */ }
}

/* ---------- Fichas de las 4 apps en la portada ---------- */
function renderChips() {
  const box = document.getElementById("appChips");
  box.innerHTML = APPS.map(app => `
    <a class="chip" href="#app-${app.id}" style="--c:${app.accent}">
      <span class="chip-ic">${app.icon}</span>
      <span><b>${app.name[LANG]}</b><small>${app.tag[LANG]}</small></span>
    </a>`).join("");
}

/* ---------- Secciones de cada aplicación ---------- */
function renderApps() {
  const list = document.getElementById("appList");
  list.innerHTML = APPS.map(app => {
    const heroIndex = Math.max(0, app.gallery.findIndex(g => g[0] === app.hero));
    const heroCap = app.gallery[heroIndex][LANG === "es" ? 2 : 1];
    const total = app.gallery.length;

    const thumbs = app.gallery.map((g, i) => `
      <button type="button" class="thumb ${i >= THUMBS_VISIBLE ? "hidden" : ""}"
              data-app="${app.id}" data-index="${i}" aria-label="${g[LANG === "es" ? 2 : 1]}">
        <img src="${g[0]}" alt="${g[LANG === "es" ? 2 : 1]}" loading="lazy">
      </button>`).join("");

    const moreBtn = total > THUMBS_VISIBLE
      ? `<button type="button" class="btn btn-outline btn-sm more-btn" data-more="${app.id}">
           ${t("apps.more").replace("{n}", total)}
         </button>`
      : "";

    return `
    <article class="app reveal" id="app-${app.id}" style="--c:${app.accent}">
      <div class="wrap app-grid">
        <div class="app-copy">
          <span class="app-tag">${app.icon} ${app.tag[LANG]}</span>
          <h3 class="app-name">${app.name[LANG]}</h3>
          <p class="app-headline">${app.headline[LANG]}</p>
          <p class="app-intro">${app.intro[LANG]}</p>

          <div class="stats">
            ${app.highlights.map(h => `<div class="stat"><b>${h.n}</b><span>${h[LANG]}</span></div>`).join("")}
          </div>

          <p class="feat-title">${t("apps.features")}</p>
          <ul class="feats">
            ${app.features.map(f => `<li>${f[LANG]}</li>`).join("")}
          </ul>

          <a href="#contact" class="btn btn-accent" data-interest="${app.id}">${t("apps.ask")} →</a>
        </div>

        <div class="app-media">
          <button type="button" class="hero-shot" data-app="${app.id}" data-index="${heroIndex}" aria-label="${heroCap}">
            <img src="${app.hero}" alt="${heroCap}" loading="lazy">
          </button>
          <div class="gal-title">
            <h4>${t("apps.gallery")}</h4>
            <span>${total}</span>
          </div>
          <div class="thumbs" id="thumbs-${app.id}">${thumbs}</div>
          ${moreBtn}
        </div>
      </div>
      ${app.id === "ics" && typeof renderIcsExtras === "function" ? renderIcsExtras() : ""}
    </article>`;
  }).join("");

  observeReveal();
}

/* ---------- Cambiar todos los textos fijos ---------- */
function applyText() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  document.querySelectorAll(".lang-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === LANG);
    b.setAttribute("aria-pressed", b.dataset.lang === LANG);
  });
  document.title = LANG === "es"
    ? "Sánchez Web Apps LLC — Aplicaciones web para tu negocio"
    : "Sánchez Web Apps LLC — Custom Web Apps for Your Business";
}

/* ---------- Cambiar idioma ---------- */
function setLang(lang) {
  LANG = lang;
  saveLang(lang);
  applyText();
  renderChips();
  renderApps();
  if (typeof renderInterestChecks === "function") renderInterestChecks();
  if (typeof refreshContactLinks === "function") refreshContactLinks();
}

/* ---------- Aparecer al bajar ---------- */
let revealObserver = null;
function observeReveal() {
  const items = document.querySelectorAll(".reveal:not(.in)");
  if (!("IntersectionObserver" in window)) {
    items.forEach(el => el.classList.add("in"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          revealObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
  }
  items.forEach(el => revealObserver.observe(el));
}

/* ---------- Menú del teléfono ---------- */
function setupMenu() {
  const nav = document.getElementById("nav");
  document.getElementById("menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
}

/* ---------- Inicio ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  document.querySelectorAll(".lang-btn").forEach(b =>
    b.addEventListener("click", () => setLang(b.dataset.lang))
  );
  setupMenu();
  setLang(loadLang());
});