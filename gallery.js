/* =========================================================
   gallery.js — Miniaturas, "Ver todas" y visor de imágenes
   ========================================================= */

const LB = { app: null, index: 0 };

function lbItems() {
  const app = APPS.find(a => a.id === LB.app);
  return app ? app.gallery : [];
}

function lbShow() {
  const items = lbItems();
  if (!items.length) return;
  const g = items[LB.index];
  const img = document.getElementById("lbImg");
  img.src = g[0];
  img.alt = g[LANG === "es" ? 2 : 1];
  document.getElementById("lbCap").textContent = g[LANG === "es" ? 2 : 1];
  document.getElementById("lbCount").textContent = `${LB.index + 1} / ${items.length}`;
}

function lbOpen(appId, index) {
  LB.app = appId;
  LB.index = index;
  lbShow();
  const box = document.getElementById("lightbox");
  box.classList.add("open");
  box.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("lbClose").focus();
}

function lbClose() {
  const box = document.getElementById("lightbox");
  box.classList.remove("open");
  box.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function lbStep(dir) {
  const n = lbItems().length;
  if (!n) return;
  LB.index = (LB.index + dir + n) % n;
  lbShow();
}

document.addEventListener("DOMContentLoaded", () => {
  // Clic en miniaturas, foto grande y "Ver todas" (las secciones se vuelven a armar al cambiar idioma)
  document.getElementById("appList").addEventListener("click", e => {
    const shot = e.target.closest(".thumb, .hero-shot");
    if (shot) {
      lbOpen(shot.dataset.app, Number(shot.dataset.index));
      return;
    }
    const more = e.target.closest("[data-more]");
    if (more) {
      const box = document.getElementById("thumbs-" + more.dataset.more);
      const opening = more.dataset.open !== "1";
      box.querySelectorAll(".thumb").forEach((th, i) => {
        if (i >= THUMBS_VISIBLE) th.classList.toggle("hidden", !opening);
      });
      more.dataset.open = opening ? "1" : "0";
      const total = box.querySelectorAll(".thumb").length;
      more.textContent = opening ? t("apps.less") : t("apps.more").replace("{n}", total);
      if (!opening) box.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  document.getElementById("lbClose").addEventListener("click", lbClose);
  document.getElementById("lbPrev").addEventListener("click", () => lbStep(-1));
  document.getElementById("lbNext").addEventListener("click", () => lbStep(1));
  document.getElementById("lightbox").addEventListener("click", e => {
    if (e.target.id === "lightbox") lbClose();
  });

  document.addEventListener("keydown", e => {
    if (!document.getElementById("lightbox").classList.contains("open")) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowLeft") lbStep(-1);
    if (e.key === "ArrowRight") lbStep(1);
  });

  // Deslizar con el dedo en el teléfono
  let startX = null;
  const box = document.getElementById("lightbox");
  box.addEventListener("touchstart", e => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1);
    startX = null;
  });
});