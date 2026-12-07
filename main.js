/* ==========================================================================
   MAIN.JS — Utilitaires globaux, Icônes Lucide SVG, Fusion config + localStorage
   ========================================================================== */

(function () {
  "use strict";

  const isSubPage = window.location.pathname.replace(/\\/g, "/").includes("/pages/");
  const rootPrefix = isSubPage ? "../" : "";

  const ADMIN_STORAGE_KEY = "cherif_rami_portfolio_admin_v1";

  const LUCIDE_ICONS = {
    network: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="16" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="9" y="2" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/><path d="M12 12V8"/></svg>',
    cpu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/></svg>',
    server: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>',
    layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    shield: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>',
    wrench: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    terminal: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>'
  };

  function getIcon(name) {
    return LUCIDE_ICONS[name] || LUCIDE_ICONS.terminal;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    let toast = document.getElementById("portfolio-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "portfolio-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function getAdminOverrides() {
    try {
      return JSON.parse(localStorage.getItem(ADMIN_STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  }

  function saveAdminOverrides(data) {
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(data));
  }

  /* Fusionne PORTFOLIO_CONFIG avec les modifications locales de l'admin */
  function getEffectiveConfig() {
    const base = window.PORTFOLIO_CONFIG;
    if (!base) return null;
    const overrides = getAdminOverrides();

    const merged = {
      ...base,
      profil: { ...base.profil, ...(overrides.profil || {}) },
      stage1: {
        ...base.stage1,
        entreprise: { ...base.stage1.entreprise, ...(overrides.stage1Entreprise || {}) },
        fiches: [...base.stage1.fiches, ...(overrides.customFiches?.stage1 || [])]
      },
      stage2: {
        ...base.stage2,
        entreprise: { ...base.stage2.entreprise, ...(overrides.stage2Entreprise || {}) },
        fiches: [...base.stage2.fiches, ...(overrides.customFiches?.stage2 || [])]
      },
      projets: [...base.projets, ...(overrides.customFiches?.projets || [])]
    };

    // Applique les captures ajoutées localement à n'importe quelle fiche
    const extraCaptures = overrides.extraCaptures || {};
    const attachCaptures = (f) => {
      if (extraCaptures[f.id] && extraCaptures[f.id].length) {
        return { ...f, captures: [...(f.captures || []), ...extraCaptures[f.id]] };
      }
      return f;
    };
    merged.stage1.fiches = merged.stage1.fiches.map(attachCaptures);
    merged.stage2.fiches = merged.stage2.fiches.map(attachCaptures);
    merged.projets = merged.projets.map(attachCaptures);

    return merged;
  }

  function normalizeAssetPath(src) {
    if (!src) return "";
    if (src.startsWith("data:") || src.startsWith("http://") || src.startsWith("https://")) return src;
    if (isSubPage) {
      return src.startsWith("../") ? src : "../" + src;
    }
    return src.replace(/^\.\.\//, "");
  }

  function bindProfileData() {
    const cfg = getEffectiveConfig();
    if (!cfg || !cfg.profil) return;
    const p = cfg.profil;

    document.querySelectorAll("[data-profile]").forEach((el) => {
      const key = el.getAttribute("data-profile");
      if (el.tagName === "IMG") {
        if (p[key]) el.src = normalizeAssetPath(p[key]);
      } else if (el.tagName === "A") {
        if (key === "email") {
          el.href = `mailto:${p.email}`;
          el.textContent = p.email;
        } else if (key === "tel") {
          el.href = `tel:${p.telephone.replace(/\s+/g, "")}`;
          el.textContent = p.telephone;
        } else if (key === "linkedin") {
          if (p.linkedin && p.linkedin.startsWith("http")) {
            el.href = p.linkedin;
            el.textContent = p.linkedinLabel || p.linkedin;
          } else {
            el.removeAttribute("href");
            el.textContent = p.linkedinLabel || "Profil LinkedIn à compléter";
          }
        } else if (key === "cvUrl") {
          el.href = normalizeAssetPath(p.cvUrl);
        }
      } else if (p[key] !== undefined) {
        el.textContent = p[key];
      }
    });
  }

  window.PortfolioUtils = {
    rootPrefix,
    isSubPage,
    ADMIN_STORAGE_KEY,
    getIcon,
    escapeHtml,
    showToast,
    getAdminOverrides,
    saveAdminOverrides,
    getEffectiveConfig,
    normalizeAssetPath,
    bindProfileData
  };

  document.addEventListener("DOMContentLoaded", bindProfileData);
})();
