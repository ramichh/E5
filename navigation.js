/* ==========================================================================
   NAVIGATION.JS — Menu fixe interactif (avec sous-menu Expériences),
   Menu mobile responsive, Indicateur actif, Bouton PDF & Retour en haut.
   ========================================================================== */

(function () {
  "use strict";

  function getUtils() {
    return window.PortfolioUtils || { rootPrefix: "", escapeHtml: (s) => s, getEffectiveConfig: () => window.PORTFOLIO_CONFIG };
  }

  const EXPERIENCE_PAGES = ["parcours", "stage1", "stage2"];

  function getCurrentPageId() {
    return document.body.getAttribute("data-page") || "accueil";
  }

  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const { rootPrefix } = getUtils();
    const activeId = getCurrentPageId();
    const isExpActive = EXPERIENCE_PAGES.includes(activeId);

    header.innerHTML = `
      <div class="nav-inner">
        <a href="${rootPrefix}index.html" class="brand" aria-label="Accueil Portfolio Cherif Rami">
          <span class="brand-mark">&gt;_</span>
          <span>
            CHERIF RAMI
            <span class="brand-sub">BTS SIO • OPTION SISR</span>
          </span>
        </a>

        <nav aria-label="Navigation principale">
          <ul class="nav-links" id="nav-links">
            <li><a href="${rootPrefix}index.html" class="${activeId === "accueil" ? "active" : ""}">Accueil</a></li>
            <li><a href="${rootPrefix}pages/apropos.html" class="${activeId === "apropos" ? "active" : ""}">À propos</a></li>
            <li><a href="${rootPrefix}pages/competences.html" class="${activeId === "competences" ? "active" : ""}">Compétences</a></li>
            <li class="nav-dropdown" id="nav-exp-dropdown">
              <button type="button" class="nav-dropdown-trigger ${isExpActive ? "active" : ""}" aria-expanded="false" aria-controls="exp-submenu">
                Expériences
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <ul class="nav-dropdown-menu" id="exp-submenu">
                <li><a href="${rootPrefix}pages/parcours.html" class="${activeId === "parcours" ? "active" : ""}">Parcours scolaire &amp; pro</a></li>
                <li><a href="${rootPrefix}pages/stage1.html" class="${activeId === "stage1" ? "active" : ""}">Stage 1 — BEA</a></li>
                <li><a href="${rootPrefix}pages/stage2.html" class="${activeId === "stage2" ? "active" : ""}">Stage 2 — BEA</a></li>
              </ul>
            </li>
            <li><a href="${rootPrefix}pages/projets.html" class="${activeId === "projets" ? "active" : ""}">Projets</a></li>
            <li><a href="${rootPrefix}pages/technologies.html" class="${activeId === "technologies" ? "active" : ""}">Technologies</a></li>
            <li><a href="${rootPrefix}pages/veille.html" class="${activeId === "veille" ? "active" : ""}">Veille</a></li>
            <li><a href="${rootPrefix}pages/synthese.html" class="${activeId === "synthese" ? "active" : ""}">Synthèse E5</a></li>
            <li><a href="${rootPrefix}pages/contact.html" class="${activeId === "contact" ? "active" : ""}">Contact</a></li>
          </ul>
        </nav>

        <div class="nav-actions no-print">
          <button type="button" class="btn-nav-action btn-admin-nav" id="btn-open-admin" title="Modifier les contenus localement">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
            <span>Admin Local</span>
          </button>
          <button type="button" class="btn-nav-action btn-print-nav" id="btn-export-pdf" title="Imprimer ou enregistrer en PDF pour le jury">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
            <span>PDF / Jury</span>
          </button>
          <button type="button" class="nav-toggle" id="nav-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
        </div>
      </div>
    `;

    // Dropdown Expériences (clic sur mobile/desktop + clavier)
    const expDropdown = document.getElementById("nav-exp-dropdown");
    const expTrigger = expDropdown?.querySelector(".nav-dropdown-trigger");
    if (expDropdown && expTrigger) {
      expTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = expDropdown.classList.toggle("open");
        expTrigger.setAttribute("aria-expanded", String(isOpen));
      });
      document.addEventListener("click", (e) => {
        if (!expDropdown.contains(e.target)) {
          expDropdown.classList.remove("open");
          expTrigger.setAttribute("aria-expanded", "false");
        }
      });
    }

    // Menu mobile
    const toggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");
    if (toggle && navLinks) {
      toggle.addEventListener("click", () => {
        const opened = navLinks.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(opened));
      });
      navLinks.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          navLinks.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Bouton PDF / Jury
    const pdfBtn = document.getElementById("btn-export-pdf");
    if (pdfBtn) pdfBtn.addEventListener("click", () => window.print());

    // Bouton Admin Local
    const adminBtn = document.getElementById("btn-open-admin");
    if (adminBtn) {
      adminBtn.addEventListener("click", () => {
        if (window.PortfolioAdmin && window.PortfolioAdmin.openPanel) {
          window.PortfolioAdmin.openPanel();
        }
      });
    }

    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 16);
    }, { passive: true });
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const { rootPrefix, escapeHtml, getEffectiveConfig } = getUtils();
    const cfg = getEffectiveConfig ? getEffectiveConfig() : window.PORTFOLIO_CONFIG;
    const p = cfg?.profil || {};

    footer.innerHTML = `
      <div class="container footer-inner">
        <div>
          <strong class="gradient-text">${escapeHtml(p.nomComplet || "CHERIF RAMI")} — Portfolio BTS SIO SISR</strong>
          <div style="font-size:0.82rem;color:var(--text-muted);margin-top:4px;">
            ${escapeHtml(p.etablissement || "INGETIS Paris")} (${escapeHtml(p.periodeFormation || "2024–2026")}) • ${escapeHtml(p.localisation || "Paris, France")} • ${escapeHtml(p.permis || "Permis B")}
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
          <a href="${rootPrefix}pages/parcours.html" class="badge badge-blue">Parcours</a>
          <a href="${rootPrefix}pages/synthese.html" class="badge badge-cyan">Tableau E5</a>
          <a href="${rootPrefix}pages/contact.html" class="badge badge-violet">CV &amp; Contact</a>
          <button type="button" class="btn btn-sm btn-outline no-print" onclick="window.print()">Exporter en PDF</button>
        </div>
      </div>
    `;
  }

  function renderBackToTop() {
    let btn = document.getElementById("back-to-top");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "back-to-top";
      btn.className = "back-to-top no-print";
      btn.type = "button";
      btn.setAttribute("aria-label", "Retour en haut");
      btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>`;
      document.body.appendChild(btn);
    }

    window.addEventListener("scroll", () => {
      btn.classList.toggle("visible", window.scrollY > 300);
    }, { passive: true });

    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  window.PortfolioNav = { renderHeader, renderFooter };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    renderBackToTop();
  });
})();
