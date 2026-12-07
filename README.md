# Portfolio BTS SIO SISR — CHERIF RAMI

Portfolio web professionnel développé en **HTML5, CSS3 et JavaScript moderne** pour la présentation de l'épreuve **E5** du **BTS SIO option SISR** (*Solutions d'Infrastructure, Systèmes et Réseaux*) — **INGETIS Paris (2024–2026)**.

## Architecture du projet

```text
portfolio-bts-sio-sisr/
├── index.html                   # Page d'accueil (Hero, terminal animé, domaines, timeline)
├── pages/
│   ├── apropos.html             # Présentation, formation, qualités et langues
│   ├── parcours.html            # Parcours scolaire, stages BEA, projets & expériences complémentaires
│   ├── competences.html         # 7 pôles de compétences avec niveaux modifiables
│   ├── stage1.html              # Stage 1 BEA (Service Télécommunications — 3 fiches)
│   ├── stage2.html              # Stage 2 BEA (Infrastructures Cisco & sécurité — 5 fiches)
│   ├── projets.html             # Projets techniques (WireGuard, SSH, Packet Tracer)
│   ├── technologies.html        # Galerie des 12 technologies réellement utilisées
│   ├── veille.html              # Veille technologique (8 thèmes + ajout d'articles)
│   ├── synthese.html            # Tableau interactif E5 (B1.1 à B1.6)
│   └── contact.html             # CV, coordonnées, expériences complémentaires & contact
├── css/
│   ├── style.css                # Design system Dark Cyber / Glassmorphism
│   ├── animations.css           # Transitions, révélations au scroll, curseur
│   ├── responsive.css           # Breakpoints tablette & smartphone
│   └── print.css                # Version imprimable / Export PDF adaptée au jury E5
├── js/
│   ├── config.js                # Données centralisées de Cherif Rami
│   ├── main.js                  # Utilitaires, icônes Lucide SVG, fusion config/localStorage
│   ├── navigation.js            # Menu fixe, sous-menu Expériences, menu mobile, PDF, retour haut
│   ├── animations.js            # Grille canvas, écriture Hero, terminal, compteurs animés
│   ├── fiches.js                # Modales fiches, recherche, filtres, lightbox, veille, E5
│   └── admin.js                 # Interface d'administration locale (localStorage + JSON)
├── assets/
│   ├── cv/
│   │   └── cv-cherif-rami.html  # CV complet prêt à imprimer / enregistrer en PDF
│   ├── images/                  # Avatar & schémas techniques SVG (Routeur Cisco, WireGuard, Packet Tracer)
│   ├── logos/                   # 12 logos vectoriels locaux
│   └── captures/                # Emplacements de captures d'écran à compléter
└── README.md
```

## Comment lancer le site

- **Ouverture locale directe (sans serveur externe)** : double-cliquez sur `index.html` pour l'ouvrir dans Google Chrome, Mozilla Firefox ou Microsoft Edge.
- **Via un serveur local** : utilisez VS Code (*Live Server*) ou un serveur HTTP local pointant vers le dossier du projet.

## Comment modifier et personnaliser les contenus

### Option 1 — Sans toucher au code (Admin Local)
1. Cliquez sur le bouton **`Admin Local`** dans la barre de navigation.
2. Vous pouvez :
   - Renseigner votre lien **LinkedIn** et les **dates exactes** de vos stages à la BEA.
   - Ajouter de nouvelles **fiches techniques** (Stage 1, Stage 2 ou Projets).
   - Importer des **captures d'écran** (image locale ou chemin relatif) et les associer à une fiche.
   - Exporter une sauvegarde JSON de vos modifications.

> **Limites du stockage local (`localStorage`)** : les modifications effectuées via `Admin Local` sont stockées uniquement dans le navigateur de l'ordinateur utilisé (capacité ~5 Mo). Elles ne sont pas synchronisées sur d'autres machines et disparaissent si le cache/stockage du navigateur est vidé. Pour les rendre permanentes et portables, exportez le JSON ou reportez vos textes et captures dans `js/config.js` et `assets/captures/`.

### Option 2 — Directement dans les fichiers
- Modifiez [`js/config.js`](js/config.js) pour mettre à jour définitivement vos dates de stage, résultats, liens LinkedIn, articles de veille ou niveaux de mobilisation E5.
- Déposez vos captures réelles (anonymisées, sans aucune donnée confidentielle de la BEA) dans `assets/captures/`.

## Informations restant à compléter par Cherif Rami
- Lien complet de votre profil **LinkedIn** (`js/config.js` ou `Admin Local`).
- **Dates exactes** du Stage 1 et du Stage 2 à la BEA.
- Vos véritables **captures d'écran** (Packet Tracer, CLI Cisco IOS anonymisée, WireGuard `wg show`, configuration SSH) dans `assets/captures/`.
- Vos **articles réels de veille technologique** (via `pages/veille.html`) et d'éventuelles preuves complémentaires pour **B1.3** et **B1.4** dans le tableau de synthèse E5.
