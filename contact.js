/* =========================================================
   contact.js — Botones de llamar / texto / WhatsApp / email
   y el formulario de preguntas
   ========================================================= */

/* ---------- Casillas "Me interesa…" ---------- */
function renderInterestChecks() {
  const box = document.getElementById("interestChecks");
  const checked = new Set([...box.querySelectorAll("input:checked")].map(i => i.value));
  const options = APPS.map(a => ({ id: a.id, label: `${a.icon} ${a.name[LANG]}` }));
  options.push({ id: "custom", label: "🛠️ " + t("form.custom") });

  box.innerHTML = options.map(o => `
    <label class="check">
      <input type="checkbox" name="interest" value="${o.id}" ${checked.has(o.id) ? "checked" : ""}>
      <span>${o.label}</span>
    </label>`).join("");
}

function interestLabel(id) {
  if (id === "custom") return t("form.custom");
  const app = APPS.find(a => a.id === id);
  return app ? app.name[LANG] : id;
}

/* ---------- Enlaces rápidos ---------- */
function smsLink(body) {
  // iPhone usa "&body=", Android usa "?body="
  const sep = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent) ? "&" : "?";
  return `sms:+${CONFIG.phoneDigits}${sep}body=${encodeURIComponent(body)}`;
}

function refreshContactLinks() {
  document.querySelectorAll(".js-phone").forEach(el => el.textContent = CONFIG.phoneDisplay);
  document.querySelectorAll(".js-email").forEach(el => el.textContent = CONFIG.email);
  document.querySelectorAll(".js-location").forEach(el => el.textContent = CONFIG.location[LANG]);

  document.getElementById("qCall").href = `tel:+${CONFIG.phoneDigits}`;
  document.getElementById("qText").href = smsLink(t("contact.smsBody"));
  document.getElementById("qMail").href =
    `mailto:${CONFIG.email}?subject=${encodeURIComponent(t("form.subject") + " – " + CONFIG.companyName)}`;

  const wa = document.getElementById("qWa");
  wa.href = `https://wa.me/${CONFIG.phoneDigits}?text=${encodeURIComponent(t("contact.smsBody"))}`;
  wa.style.display = CONFIG.showWhatsApp ? "" : "none";
}

/* ---------- Mensaje del formulario ---------- */
function showFormMsg(text, kind) {
  const el = document.getElementById("formMsg");
  el.textContent = text;
  el.className = "form-msg " + (kind || "");
}

function buildMessageText(d) {
  const es = LANG === "es";
  const methodNames = { email: t("form.mEmail"), call: t("form.mCall"), text: t("form.mText") };
  return [
    `${es ? "Nombre" : "Name"}: ${d.name}`,
    d.business ? `${es ? "Negocio" : "Business"}: ${d.business}` : "",
    d.email ? `Email: ${d.email}` : "",
    d.phone ? `${es ? "Teléfono" : "Phone"}: ${d.phone}` : "",
    `${es ? "Le interesa" : "Interested in"}: ${d.interests.map(interestLabel).join(", ")}`,
    `${es ? "Prefiere contacto por" : "Preferred contact"}: ${methodNames[d.method] || d.method}`,
    `${es ? "Idioma" : "Language"}: ${es ? "Español" : "English"}`,
    "",
    d.message || ""
  ].filter((line, i) => line !== "" || i === 7).join("\n");
}

/* ---------- Enviar ---------- */
async function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const fd = new FormData(form);

  if (fd.get("_gotcha")) return; // spam

  const d = {
    name: (fd.get("name") || "").trim(),
    business: (fd.get("business") || "").trim(),
    email: (fd.get("email") || "").trim(),
    phone: (fd.get("phone") || "").trim(),
    method: fd.get("method") || "email",
    message: (fd.get("message") || "").trim(),
    interests: fd.getAll("interest")
  };

  if (!d.name) { showFormMsg(t("form.needName"), "err"); form.name.focus(); return; }
  if (!d.email && !d.phone) { showFormMsg(t("form.needContact"), "err"); form.email.focus(); return; }
  if (!d.interests.length) { showFormMsg(t("form.needInterest"), "err"); return; }

  const subject = `${t("form.subject")} – ${d.interests.map(interestLabel).join(", ")}`;
  const body = buildMessageText(d);

  // Sin Formspree: abre la app de correo de la persona con todo escrito
  if (!CONFIG.formspreeId) {
    window.location.href =
      `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showFormMsg(t("form.okMail"), "ok");
    return;
  }

  // Con Formspree: se manda directo a tu correo
  const btn = document.getElementById("sendBtn");
  btn.disabled = true;
  btn.textContent = t("form.sending");
  try {
    const res = await fetch(`https://formspree.io/f/${CONFIG.formspreeId}`, {
      method: "POST",
      headers: { "Accept": "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        _subject: subject,
        name: d.name,
        business: d.business,
        email: d.email,
        phone: d.phone,
        interested_in: d.interests.map(interestLabel).join(", "),
        preferred_contact: d.method,
        language: LANG,
        message: body
      })
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    form.reset();
    renderInterestChecks();
    showFormMsg(t("form.ok"), "ok");
  } catch (err) {
    showFormMsg(t("form.err"), "err");
  } finally {
    btn.disabled = false;
    btn.textContent = t("form.send");
  }
}

/* ---------- Botón "Me interesa esta aplicación" marca la casilla ---------- */
function preselectInterest(id) {
  const box = document.getElementById("interestChecks");
  const input = box.querySelector(`input[value="${id}"]`);
  if (input) input.checked = true;
}

document.addEventListener("DOMContentLoaded", () => {
  renderInterestChecks();
  refreshContactLinks();
  document.getElementById("contactForm").addEventListener("submit", handleSubmit);
  document.getElementById("appList").addEventListener("click", e => {
    const a = e.target.closest("[data-interest]");
    if (a) preselectInterest(a.dataset.interest);
  });
});