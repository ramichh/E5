/* ==========================================================================
   ADMIN.JS — Interface d'administration locale (sans toucher au code)
   Stockage dans localStorage avec explication transparente des limites,
   ajout de fiches, ajout de captures d'écran et export/import JSON.
   ========================================================================== */

(function () {
  "use strict";

  function openPanel() {
    const U = window.PortfolioUtils;
    const F = window.PortfolioFiches;
    if (!U || !F) return;

    const c = U.getEffectiveConfig();
    const esc = U.escapeHtml;
    const allFiches = [
      ...c.stage1.fiches.map((f) => ({ id: f.id, label: `[Stage 1] ${f.titre}` })),
      ...c.stage2.fiches.map((f) => ({ id: f.id, label: `[Stage 2] ${f.titre}` })),
      ...c.projets.map((f) => ({ id: f.id, label: `[Projet] ${f.titre}` }))
    ];

    F.openModal(`
      <div class="modal-header">
        <div>
          <span class="badge badge-cyan">Administration Locale</span>
          <h2 style="margin-top:8px;">Personnaliser le portfolio sans modifier le code</h2>
        </div>
        <button type="button" class="modal-close" data-close-modal aria-label="Fermer">&times;</button>
      </div>

      <div class="info-banner" style="margin-bottom:18px;">
        <span>💾</span>
        <div>
          <strong>Fonctionnement et limites du stockage local (<code>localStorage</code>) :</strong>
          Vos modifications sont enregistrées uniquement dans <strong>ce navigateur sur cet ordinateur</strong> (quota limité à ~5 Mo ; elles ne sont pas visibles depuis un autre appareil ni partagées sur un serveur, et seront effacées si vous videz les données du navigateur). Utilisez le bouton <strong>Exporter JSON</strong> ci-dessous pour conserver une sauvegarde durable.
        </div>
      </div>

      <div class="filter-bar" id="admin-tabs">
        <button type="button" class="filter-btn active" data-admin-tab="tab-profil">Profil &amp; Dates BEA</button>
        <button type="button" class="filter-btn" data-admin-tab="tab-fiche">Ajouter une fiche</button>
        <button type="button" class="filter-btn" data-admin-tab="tab-capture">Ajouter une capture</button>
        <button type="button" class="filter-btn" data-admin-tab="tab-backup">Export &amp; Réinitialisation</button>
      </div>

      <!-- TAB 1 : PROFIL & DATES -->
      <form id="admin-form-profil" class="form-grid" data-admin-pane="tab-profil">
        <div class="form-group">
          <label for="adm-linkedin">Lien complet LinkedIn</label>
          <input type="url" id="adm-linkedin" class="form-control" value="${esc(c.profil.linkedin || "")}" placeholder="https://www.linkedin.com/in/votre-profil">
        </div>
        <div class="form-group">
          <label for="adm-linkedin-label">Libellé LinkedIn affiché</label>
          <input type="text" id="adm-linkedin-label" class="form-control" value="${esc(c.profil.linkedinLabel || "")}">
        </div>
        <div class="form-group">
          <label for="adm-s1-date">Dates exactes Stage 1 — BEA</label>
          <input type="text" id="adm-s1-date" class="form-control" value="${esc(c.stage1.entreprise.periode || "")}">
        </div>
        <div class="form-group">
          <label for="adm-s2-date">Dates exactes Stage 2 — BEA</label>
          <input type="text" id="adm-s2-date" class="form-control" value="${esc(c.stage2.entreprise.periode || "")}">
        </div>
        <div class="form-group full">
          <label for="adm-pres">Présentation professionnelle</label>
          <textarea id="adm-pres" class="form-control">${esc(c.profil.presentation || "")}</textarea>
        </div>
        <div class="form-group full" style="display:flex;justify-content:flex-end;">
          <button type="submit" class="btn btn-primary">Enregistrer les informations</button>
        </div>
      </form>

      <!-- TAB 2 : AJOUTER UNE FICHE -->
      <form id="admin-form-fiche" class="form-grid" data-admin-pane="tab-fiche" style="display:none;">
        <div class="form-group">
          <label for="adm-f-section">Section cible</label>
          <select id="adm-f-section" class="form-control">
            <option value="stage1">Stage 1 — BEA</option>
            <option value="stage2">Stage 2 — BEA</option>
            <option value="projets">Projets techniques</option>
          </select>
        </div>
        <div class="form-group">
          <label for="adm-f-titre">Titre de la fiche</label>
          <input type="text" id="adm-f-titre" class="form-control" placeholder="Ex : Configuration VLAN avancée..." required>
        </div>
        <div class="form-group">
          <label for="adm-f-tech">Technologies (séparées par des virgules)</label>
          <input type="text" id="adm-f-tech" class="form-control" placeholder="Cisco, VLAN, Debian">
        </div>
        <div class="form-group">
          <label for="adm-f-env">Environnement technique</label>
          <input type="text" id="adm-f-env" class="form-control" placeholder="Ex : Debian / VirtualBox">
        </div>
        <div class="form-group full">
          <label for="adm-f-ctx">Contexte</label>
          <textarea id="adm-f-ctx" class="form-control" required></textarea>
        </div>
        <div class="form-group full">
          <label for="adm-f-etapes">Étapes (une par ligne)</label>
          <textarea id="adm-f-etapes" class="form-control" placeholder="Étape 1&#10;Étape 2&#10;Étape 3"></textarea>
        </div>
        <div class="form-group full">
          <label for="adm-f-res">Résultats obtenus</label>
          <textarea id="adm-f-res" class="form-control"></textarea>
        </div>
        <div class="form-group full" style="display:flex;justify-content:flex-end;">
          <button type="submit" class="btn btn-primary">Ajouter cette fiche</button>
        </div>
      </form>

      <!-- TAB 3 : AJOUTER UNE CAPTURE -->
      <form id="admin-form-capture" class="form-grid" data-admin-pane="tab-capture" style="display:none;">
        <div class="form-group full">
          <label for="adm-c-fiche">Fiche associée</label>
          <select id="adm-c-fiche" class="form-control">
            ${allFiches.map((f) => `<option value="${esc(f.id)}">${esc(f.label)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label for="adm-c-file">Importer une image depuis l'ordinateur (PNG/JPG)</label>
          <input type="file" id="adm-c-file" class="form-control" accept="image/*">
        </div>
        <div class="form-group">
          <label for="adm-c-url">Ou chemin relatif (ex : ../assets/captures/ma-capture.png)</label>
          <input type="text" id="adm-c-url" class="form-control" placeholder="../assets/captures/...">
        </div>
        <div class="form-group full">
          <label for="adm-c-legende">Légende de la capture</label>
          <input type="text" id="adm-c-legende" class="form-control" placeholder="Ex : Topologie Packet Tracer validée" required>
        </div>
        <div class="form-group full" style="display:flex;justify-content:flex-end;">
          <button type="submit" class="btn btn-primary">Associer la capture à la fiche</button>
        </div>
      </form>

      <!-- TAB 4 : EXPORT & RESET -->
      <div data-admin-pane="tab-backup" style="display:none;">
        <div class="fiche-block" style="margin-bottom:16px;">
          <h4>Sauvegarde &amp; Restauration</h4>
          <p style="margin-bottom:14px;">Exportez toutes vos modifications locales (profil, dates, nouvelles fiches, captures, niveaux et veille) au format JSON, ou réinitialisez le stockage local.</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <button type="button" class="btn btn-sm btn-primary" id="adm-btn-export">Exporter toutes mes données (JSON)</button>
            <button type="button" class="btn btn-sm btn-violet" id="adm-btn-reset">Réinitialiser les modifications locales</button>
          </div>
        </div>
      </div>
    `);

    const dialog = document.getElementById("global-modal-dialog");

    // Gestion onglets
    dialog.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-admin-tab");
        dialog.querySelectorAll("[data-admin-tab]").forEach((b) => b.classList.toggle("active", b === btn));
        dialog.querySelectorAll("[data-admin-pane]").forEach((p) => {
          p.style.display = p.getAttribute("data-admin-pane") === target ? "" : "none";
        });
      });
    });

    // Save Profil
    dialog.querySelector("#admin-form-profil")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const ov = U.getAdminOverrides();
      ov.profil = {
        ...(ov.profil || {}),
        linkedin: document.getElementById("adm-linkedin").value.trim(),
        linkedinLabel: document.getElementById("adm-linkedin-label").value.trim() || "Profil LinkedIn",
        presentation: document.getElementById("adm-pres").value.trim()
      };
      ov.stage1Entreprise = { ...(ov.stage1Entreprise || {}), periode: document.getElementById("adm-s1-date").value.trim() };
      ov.stage2Entreprise = { ...(ov.stage2Entreprise || {}), periode: document.getElementById("adm-s2-date").value.trim() };
      U.saveAdminOverrides(ov);
      U.bindProfileData();
      F.refreshCurrentPage();
      U.showToast("Profil et dates enregistrés localement !");
      F.closeModal();
    });

    // Add Fiche
    dialog.querySelector("#admin-form-fiche")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const sec = document.getElementById("adm-f-section").value;
      const titre = document.getElementById("adm-f-titre").value.trim();
      const ctx = document.getElementById("adm-f-ctx").value.trim();
      if (!titre || !ctx) { U.showToast("Titre et contexte obligatoires."); return; }

      const techs = document.getElementById("adm-f-tech").value.split(",").map((s) => s.trim()).filter(Boolean);
      const etapes = document.getElementById("adm-f-etapes").value.split("\n").map((s) => s.trim()).filter(Boolean);
      const newFiche = {
        id: `custom-${sec}-${Date.now()}`,
        categorie: sec === "stage1" ? "Stage 1 — BEA" : sec === "stage2" ? "Stage 2 — BEA" : "Projet technique",
        numero: "FICHE AJOUTÉE LOCALEMENT",
        titre,
        technologies: techs.length ? techs : ["SISR"],
        resumeActions: etapes.slice(0, 4),
        contexte: ctx,
        besoin: "À compléter",
        objectifs: ["Objectif défini localement"],
        environnement: document.getElementById("adm-f-env").value.trim() || "À préciser",
        materiel: "À préciser",
        logiciels: techs.join(", ") || "À préciser",
        etapes: etapes.length ? etapes : ["Étape à détailler"],
        tests: "À compléter",
        resultats: document.getElementById("adm-f-res").value.trim() || "À compléter",
        difficultes: "À compléter",
        solutions: "À compléter",
        competencesBts: ["B1.1 — Gérer le patrimoine informatique"],
        captures: [],
        estPersonnalisee: true
      };

      const ov = U.getAdminOverrides();
      ov.customFiches = ov.customFiches || { stage1: [], stage2: [], projets: [] };
      ov.customFiches[sec] = ov.customFiches[sec] || [];
      ov.customFiches[sec].push(newFiche);
      U.saveAdminOverrides(ov);
      F.refreshCurrentPage();
      U.showToast("Nouvelle fiche ajoutée !");
      F.closeModal();
    });

    // Add Capture
    dialog.querySelector("#admin-form-capture")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const ficheId = document.getElementById("adm-c-fiche").value;
      const legende = document.getElementById("adm-c-legende").value.trim();
      const fileInput = document.getElementById("adm-c-file");
      const urlInput = document.getElementById("adm-c-url").value.trim();

      const commitCapture = (src) => {
        const ov = U.getAdminOverrides();
        ov.extraCaptures = ov.extraCaptures || {};
        ov.extraCaptures[ficheId] = ov.extraCaptures[ficheId] || [];
        ov.extraCaptures[ficheId].push({ src, legende });
        try {
          U.saveAdminOverrides(ov);
          F.refreshCurrentPage();
          U.showToast("Capture associée à la fiche !");
          F.closeModal();
        } catch {
          U.showToast("Image trop volumineuse pour localStorage (utilisez un fichier dans assets/captures/).");
        }
      };

      if (fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = () => commitCapture(reader.result);
        reader.readAsDataURL(fileInput.files[0]);
      } else if (urlInput) {
        commitCapture(urlInput);
      } else {
        U.showToast("Sélectionnez une image ou indiquez un chemin.");
      }
    });

    // Export / Reset
    dialog.querySelector("#adm-btn-export")?.addEventListener("click", () => {
      const payload = {
        adminOverrides: U.getAdminOverrides(),
        skills: JSON.parse(localStorage.getItem("cherif_rami_skills_v2") || "{}"),
        veille: JSON.parse(localStorage.getItem("cherif_rami_veille_v2") || "[]")
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "sauvegarde-portfolio-cherif-rami.json";
      a.click();
      URL.revokeObjectURL(url);
      U.showToast("Sauvegarde JSON exportée !");
    });

    dialog.querySelector("#adm-btn-reset")?.addEventListener("click", () => {
      localStorage.removeItem(U.ADMIN_STORAGE_KEY);
      localStorage.removeItem("cherif_rami_skills_v2");
      localStorage.removeItem("cherif_rami_veille_v2");
      U.bindProfileData();
      F.refreshCurrentPage();
      U.showToast("Toutes les modifications locales ont été réinitialisées.");
      F.closeModal();
    });
  }

  window.PortfolioAdmin = { openPanel };
})();
