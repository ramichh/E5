/* ==========================================================================
   CONFIG.JS — PORTFOLIO BTS SIO SISR DE CHERIF RAMI
   Données centrales fidèles au parcours réel, sans contenu inventé.
   ========================================================================== */

window.PORTFOLIO_CONFIG = {
  profil: {
    nomComplet: "CHERIF RAMI",
    photo: "assets/images/avatar-cherif-rami.svg",
    formation: "BTS SIO – Option SISR",
    intituleFormation: "Solutions d’Infrastructure, Systèmes et Réseaux",
    etablissement: "INGETIS Paris",
    periodeFormation: "2024–2026",
    localisation: "Paris, France",
    telephone: "+33 7 44 87 79 59",
    email: "cheriframi700@gmail.com",
    linkedin: "",
    linkedinLabel: "Lien LinkedIn à compléter",
    permis: "Permis B",
    cvUrl: "assets/cv/cv-cherif-rami.html",
    presentation:
      "Étudiant en deuxième année de BTS SIO, option SISR, je développe mes compétences en administration systèmes, réseaux et cybersécurité à travers des travaux pratiques et des expériences professionnelles. Je m’intéresse particulièrement aux infrastructures Cisco, à l’administration Linux, à la virtualisation et à la sécurisation des systèmes informatiques. Rigoureux, autonome et curieux, je souhaite continuer à développer mes compétences dans le domaine des systèmes et réseaux."
  },

  parcours: {
    formations: [
      {
        periode: "2024 – 2026",
        titre: "BTS SIO — Option SISR",
        lieu: "INGETIS Paris",
        details: "Solutions d'Infrastructure, Systèmes et Réseaux : réseaux Cisco, administration Linux & Windows, virtualisation VirtualBox, cybersécurité et support informatique."
      },
      {
        periode: "2023 – 2024",
        titre: "Licence Sciences pour l'Ingénieur (1re année)",
        lieu: "Université (À préciser si souhaité)",
        details: "Acquisition de bases scientifiques, logique analytique et méthode de résolution de problèmes techniques."
      },
      {
        periode: "2023",
        titre: "Baccalauréat général — Mention Bien",
        lieu: "Spécialités Mathématiques et SVT",
        details: "Rigueur scientifique, raisonnement logique et capacité d'analyse."
      }
    ],
    qualites: [
      "Autonomie",
      "Rigueur",
      "Esprit d'analyse",
      "Résolution de problèmes",
      "Curiosité technique",
      "Capacité d'adaptation",
      "Travail en équipe"
    ],
    langues: [
      { langue: "Français", niveau: "Courant" },
      { langue: "Anglais", niveau: "C1" },
      { langue: "Kabyle", niveau: "Langue maternelle" },
      { langue: "Arabe", niveau: "Langue maternelle" }
    ],
    experiencesComplementaires: [
      {
        poste: "Employé polyvalent",
        entreprise: "G20",
        periode: "2024 à aujourd’hui",
        missions: [
          "Mise en rayon",
          "Gestion des stocks",
          "Relation client",
          "Organisation des produits",
          "Suivi des approvisionnements"
        ]
      },
      {
        poste: "Employé polyvalent",
        entreprise: "Restauration",
        periode: "2024",
        missions: [
          "Service client",
          "Prise en charge des commandes",
          "Travail en équipe",
          "Gestion du stress",
          "Respect des consignes d’hygiène"
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------------
     7 CATÉGORIES DE COMPÉTENCES TECHNIQUES (Sans faux pourcentages)
     Niveaux qualitatifs modifiables : null (À définir), "Notions",
     "En acquisition", "Pratique régulière", "Maîtrisé"
     ------------------------------------------------------------------------ */
  competencesCategories: [
    {
      id: "reseaux-cisco",
      titre: "1. Réseaux Cisco",
      icone: "network",
      items: [
        { id: "osi", nom: "Modèle OSI", niveau: null, desc: "Compréhension des 7 couches du modèle OSI pour structurer l'analyse des communications." },
        { id: "tcpip", nom: "Modèle TCP/IP", niveau: null, desc: "Fonctionnement des protocoles réseau IP, TCP, UDP et encapsulation des données." },
        { id: "ipv4", nom: "Adressage IPv4", niveau: null, desc: "Attribution d'adresses IPv4, plages privées/publiques et passerelles par défaut." },
        { id: "masques", nom: "Masques de sous-réseau", niveau: null, desc: "Calcul et découpage de sous-réseaux adaptés aux besoins d'une infrastructure." },
        { id: "segmentation", nom: "Segmentation réseau", niveau: null, desc: "Séparation logique des réseaux par services ou usages pour limiter les domaines de diffusion." },
        { id: "vlan", nom: "VLAN", niveau: null, desc: "Création de VLANs, affectation des ports d'accès et interconnexion trunk." },
        { id: "routage", nom: "Routage", niveau: null, desc: "Acheminement du trafic entre différents sous-réseaux et vérification des tables de routage." },
        { id: "switching-ios", nom: "Switching Cisco IOS", niveau: null, desc: "Prise en main de la commutation sous Cisco IOS en ligne de commande." },
        { id: "catalyst", nom: "Configuration de switchs Cisco Catalyst", niveau: null, desc: "Paramétrage de switchs Cisco Catalyst (notamment niveau 3) en environnement d'étude/stage." },
        { id: "routeurs-cisco", nom: "Configuration de routeurs Cisco", niveau: null, desc: "Initialisation et paramétrage des interfaces et routes sur routeurs Cisco." },
        { id: "interfaces", nom: "Configuration des interfaces", niveau: null, desc: "Activation, adressage IP et description des interfaces réseau." },
        { id: "verif-config", nom: "Vérification des configurations", niveau: null, desc: "Contrôle des configurations actives (commandes show) et cohérence des paramètres." },
        { id: "diag-reseau", nom: "Diagnostic réseau", niveau: null, desc: "Identification méthodique des coupures ou erreurs de configuration réseau." },
        { id: "tests-conn", nom: "Tests de connectivité", niveau: null, desc: "Validation des échanges bout-en-bout via ping et commandes de diagnostic." }
      ]
    },
    {
      id: "packet-tracer",
      titre: "2. Cisco Packet Tracer",
      icone: "cpu",
      items: [
        { id: "pt-topologies", nom: "Conception de topologies réseau", niveau: null, desc: "Modélisation complète d'architectures réseau avant déploiement." },
        { id: "pt-postes", nom: "Intégration de postes informatiques", niveau: null, desc: "Ajout et configuration IP des postes clients dans les maquettes." },
        { id: "pt-imprimantes", nom: "Intégration d’imprimantes réseau", niveau: null, desc: "Raccordement et adressage IP des imprimantes partagées sur le réseau." },
        { id: "pt-switchs", nom: "Intégration de switchs", niveau: null, desc: "Interconnexion des équipements terminaux via switchs administrables." },
        { id: "pt-routeurs", nom: "Intégration de routeurs", niveau: null, desc: "Interconnexion de réseaux distincts et passerelles via routeurs Cisco." },
        { id: "pt-orga", nom: "Organisation de l’infrastructure", niveau: null, desc: "Structuration claire des zones, câblages et plans d'adressage." },
        { id: "pt-config", nom: "Configuration des équipements", niveau: null, desc: "Paramétrage CLI et graphique des équipements simulés." },
        { id: "pt-tests", nom: "Tests de communication", niveau: null, desc: "Vérification des paquets en mode simulation et temps réel." }
      ]
    },
    {
      id: "systemes",
      titre: "3. Systèmes",
      icone: "server",
      items: [
        { id: "debian", nom: "Debian Linux", niveau: null, desc: "Installation, configuration réseau et déploiement de services (VPN, SSH) sous Debian." },
        { id: "ubuntu", nom: "Ubuntu Linux", niveau: null, desc: "Utilisation et administration en ligne de commande sur environnement Ubuntu." },
        { id: "admin-linux", nom: "Installation et administration Linux", niveau: null, desc: "Gestion des paquets apt, fichiers de configuration, permissions et journaux." },
        { id: "win10", nom: "Windows 10", niveau: null, desc: "Installation, configuration initiale, pilotes, réseau et maintenance poste." },
        { id: "win11", nom: "Windows 11", niveau: null, desc: "Mise en service et support utilisateurs sur postes Windows 11." },
        { id: "win-server", nom: "Notions Windows Server", niveau: null, desc: "Découverte de l'environnement serveur Microsoft et des notions d'administration." },
        { id: "comptes-users", nom: "Gestion de comptes utilisateurs", niveau: null, desc: "Création, gestion et sécurisation des comptes utilisateurs." },
        { id: "admin-base", nom: "Administration système de base", niveau: null, desc: "Opérations courantes de maintenance, droits et configuration système." },
        { id: "gestion-services", nom: "Gestion des services", niveau: null, desc: "Démarrage, arrêt et vérification d'état des services (systemctl)." }
      ]
    },
    {
      id: "virtualisation",
      titre: "4. Virtualisation",
      icone: "layers",
      items: [
        { id: "vbox", nom: "VirtualBox", niveau: null, desc: "Création d'environnements de laboratoire multi-machines sous VirtualBox." },
        { id: "vbox-vm", nom: "Création de machines virtuelles", niveau: null, desc: "Déploiement de VM adaptées aux tests système et réseau." },
        { id: "vbox-os", nom: "Installation de systèmes", niveau: null, desc: "Installation d'OS Linux (Debian, Ubuntu) et Windows depuis des images ISO." },
        { id: "vbox-net", nom: "Configuration réseau", niveau: null, desc: "Paramétrage des cartes réseau virtuelles (NAT, Accès par pont, Réseau interne)." },
        { id: "vbox-res", nom: "Gestion des ressources virtuelles", niveau: null, desc: "Allocation CPU, RAM, stockage disque virtuel et instantanés (snapshots)." }
      ]
    },
    {
      id: "cybersecurite",
      titre: "5. Cybersécurité",
      icone: "shield",
      items: [
        { id: "wg", nom: "VPN WireGuard", niveau: null, desc: "Mise en place de tunnels chiffrés point-à-point / client-serveur modernes." },
        { id: "wg-srv", nom: "Configuration serveur VPN", niveau: null, desc: "Génération de clés, configuration wg0.conf et gestion des pairs." },
        { id: "iptables", nom: "iptables", niveau: null, desc: "Filtrage de paquets, règles NAT/FORWARD et protection des interfaces réseau." },
        { id: "ip-forward", nom: "IP Forwarding", niveau: null, desc: "Activation du routage noyau Linux pour relayer le trafic VPN autorisé." },
        { id: "ssh-sec", nom: "Sécurisation SSH", niveau: null, desc: "Durcissement du démon OpenSSH (/etc/ssh/sshd_config) contre les accès non autorisés." },
        { id: "ssh-keys", nom: "Authentification par clés SSH", niveau: null, desc: "Génération de paires de clés et désactivation de l'authentification par mot de passe." },
        { id: "ssh-port", nom: "Modification du port SSH", niveau: null, desc: "Changement du port d'écoute par défaut pour réduire le bruit des scans automatisés." },
        { id: "ssh-root", nom: "Désactivation de la connexion root", niveau: null, desc: "Blocage de l'accès direct root via PermitRootLogin no." },
        { id: "phishing", nom: "Sensibilisation au phishing", niveau: null, desc: "Identification des tentatives d'hameçonnage et bonnes pratiques de vigilance." },
        { id: "ransomware", nom: "Ransomware", niveau: null, desc: "Compréhension des vecteurs d'attaque par rançongiciel et mesures préventives." },
        { id: "social-eng", nom: "Ingénierie sociale", niveau: null, desc: "Prévention contre la manipulation visant à obtenir des accès ou informations sensibles." },
        { id: "bonnes-pratiques", nom: "Bonnes pratiques de sécurisation", niveau: null, desc: "Principe du moindre privilège, confidentialité, intégrité et disponibilité." }
      ]
    },
    {
      id: "support",
      titre: "6. Support informatique",
      icone: "wrench",
      items: [
        { id: "sup-postes", nom: "Installation de postes informatiques", niveau: null, desc: "Préparation complète, OS, pilotes et mise en service des postes." },
        { id: "sup-periph", nom: "Configuration de périphériques", niveau: null, desc: "Installation et test des périphériques utilisateurs." },
        { id: "sup-print", nom: "Configuration d’imprimantes réseau", niveau: null, desc: "Installation, paramétrage IP sur poste client et tests d'impression." },
        { id: "sup-assist", nom: "Assistance utilisateurs", niveau: null, desc: "Accueil, écoute et accompagnement des utilisateurs dans la résolution de problèmes." },
        { id: "sup-diag", nom: "Diagnostic de problèmes", niveau: null, desc: "Analyse méthodique des incidents matériels, logiciels ou réseau." },
        { id: "sup-soft", nom: "Installation de logiciels", niveau: null, desc: "Déploiement et vérification des applications nécessaires aux utilisateurs." },
        { id: "sup-maint", nom: "Maintenance informatique", niveau: null, desc: "Entretien préventif et correctif des équipements informatiques." }
      ]
    },
    {
      id: "outils",
      titre: "7. Outils",
      icone: "terminal",
      items: [
        { id: "tool-pt", nom: "Cisco Packet Tracer", niveau: null, desc: "Simulation d'infrastructures et maquettes réseau Cisco." },
        { id: "tool-ios", nom: "Cisco IOS", niveau: null, desc: "Système d'exploitation réseau des switchs et routeurs Cisco." },
        { id: "tool-cli", nom: "Linux Terminal", niveau: null, desc: "Administration système et réseau en ligne de commande Bash." },
        { id: "tool-git", nom: "Git", niveau: null, desc: "Suivi de version des projets, scripts et configurations." },
        { id: "tool-vbox", nom: "VirtualBox", niveau: null, desc: "Hyperviseur de poste utilisé pour les laboratoires virtuels." },
        { id: "tool-wg", nom: "WireGuard", niveau: null, desc: "Outil VPN moderne, léger et performant sous Linux." },
        { id: "tool-ssh", nom: "SSH", niveau: null, desc: "Protocole d'administration distante sécurisée." },
        { id: "tool-ipt", nom: "iptables", niveau: null, desc: "Outil de pare-feu et de translation d'adresses sous Linux." },
        { id: "tool-win", nom: "Windows", niveau: null, desc: "Système d'exploitation client (Windows 10/11) et notions serveur." },
        { id: "tool-office", nom: "Microsoft Office", niveau: null, desc: "Rédaction de documentation, comptes rendus et tableaux de suivi." },
        { id: "tool-gws", nom: "Google Workspace", niveau: null, desc: "Outils collaboratifs de documentation et travail en équipe." }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     STAGE 1 — BANQUE EXTÉRIEURE D'ALGÉRIE (BEA) — SERVICE TÉLÉCOMMUNICATIONS
     ------------------------------------------------------------------------ */
  stage1: {
    titre: "STAGE 1 — BANQUE EXTÉRIEURE D’ALGÉRIE (BEA)",
    sousTitre: "Service Télécommunications • Support et mise en service informatique",
    entreprise: {
      nom: "Banque Extérieure d’Algérie (BEA)",
      service: "Service Télécommunications",
      lieu: "Algérie",
      periode: "À compléter (Dates exactes du stage de 1re année)",
      contexteBancaire:
        "Dans un établissement bancaire tel que la Banque Extérieure d'Algérie (BEA), la fiabilité du système d'information et des télécommunications est critique pour la continuité de service, la rapidité des opérations et la protection des données. Le service Télécommunications participe à la mise à disposition, au raccordement, à la maintenance des équipements informatiques et à l'assistance des utilisateurs.",
      confidentialite:
        "Conformément au secret professionnel et aux règles de sécurité bancaire, aucune adresse IP interne, aucun identifiant, ni aucune information d'architecture confidentielle de la BEA n'est divulgué dans ce portfolio."
    },
    fiches: [
      {
        id: "bea1-f1",
        categorie: "Stage 1 — BEA",
        numero: "FICHE 1 — STAGE 1 BEA",
        titre: "Installation et configuration de postes informatiques",
        technologies: ["Windows 10", "Windows 11", "Support"],
        resumeActions: [
          "Installation du système d’exploitation",
          "Configuration initiale",
          "Installation des pilotes",
          "Installation des logiciels",
          "Configuration des périphériques",
          "Tests de fonctionnement"
        ],
        contexte: "Intervention au sein du service Télécommunications de la Banque Extérieure d’Algérie (BEA) dans le cadre de la préparation et de la mise en service de postes informatiques pour les utilisateurs.",
        besoin: "Fournir des postes de travail prêts à l'emploi, stables, correctement configurés et dotés des pilotes et logiciels nécessaires aux tâches quotidiennes.",
        objectifs: [
          "Préparer les postes informatiques",
          "Installer le système d'exploitation",
          "Configurer les équipements et périphériques",
          "Vérifier le bon fonctionnement avant la mise en service"
        ],
        environnement: "Postes de travail professionnels sous environnement Windows au sein d'un environnement bancaire encadré.",
        materiel: "Unités centrales / postes informatiques, écrans, claviers, souris et périphériques associés (détails matériels internes non divulgués).",
        logiciels: "Système d'exploitation Windows, pilotes constructeurs, suite bureautique et logiciels nécessaires aux postes.",
        etapes: [
          "Installation du système d'exploitation Windows sur le poste à préparer.",
          "Réalisation de la configuration initiale (paramètres régionaux, nommage, options système de base).",
          "Installation et vérification des pilotes matériels (réseau, affichage, audio, périphériques).",
          "Installation des logiciels bureautiques et utilitaires requis.",
          "Configuration des périphériques raccordés au poste.",
          "Exécution des tests complets de fonctionnement avant remise."
        ],
        tests: "Vérification du démarrage, reconnaissance de tous les périphériques, accès réseau et lancement des applications installées.",
        resultats: "Postes préparés, vérifiés et opérationnels pour les utilisateurs (métriques quantitatives à compléter si souhaité).",
        difficultes: "Gestion de pilotes manquants ou adaptations nécessaires selon les modèles de postes rencontrés (à préciser selon votre vécu).",
        solutions: "Identification précise du matériel, installation des pilotes adaptés et contrôle systématique après redémarrage.",
        competencesBts: [
          "Installation de systèmes",
          "Configuration de postes",
          "Maintenance informatique",
          "Support utilisateurs",
          "B1.1 — Gérer le patrimoine informatique",
          "B1.5 — Mettre à disposition des utilisateurs un service informatique"
        ],
        captures: [
          { src: "../assets/captures/capture-placeholder-1.svg", legende: "Emplacement capture Stage 1 — Préparation de poste (À compléter hors données confidentielles)" }
        ]
      },
      {
        id: "bea1-f2",
        categorie: "Stage 1 — BEA",
        numero: "FICHE 2 — STAGE 1 BEA",
        titre: "Configuration d’imprimantes réseau",
        technologies: ["Windows", "Réseau", "Support"],
        resumeActions: [
          "Installation des imprimantes",
          "Configuration réseau",
          "Paramétrage des postes",
          "Tests d’impression",
          "Vérification de la communication",
          "Assistance aux utilisateurs"
        ],
        contexte: "Dans le cadre du support de proximité au sein de la BEA, mise en service et raccordement d'imprimantes réseau destinées à être utilisées par les postes du service.",
        besoin: "Permettre aux collaborateurs d'imprimer de façon fiable sur des imprimantes partagées via le réseau local.",
        objectifs: [
          "Installer physiquement et logiquement les imprimantes réseau",
          "Paramétrer les postes clients pour accéder aux imprimantes",
          "Valider la communication réseau et la qualité d'impression"
        ],
        environnement: "Réseau local d'entreprise, postes clients Windows et imprimantes réseau (aucune adresse IP interne divulguée).",
        materiel: "Imprimantes réseau, câblage Ethernet, postes de travail utilisateurs.",
        logiciels: "Pilotes d'impression constructeurs, gestionnaire de périphériques et imprimantes Windows.",
        etapes: [
          "Installation et raccordement de l'imprimante au réseau.",
          "Configuration réseau de l'imprimante selon les paramètres fournis par l'équipe d'encadrement.",
          "Paramétrage de l'imprimante et de ses pilotes sur les postes utilisateurs concernés.",
          "Vérification de la communication entre le poste et l'imprimante.",
          "Réalisation de tests d'impression et accompagnement des utilisateurs."
        ],
        tests: "Test de communication réseau vers l'imprimante et impression d'une page de test depuis les postes configurés.",
        resultats: "Imprimantes fonctionnelles et accessibles depuis les postes paramétrés.",
        difficultes: "Erreur de sélection de pilote ou problème de communication ponctuel entre un poste et l'imprimante (à préciser selon votre vécu).",
        solutions: "Vérification des paramètres réseau, réinstallation du pilote adapté et validation par un nouveau test d'impression.",
        competencesBts: [
          "Configuration d'imprimantes réseau",
          "Configuration de périphériques",
          "Assistance utilisateurs",
          "B1.5 — Mettre à disposition des utilisateurs un service informatique"
        ],
        captures: [
          { src: "../assets/captures/capture-placeholder-1.svg", legende: "Emplacement capture Stage 1 — Configuration imprimante réseau (À compléter)" }
        ]
      },
      {
        id: "bea1-f3",
        categorie: "Stage 1 — BEA",
        numero: "FICHE 3 — STAGE 1 BEA",
        titre: "Assistance utilisateurs",
        technologies: ["Windows", "Support"],
        resumeActions: [
          "Identification des problèmes",
          "Diagnostic",
          "Assistance technique",
          "Résolution des incidents courants",
          "Accompagnement des utilisateurs"
        ],
        contexte: "Participation aux activités d'assistance technique auprès des utilisateurs de la BEA en lien avec le service Télécommunications.",
        besoin: "Répondre rapidement aux dysfonctionnements courants rencontrés par les utilisateurs sur leur poste de travail ou leurs périphériques afin de limiter les interruptions d'activité.",
        objectifs: [
          "Identifier clairement les problèmes signalés",
          "Établir un diagnostic méthodique",
          "Résoudre les incidents courants et accompagner les utilisateurs"
        ],
        environnement: "Postes de travail Windows, périphériques et environnement réseau d'agence/service.",
        materiel: "Postes utilisateurs, périphériques (imprimantes, écrans, connectique).",
        logiciels: "Outils système Windows, gestionnaire de périphériques, utilitaires de diagnostic réseau de base.",
        etapes: [
          "Écoute de l'utilisateur et recueil précis des symptômes constatés.",
          "Identification de l'origine probable du problème (matériel, logiciel, périphérique ou connectivité).",
          "Diagnostic étape par étape sur le poste concerné.",
          "Intervention technique pour résoudre l'incident courant ou transmission au technicien référent si escalade nécessaire.",
          "Accompagnement et vérification de la reprise d'activité avec l'utilisateur."
        ],
        tests: "Validation directe avec l'utilisateur que le problème signalé est résolu et que l'outil fonctionne normalement.",
        resultats: "Incidents courants résolus et amélioration de la prise en main par les utilisateurs accompagnés.",
        difficultes: "Description parfois imprécise de l'incident au premier contact ou contrainte de réactivité en environnement bancaire.",
        solutions: "Méthode de questionnement structurée, vérification systématique des branchements/paramètres de base et pédagogie.",
        competencesBts: [
          "Assistance utilisateurs",
          "Diagnostic de problèmes",
          "Maintenance informatique",
          "B1.2 — Répondre aux incidents et aux demandes d’assistance et d’évolution"
        ],
        captures: [
          { src: "../assets/captures/capture-placeholder-1.svg", legende: "Emplacement illustration Stage 1 — Support utilisateurs (À compléter)" }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------------
     STAGE 2 — BANQUE EXTÉRIEURE D'ALGÉRIE (BEA) — INFRASTRUCTURES CISCO
     ------------------------------------------------------------------------ */
  stage2: {
    titre: "STAGE 2 — BANQUE EXTÉRIEURE D’ALGÉRIE (BEA)",
    sousTitre: "Service Télécommunications • Infrastructures réseau Cisco, sécurité et systèmes",
    entreprise: {
      nom: "Banque Extérieure d’Algérie (BEA)",
      service: "Service Télécommunications",
      lieu: "Algérie",
      periode: "À compléter (Dates exactes du stage de 2e année)",
      contexte:
        "Ce deuxième stage au sein du service Télécommunications de la BEA a permis d'approfondir les infrastructures réseau Cisco (maquettage sur Packet Tracer, switchs Cisco Catalyst de niveau 3, routeurs Cisco), la sensibilisation aux principes de cybersécurité bancaire ainsi que des notions de virtualisation et d'administration système de base.",
      confidentialite:
        "Toutes les configurations d'exemple présentées dans ce portfolio sont strictement pédagogiques. Aucune information confidentielle, topologie réelle de production ou donnée sensible de la BEA n'est exposée."
    },
    fiches: [
      {
        id: "bea2-f1",
        categorie: "Stage 2 — BEA",
        numero: "FICHE 1 — STAGE 2 BEA",
        titre: "Conception d’une infrastructure réseau avec Cisco Packet Tracer",
        technologies: ["Cisco Packet Tracer", "Cisco", "VLAN", "Routage"],
        resumeActions: [
          "Analyse des besoins",
          "Conception de la topologie",
          "Organisation des équipements",
          "Plan d’adressage",
          "Segmentation réseau",
          "Configuration & Tests de communication"
        ],
        contexte: "Conception d'une maquette réseau complète représentant l'organisation logique d'une agence bancaire à l'aide de Cisco Packet Tracer, afin de simuler et valider les échanges avant toute mise en œuvre.",
        besoin: "Modéliser une infrastructure segmentée reliant postes clients, imprimantes réseau, switchs, routeurs et équipements d'interconnexion tout en isolant les flux.",
        objectifs: [
          "Analyser les besoins en connectivité et segmentation de la maquette",
          "Concevoir une topologie claire et hiérarchisée sur Packet Tracer",
          "Élaborer un plan d'adressage IPv4 et segmenter le réseau par VLAN",
          "Configurer les équipements et valider la communication"
        ],
        environnement: "Simulateur réseau Cisco Packet Tracer sur poste d'étude.",
        materiel: "Équipements simulés : ordinateurs, switchs, routeurs, imprimantes réseau, équipements d'interconnexion.",
        logiciels: "Cisco Packet Tracer, Cisco IOS (simulé).",
        etapes: [
          "Analyse des besoins : recensement des postes, imprimantes et zones réseau à séparer.",
          "Conception de la topologie logique et placement des équipements d'interconnexion.",
          "Organisation structurée du câblage et définition du plan d'adressage IPv4 (masques adaptés).",
          "Mise en place de la segmentation réseau par VLANs selon les groupes d'équipements.",
          "Configuration des switchs, routeurs, postes et imprimantes réseau dans la maquette.",
          "Tests complets de communication (ping, simulation de paquets) entre équipements autorisés."
        ],
        tests: "Tests ping et mode simulation dans Cisco Packet Tracer pour vérifier le cheminement des trames et paquets.",
        resultats: "Maquette réseau complète et fonctionnelle validant la segmentation et les communications inter-équipements.",
        difficultes: "Erreurs ponctuelles de passerelle par défaut ou d'affectation de VLAN lors de la mise en place initiale.",
        solutions: "Contrôle méthodique du plan d'adressage, vérification des interfaces et tests progressifs segment par segment.",
        competencesBts: [
          "Conception de topologies réseau",
          "Adressage IPv4 & Segmentation réseau",
          "Tests de communication",
          "B1.1 — Gérer le patrimoine informatique",
          "B1.4 — Travailler en mode projet"
        ],
        illustration: "../assets/images/packet-tracer-topology.svg",
        captures: [
          { src: "../assets/captures/capture-placeholder-2.svg", legende: "Grande capture Cisco Packet Tracer — Topologie complète de la maquette (À ajouter)" }
        ]
      },
      {
        id: "bea2-f2",
        categorie: "Stage 2 — BEA",
        numero: "FICHE 2 — STAGE 2 BEA",
        titre: "Configuration de switchs Cisco Catalyst",
        technologies: ["Cisco Catalyst", "Cisco IOS", "VLAN"],
        resumeActions: [
          "Découverte de Cisco IOS",
          "Accès à l’interface de configuration",
          "Configuration des interfaces",
          "Création et gestion des VLAN",
          "Vérification & Tests de connectivité"
        ],
        contexte: "Travail réalisé autour de la prise en main et du paramétrage de switchs Cisco Catalyst de niveau 3 dans le cadre de l'apprentissage de l'infrastructure réseau au service Télécommunications.",
        besoin: "Comprendre et appliquer la configuration de base d'un commutateur Cisco Catalyst, la création de VLANs et la vérification de l'état des ports.",
        objectifs: [
          "Découvrir l'environnement Cisco IOS et les modes d'exécution",
          "Accéder à l'interface de configuration du switch",
          "Créer et gérer les VLANs pour segmenter le réseau",
          "Configurer les interfaces, vérifier la configuration et tester la connectivité"
        ],
        environnement: "Switchs Cisco Catalyst de niveau 3 / maquette pédagogique Cisco IOS.",
        materiel: "Switch Cisco Catalyst niveau 3, câble console / poste de configuration.",
        logiciels: "Cisco IOS (CLI).",
        etapes: [
          "Connexion et accès au mode privilégié puis au mode de configuration globale sous Cisco IOS.",
          "Identification et paramétrage de base de l'équipement (nom d'hôte, interfaces).",
          "Création des VLANs nécessaires à la segmentation logique.",
          "Configuration des interfaces d'accès (affectation aux VLANs) et des liens d'interconnexion.",
          "Vérification des configurations appliquées (show vlan brief, show running-config, show interfaces status).",
          "Réalisation de tests de connectivité entre les équipements raccordés."
        ],
        commandesExempleTitle: "Exemples pédagogiques Cisco IOS (à adapter à la configuration réellement effectuée)",
        commandesExemple: `Switch> enable
Switch# configure terminal
Switch(config)# hostname SW-LAB-01
SW-LAB-01(config)# vlan 10
SW-LAB-01(config-vlan)# name UTILISATEURS
SW-LAB-01(config-vlan)# exit
SW-LAB-01(config)# interface GigabitEthernet0/1
SW-LAB-01(config-if)# switchport mode access
SW-LAB-01(config-if)# switchport access vlan 10
SW-LAB-01(config-if)# no shutdown
SW-LAB-01(config-if)# end
SW-LAB-01# show vlan brief
SW-LAB-01# show interfaces status`,
        tests: "Vérification de l'état up/up des ports, de l'appartenance aux VLANs et tests ping entre postes d'un même segment.",
        resultats: "Acquisition de la logique Cisco IOS sur commutateur Catalyst et maîtrise des vérifications de niveau 2/3.",
        difficultes: "Prise en main initiale de la syntaxe CLI Cisco IOS et distinction entre mode utilisateur, privilégié et configuration.",
        solutions: "Utilisation des commandes d'aide (?) et de vérification (show) à chaque étape du paramétrage.",
        competencesBts: [
          "Switching Cisco IOS",
          "Configuration de switchs Cisco Catalyst",
          "VLAN & Segmentation réseau",
          "B1.1 — Gérer le patrimoine informatique"
        ],
        captures: [
          { src: "../assets/captures/capture-placeholder-3.svg", legende: "Emplacement capture CLI Cisco IOS — Switch Catalyst (À remplacer par capture non confidentielle)" }
        ]
      },
      {
        id: "bea2-f3",
        categorie: "Stage 2 — BEA",
        numero: "FICHE 3 — STAGE 2 BEA",
        titre: "Configuration de routeurs Cisco",
        technologies: ["Cisco", "Cisco IOS", "Routage"],
        resumeActions: [
          "Découverte de Cisco IOS",
          "Configuration des interfaces",
          "Configuration des adresses IP",
          "Configuration du routage",
          "Vérification des routes & Diagnostic"
        ],
        contexte: "Mise en pratique de la configuration de routeurs Cisco pour assurer l'interconnexion de différents segments réseau et le diagnostic des échanges IP.",
        besoin: "Configurer les interfaces d'un routeur Cisco avec des adresses IP valides, activer le routage entre réseaux et contrôler les tables de routage.",
        objectifs: [
          "Configurer les interfaces réseau du routeur sous Cisco IOS",
          "Attribuer les adresses IP et activer les interfaces",
          "Configurer le routage adapté au scénario d'étude (sans protocole non vérifié inventé)",
          "Vérifier les routes, tester la connectivité et diagnostiquer les anomalies"
        ],
        environnement: "Routeurs Cisco / simulation Cisco Packet Tracer.",
        materiel: "Routeur Cisco, câbles réseau / console.",
        logiciels: "Cisco IOS.",
        etapes: [
          "Accès à la CLI Cisco IOS du routeur et passage en mode configuration.",
          "Sélection des interfaces réseau (ex. GigabitEthernet0/0, GigabitEthernet0/1).",
          "Attribution des adresses IPv4 et masques de sous-réseau, puis activation (no shutdown).",
          "Configuration du routage selon l'architecture étudiée (à préciser selon le cas réel).",
          "Vérification de la table de routage (show ip route) et de l'état des interfaces (show ip interface brief).",
          "Tests de connectivité (ping) et diagnostic réseau en cas d'échec."
        ],
        commandesExempleTitle: "Exemples pédagogiques Cisco IOS — Routeur (à adapter selon configuration réelle)",
        commandesExemple: `Router> enable
Router# configure terminal
Router(config)# hostname R1-LAB
R1-LAB(config)# interface GigabitEthernet0/0
R1-LAB(config-if)# ip address 192.168.10.1 255.255.255.0
R1-LAB(config-if)# no shutdown
R1-LAB(config-if)# exit
R1-LAB(config)# end
R1-LAB# show ip interface brief
R1-LAB# show ip route`,
        tests: "Vérification de l'état des interfaces (up/up), présence des réseaux directement connectés ou routés, et tests ping.",
        resultats: "Compréhension claire du paramétrage d'un routeur Cisco et de l'analyse d'une table de routage.",
        difficultes: "Interfaces restant administrativement coupées (administratively down) avant activation ou erreur de masque.",
        solutions: "Contrôle systématique via show ip interface brief et vérification des passerelles côté hôtes.",
        competencesBts: [
          "Configuration de routeurs Cisco",
          "Configuration des interfaces",
          "Routage & Diagnostic réseau",
          "B1.1 — Gérer le patrimoine informatique",
          "B1.2 — Répondre aux incidents et aux demandes d’assistance et d’évolution"
        ],
        illustration: "../assets/images/router-cisco-schema.svg",
        captures: [
          { src: "../assets/captures/capture-placeholder-3.svg", legende: "Emplacement capture configuration routeur Cisco (À compléter)" }
        ]
      },
      {
        id: "bea2-f4",
        categorie: "Stage 2 — BEA",
        numero: "FICHE 4 — STAGE 2 BEA",
        titre: "Découverte de la cybersécurité bancaire",
        technologies: ["Cybersécurité", "Réseau"],
        resumeActions: [
          "Confidentialité, Intégrité, Disponibilité",
          "Sécurité des infrastructures",
          "Protection des équipements",
          "Gestion des accès",
          "Sensibilisation aux risques"
        ],
        contexte: "Sensibilisation et découverte des enjeux de cybersécurité propres au secteur bancaire lors de l'immersion au sein de la Banque Extérieure d'Algérie (BEA), dans le strict respect de la confidentialité.",
        besoin: "Comprendre comment les principes fondamentaux de la sécurité de l'information (triade CIA) s'appliquent aux infrastructures télécoms et aux postes utilisateurs.",
        objectifs: [
          "Assimiler les trois piliers : Confidentialité, Intégrité et Disponibilité",
          "Identifier les mesures de protection des équipements et des accès",
          "Connaître les principaux risques (phishing, ransomware, ingénierie sociale)"
        ],
        environnement: "Cadre organisationnel et technique bancaire (principes généraux uniquement, aucune donnée confidentielle divulguée).",
        materiel: "Équipements réseau, postes de travail et accès contrôlés.",
        logiciels: "Mécanismes de contrôle d'accès et bonnes pratiques d'exploitation.",
        etapes: [
          "Étude des principes de Confidentialité (limiter l'accès aux seules personnes autorisées), d'Intégrité (fiabilité des données) et de Disponibilité (continuité de service).",
          "Observation de l'importance de la protection physique et logique des équipements réseau.",
          "Compréhension de la gestion stricte des accès et de la séparation des rôles.",
          "Sensibilisation aux menaces courantes ciblant les utilisateurs (phishing, ingénierie sociale, ransomware) et aux réflexes de vigilance."
        ],
        tests: "Application quotidienne des règles de sécurité et de discrétion professionnelle durant le stage.",
        resultats: "Intégration des réflexes de sécurité et de confidentialité dans toute intervention technique.",
        difficultes: "Concilier réactivité du support technique et respect rigoureux des procédures de sécurité.",
        solutions: "Respect systématique des consignes de l'encadrement et application du principe du moindre privilège.",
        competencesBts: [
          "Sensibilisation au phishing, ransomware et ingénierie sociale",
          "Bonnes pratiques de sécurisation",
          "B1.1 — Gérer le patrimoine informatique"
        ],
        captures: [
          { src: "../assets/captures/capture-placeholder-1.svg", legende: "Emplacement schéma pédagogique CIA (Aucune donnée confidentielle BEA)" }
        ]
      },
      {
        id: "bea2-f5",
        categorie: "Stage 2 — BEA",
        numero: "FICHE 5 — STAGE 2 BEA",
        titre: "Virtualisation et administration système",
        technologies: ["VirtualBox", "Windows", "Debian", "Windows Server"],
        resumeActions: [
          "Virtualisation",
          "Création de comptes utilisateurs",
          "Gestion des comptes",
          "Administration système de base"
        ],
        contexte: "Mise en application et consolidation des notions documentées autour de la virtualisation et de l'administration système de base (comptes utilisateurs, systèmes clients/serveurs).",
        besoin: "Savoir déployer des environnements isolés pour tester des systèmes et gérer les comptes utilisateurs de manière structurée.",
        objectifs: [
          "Comprendre les usages de la virtualisation pour l'administration et les tests",
          "Créer et gérer des comptes utilisateurs selon les besoins",
          "Appliquer les tâches d'administration système de base"
        ],
        environnement: "Postes Windows, notions Windows Server, environnements Linux et hyperviseur VirtualBox.",
        materiel: "Postes de travail hôtes supportant la virtualisation.",
        logiciels: "VirtualBox, Windows 10/11, notions Windows Server, Linux.",
        etapes: [
          "Création de machines virtuelles dédiées aux tests et allocation des ressources (RAM, CPU, disque).",
          "Installation des systèmes d'exploitation et paramétrage réseau virtuel.",
          "Création et gestion des comptes utilisateurs (droits de base, organisation).",
          "Vérification des services essentiels et contrôle de l'accès des comptes créés."
        ],
        tests: "Vérification de la connexion des comptes utilisateurs créés et du fonctionnement réseau de la VM.",
        resultats: "Maîtrise des bases d'administration système et du maquettage en machine virtuelle.",
        difficultes: "Gestion des modes réseau sous VirtualBox (NAT vs Pont vs Réseau interne) selon les tests souhaités.",
        solutions: "Choix adapté de l'interface réseau virtuelle et vérification via les outils IP du système invité.",
        competencesBts: [
          "VirtualBox & Gestion des ressources virtuelles",
          "Gestion de comptes utilisateurs",
          "Administration système de base",
          "B1.1 — Gérer le patrimoine informatique",
          "B1.5 — Mettre à disposition des utilisateurs un service informatique"
        ],
        captures: [
          { src: "../assets/captures/capture-placeholder-4.svg", legende: "Emplacement capture VirtualBox / Administration système (À compléter)" }
        ]
      }
    ]
  },

  /* ------------------------------------------------------------------------
     PROJETS TECHNIQUES PERSONNELS ET SCOLAIRES (Distincts des stages BEA)
     ------------------------------------------------------------------------ */
  projets: [
    {
      id: "proj-1",
      categorie: "Projet technique (Scolaire / Personnel)",
      numero: "PROJET 1 — LINUX & CYBERSÉCURITÉ",
      titre: "Mise en place d’un VPN WireGuard sous Debian",
      technologies: ["WireGuard", "Debian", "iptables", "VirtualBox"],
      resumeActions: [
        "Présentation et installation de WireGuard sur Debian",
        "Configuration serveur & clients",
        "Activation IP Forwarding & règles iptables",
        "Tests de connexion & bilan technique"
      ],
      contexte: "Projet technique réalisé en environnement de travail pratique (hors mission BEA) afin de maîtriser le déploiement d'un accès distant sécurisé moderne avec WireGuard sur Debian Linux.",
      besoin: "Permettre à un client distant d'accéder de manière chiffrée à un serveur Debian et au réseau autorisé derrière celui-ci.",
      objectifs: [
        "Installer WireGuard sur un serveur Debian",
        "Générer les clés cryptographiques serveur et client",
        "Configurer le tunnel wg0, activer l'IP Forwarding et mettre en place les règles iptables",
        "Tester la connexion VPN et valider le routage des paquets"
      ],
      environnement: "Serveur Debian Linux (laboratoire virtuel / VirtualBox), poste client WireGuard.",
      materiel: "Machines virtuelles client/serveur sous VirtualBox.",
      logiciels: "Debian Linux, WireGuard (wg, wg-quick), iptables, sysctl.",
      etapes: [
        "Présentation du VPN et de WireGuard : protocole léger fonctionnant dans le noyau Linux avec chiffrement moderne (Curve25519, ChaCha20-Poly1305).",
        "Installation du paquet wireguard sous Debian (apt update && apt install wireguard).",
        "Génération des paires de clés privée/publique du serveur et du client (wg genkey | tee ... | wg pubkey).",
        "Configuration du serveur (/etc/wireguard/wg0.conf) : Address, ListenPort, PrivateKey et section [Peer] du client.",
        "Configuration du client VPN : PrivateKey, Address du tunnel, Endpoint serveur et AllowedIPs.",
        "Activation de l'IP Forwarding (net.ipv4.ip_forward=1 dans /etc/sysctl.conf) pour autoriser le routage entre interfaces.",
        "Ajout des règles iptables (PostUp/PostDown ou règles directes) pour autoriser le FORWARD et activer le MASQUERADE vers le réseau cible.",
        "Démarrage de l'interface (wg-quick up wg0) et vérification du handshake avec wg show."
      ],
      commandesExempleTitle: "Commandes & extrait de configuration pédagogique WireGuard",
      commandesExemple: `# Activation IP Forwarding
sudo sysctl -w net.ipv4.ip_forward=1

# Vérification du tunnel actif
sudo wg show

# Exemple de règle iptables NAT / Forwarding (à adapter au nom d'interface)
iptables -A FORWARD -i wg0 -j ACCEPT
iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE`,
      tests: "Vérification du handshake WireGuard (wg show), ping de l'IP interne du serveur VPN et accès au réseau autorisé depuis le client.",
      resultats: "Tunnel VPN opérationnel, trafic chiffré de bout en bout et routage fonctionnel vers le réseau autorisé.",
      difficultes: "Trafic bloqué entre le client VPN et le réseau cible tant que l'IP Forwarding ou la règle NAT iptables n'était pas active.",
      solutions: "Vérification de net.ipv4.ip_forward, contrôle des règles iptables -L -v -n et ajustement du champ AllowedIPs.",
      competencesBts: [
        "VPN WireGuard & Configuration serveur VPN",
        "iptables & IP Forwarding",
        "Debian Linux & Gestion des services",
        "B1.1 — Gérer le patrimoine informatique",
        "B1.5 — Mettre à disposition des utilisateurs un service informatique"
      ],
      illustration: "../assets/images/wireguard-tunnel-schema.svg",
      captures: [
        { src: "../assets/captures/capture-placeholder-4.svg", legende: "Emplacement capture — Résultat wg show & ping via tunnel WireGuard (À ajouter)" }
      ]
    },
    {
      id: "proj-2",
      categorie: "Projet technique (Scolaire / Personnel)",
      numero: "PROJET 2 — DURCISSEMENT LINUX",
      titre: "Sécurisation SSH sous Linux",
      technologies: ["SSH", "Debian", "Ubuntu", "Linux"],
      resumeActions: [
        "Installation et configuration SSH",
        "Authentification par clés SSH",
        "Modification du port SSH",
        "Désactivation de l’accès root",
        "Vérification & Tests de connexion"
      ],
      contexte: "Travaux pratiques réalisés sur serveur Linux (Debian/Ubuntu) pour sécuriser le service d'administration à distance OpenSSH contre les attaques par force brute.",
      besoin: "Remplacer l'accès SSH standard par défaut (port 22, mot de passe, root autorisé) par une configuration durcie conforme aux bonnes pratiques.",
      objectifs: [
        "Installer et activer le serveur OpenSSH",
        "Mettre en place l'authentification par paire de clés cryptographiques",
        "Modifier le port d'écoute SSH et désactiver la connexion directe en root",
        "Tester la configuration et vérifier le refus des connexions non conformes"
      ],
      environnement: "Serveur Debian/Ubuntu Linux et poste client Linux/Windows.",
      materiel: "Machines virtuelles VirtualBox.",
      logiciels: "OpenSSH Server/Client, systemctl, ssh-keygen.",
      etapes: [
        "Installation d'OpenSSH Server (apt install openssh-server) et vérification via systemctl status ssh.",
        "Génération d'une paire de clés SSH côté client (ssh-keygen -t ed25519) et copie de la clé publique vers le serveur (ssh-copy-id).",
        "Sauvegarde puis édition de /etc/ssh/sshd_config : modification de Port (ex. port personnalisé non standard), PermitRootLogin no, PasswordAuthentication no, PubkeyAuthentication yes.",
        "Validation de la syntaxe avec sshd -t avant redémarrage du service (systemctl restart ssh).",
        "Tests de connexion sur le nouveau port avec clé privée et vérification que la connexion root ou par mot de passe est bien rejetée."
      ],
      commandesExempleTitle: "Extrait de configuration pédagogique (/etc/ssh/sshd_config)",
      commandesExemple: `Port 2222
PermitRootLogin no
PubkeyAuthentication yes
PasswordAuthentication no

# Vérification syntaxique avant redémarrage :
sudo sshd -t && sudo systemctl restart ssh`,
      tests: "Connexion réussie avec utilisateur non-root + clé SSH sur le port personnalisé ; refus vérifié pour root et mot de passe.",
      resultats: "Surface d'attaque réduite et administration distante sécurisée.",
      difficultes: "Risque de perte d'accès si le service est redémarré sans tester la syntaxe ou sans avoir vérifié l'accès du compte standard.",
      solutions: "Conservation d'une session ouverte lors du test, exécution de sshd -t et validation sur une seconde session avant fermeture.",
      competencesBts: [
        "Sécurisation SSH & Authentification par clés",
        "Modification du port SSH & Désactivation root",
        "Debian / Ubuntu Linux",
        "B1.1 — Gérer le patrimoine informatique"
      ],
      captures: [
        { src: "../assets/captures/capture-placeholder-4.svg", legende: "Emplacement capture — sshd_config & test de connexion sécurisée (À ajouter)" }
      ]
    },
    {
      id: "proj-3",
      categorie: "Projet technique (Scolaire / Personnel)",
      numero: "PROJET 3 — RÉSEAUX CISCO",
      titre: "Maquette réseau Cisco Packet Tracer",
      technologies: ["Cisco Packet Tracer", "Cisco", "Cisco Catalyst", "VLAN", "Routage"],
      resumeActions: [
        "Conception de l’architecture",
        "Intégration des équipements",
        "Adressage IP & Configuration des VLAN",
        "Configuration des switchs & routeurs",
        "Tests de connectivité"
      ],
      contexte: "Réalisation en travaux pratiques d'une maquette réseau complète sous Cisco Packet Tracer afin d'appliquer l'ensemble des notions d'adressage, de commutation et de routage.",
      besoin: "Mettre en œuvre une architecture structurée multi-segments reliant postes, switchs et routeurs Cisco et vérifier la connectivité globale.",
      objectifs: [
        "Concevoir une architecture réseau logique lisible",
        "Intégrer les postes, imprimantes, switchs et routeurs",
        "Appliquer le plan d'adressage IPv4 et configurer les VLANs",
        "Paramétrer les switchs et routeurs puis valider les tests de connectivité"
      ],
      environnement: "Simulateur Cisco Packet Tracer.",
      materiel: "Équipements virtuels Cisco Packet Tracer (PC, imprimantes, switchs Catalyst, routeurs Cisco).",
      logiciels: "Cisco Packet Tracer, Cisco IOS.",
      etapes: [
        "Conception du schéma réseau et définition des sous-réseaux IPv4.",
        "Placement et raccordement des postes, imprimantes réseau, switchs et routeurs.",
        "Configuration des VLANs et des ports access/trunk sur les switchs.",
        "Configuration des interfaces et du routage sur les routeurs Cisco.",
        "Exécution de tests ping entre équipements d'un même VLAN et inter-réseaux."
      ],
      tests: "Vérification par requêtes ICMP (ping) et inspection des paquets en mode simulation.",
      resultats: "Architecture simulée fonctionnelle permettant de démontrer la maîtrise du découpage IP, des VLANs et du routage.",
      difficultes: "Oubli ponctuel d'un port en mode trunk ou d'une passerelle sur un poste client lors des premiers tests.",
      solutions: "Vérification méthodique via show interfaces trunk et ipconfig sur les hôtes simulés.",
      competencesBts: [
        "Conception de topologies réseau",
        "Configuration des VLAN, switchs et routeurs",
        "Tests de connectivité",
        "B1.1 — Gérer le patrimoine informatique",
        "B1.4 — Travailler en mode projet"
      ],
      illustration: "../assets/images/packet-tracer-topology.svg",
      captures: [
        { src: "../assets/captures/capture-placeholder-2.svg", legende: "Emplacement capture 1 — Topologie globale Packet Tracer (À ajouter)" },
        { src: "../assets/captures/capture-placeholder-3.svg", legende: "Emplacement capture 2 — Configuration VLAN / Switch / Routeur (À ajouter)" }
      ]
    }
  ],

  /* ------------------------------------------------------------------------
     12 TECHNOLOGIES RÉELLEMENT UTILISÉES (Liste stricte de Cherif Rami)
     ------------------------------------------------------------------------ */
  technologies: [
    {
      nom: "Cisco",
      logo: "cisco.svg",
      domaine: "Réseaux & Routage",
      presentation: "Constructeur leader d'équipements d'infrastructure réseau (routeurs et commutateurs professionnels).",
      utilisation: "Prise en main des routeurs Cisco, configuration d'interfaces IP, routage et diagnostic réseau."
    },
    {
      nom: "Cisco Catalyst",
      logo: "cisco-catalyst.svg",
      domaine: "Commutation (Switching)",
      presentation: "Gamme de commutateurs d'entreprise administrables sous Cisco IOS, incluant des modèles de niveau 3.",
      utilisation: "Découverte de Cisco IOS, création et gestion de VLANs, paramétrage des interfaces et vérifications."
    },
    {
      nom: "Cisco Packet Tracer",
      logo: "packet-tracer.svg",
      domaine: "Simulation Réseau",
      presentation: "Outil de simulation réseau permettant de concevoir, configurer et tester des topologies complètes.",
      utilisation: "Conception d'une maquette d'agence bancaire et de topologies de TP avec PC, imprimantes, switchs et routeurs."
    },
    {
      nom: "Debian",
      logo: "debian.svg",
      domaine: "Système Linux Serveur",
      presentation: "Distribution Linux reconnue pour sa stabilité et sa sécurité en environnement serveur.",
      utilisation: "Déploiement et configuration du serveur VPN WireGuard, sécurisation SSH, IP Forwarding et iptables."
    },
    {
      nom: "Ubuntu",
      logo: "ubuntu.svg",
      domaine: "Système Linux",
      presentation: "Distribution Linux accessible et largement répandue pour les postes et serveurs de test.",
      utilisation: "Travaux pratiques d'administration système, ligne de commande, services et tests SSH."
    },
    {
      nom: "Windows",
      logo: "windows.svg",
      domaine: "Système Client",
      presentation: "Systèmes d'exploitation Microsoft Windows 10 et Windows 11 utilisés sur la majorité des postes clients.",
      utilisation: "Installation, configuration initiale, pilotes, logiciels, imprimantes réseau et support utilisateurs (BEA)."
    },
    {
      nom: "Windows Server",
      logo: "windows-server.svg",
      domaine: "Système Serveur (Notions)",
      presentation: "Système d'exploitation serveur Microsoft dédié aux services d'infrastructure en entreprise.",
      utilisation: "Notions d'administration système, gestion de comptes utilisateurs et environnement serveur."
    },
    {
      nom: "VirtualBox",
      logo: "virtualbox.svg",
      domaine: "Virtualisation",
      presentation: "Hyperviseur poste de travail permettant de créer et d'exécuter plusieurs machines virtuelles isolées.",
      utilisation: "Création de laboratoires virtuels Linux/Windows, configuration des cartes réseau et gestion des ressources."
    },
    {
      nom: "WireGuard",
      logo: "wireguard.svg",
      domaine: "Cybersécurité & VPN",
      presentation: "Protocole VPN moderne intégré au noyau Linux, réputé pour sa rapidité et sa cryptographie épurée.",
      utilisation: "Mise en place complète d'un serveur VPN sous Debian avec configuration des pairs et routage sécurisé."
    },
    {
      nom: "Git",
      logo: "git.svg",
      domaine: "Gestion de versions",
      presentation: "Système de contrôle de version distribué pour suivre l'évolution des projets et fichiers techniques.",
      utilisation: "Suivi des modifications, gestion de dépôts et organisation du code et des documentations."
    },
    {
      nom: "SSH",
      logo: "ssh.svg",
      domaine: "Administration & Sécurité",
      presentation: "Protocole de communication chiffrée permettant l'administration distante sécurisée des serveurs.",
      utilisation: "Sécurisation d'OpenSSH sous Linux : clés cryptographiques, changement de port et blocage de l'accès root."
    },
    {
      nom: "iptables",
      logo: "iptables.svg",
      domaine: "Pare-feu Linux",
      presentation: "Outil de filtrage réseau et de translation d'adresses (NAT) du pare-feu Netfilter sous Linux.",
      utilisation: "Règles de filtrage FORWARD et NAT (MASQUERADE) associées au serveur VPN WireGuard sous Debian."
    }
  ],

  /* ------------------------------------------------------------------------
     VEILLE TECHNOLOGIQUE (8 thèmes — Aucune fausse actualité)
     ------------------------------------------------------------------------ */
  veilleThemes: [
    "Cybersécurité",
    "Sécurité des réseaux",
    "Vulnérabilités",
    "Équipements Cisco",
    "Linux",
    "Administration systèmes",
    "VPN",
    "Virtualisation"
  ],
  veilleSourcesRecommandees: [
    { nom: "CERT-FR / ANSSI", url: "https://www.cert.ssi.gouv.fr/", desc: "Alertes et avis de sécurité officiels sur les vulnérabilités et bonnes pratiques en France." },
    { nom: "Cisco Security Advisories", url: "https://sec.cloudapps.cisco.com/security/center/publicationListing.x", desc: "Bulletins officiels de sécurité concernant Cisco IOS, IOS XE et les équipements Catalyst." },
    { nom: "Debian Security Tracker", url: "https://security-tracker.debian.org/", desc: "Suivi officiel des failles et correctifs sur les paquets Debian." },
    { nom: "WireGuard Documentation", url: "https://www.wireguard.com/", desc: "Documentation technique officielle et évolutions du protocole VPN WireGuard." }
  ],
  veilleArticlesInitial: [
    {
      id: "v-cadre-1",
      theme: "Cybersécurité",
      titre: "[Cadre de veille — À compléter] Menaces sur les environnements d'entreprise (Phishing & Ransomware)",
      date: "À compléter (Date réelle de votre article)",
      source: "CERT-FR / ANSSI (À préciser avec le lien de l'article lu)",
      resume: "Emplacement réservé pour synthétiser un article réel lu durant votre veille sur les campagnes de phishing, l'ingénierie sociale ou les rançongiciels.",
      analyse: "[Votre analyse personnelle : quels vecteurs d'attaque sont utilisés et quelles défenses techniques/humaines permettent de les contrer ?]",
      interetPro: "Permet d'adapter les mesures de sensibilisation et de durcissement en entreprise et en environnement bancaire.",
      estCadre: true
    },
    {
      id: "v-cadre-2",
      theme: "Équipements Cisco",
      titre: "[Cadre de veille — À compléter] Bulletins de sécurité Cisco IOS et segmentation réseau",
      date: "À compléter (Date réelle de votre article)",
      source: "Cisco Security Advisories (À préciser)",
      resume: "Emplacement réservé pour suivre une vulnérabilité ou une évolution technique réelle liée aux switchs Cisco Catalyst et routeurs Cisco.",
      analyse: "[Votre analyse personnelle : criticité de la faille, équipements concernés et correctifs ou contournements recommandés.]",
      interetPro: "Directement utile pour maintenir à jour et sécuriser une infrastructure Cisco en production.",
      estCadre: true
    },
    {
      id: "v-cadre-3",
      theme: "VPN",
      titre: "[Cadre de veille — À compléter] Évolutions de WireGuard, OpenSSH et pare-feu Linux (iptables/nftables)",
      date: "À compléter (Date réelle de votre article)",
      source: "WireGuard / Debian Security Tracker (À préciser)",
      resume: "Emplacement réservé pour documenter une actualité technique sur les VPN modernes, le durcissement SSH ou le filtrage réseau sous Debian/Ubuntu.",
      analyse: "[Votre analyse personnelle : apports techniques par rapport aux solutions historiques et impact sur vos projets Linux.]",
      interetPro: "Enrichit les compétences mises en œuvre dans les projets de tunnel WireGuard et de sécurisation SSH.",
      estCadre: true
    }
  ],

  /* ------------------------------------------------------------------------
     TABLEAU DE SYNTHÈSE E5 — 6 COMPÉTENCES OFFICIELLES DU BLOC 1
     ------------------------------------------------------------------------ */
  syntheseE5: [
    {
      code: "B1.1",
      intitule: "Gérer le patrimoine informatique",
      definition: "Recenser et identifier les ressources numériques, exploiter des référentiels, normes et standards, mettre en place et vérifier les niveaux d’habilitation, vérifier les conditions de continuité d’un service.",
      realisationsIds: ["bea1-f1", "bea2-f1", "bea2-f2", "bea2-f3", "bea2-f4", "bea2-f5", "proj-1", "proj-2", "proj-3"],
      stage: "Stage 1 & Stage 2 (BEA)",
      projet: "Projets 1, 2 & 3 (WireGuard, SSH, Packet Tracer)",
      outils: "Windows 10/11, Cisco IOS, Cisco Packet Tracer, Debian, VirtualBox, iptables",
      preuves: "Fiches techniques, schémas de topologie Packet Tracer, captures CLI (À compléter)",
      mobilisation: "Forte (À ajuster)"
    },
    {
      code: "B1.2",
      intitule: "Répondre aux incidents et aux demandes d’assistance et d’évolution",
      definition: "Collecter, suivre et orienter des demandes, traiter des demandes concernant les services réseau et système, applicatifs.",
      realisationsIds: ["bea1-f3", "bea2-f3"],
      stage: "Stage 1 & Stage 2 (BEA)",
      projet: "Diagnostic réseau & tests de connectivité",
      outils: "Outils système Windows, ping, commandes de diagnostic Cisco IOS",
      preuves: "Fiches d'assistance utilisateurs et diagnostics réseau (À compléter)",
      mobilisation: "Forte (À ajuster)"
    },
    {
      code: "B1.3",
      intitule: "Développer la présence en ligne de l’organisation",
      definition: "Participer à la valorisation de l’image de l’organisation sur les médias numériques en tenant compte du cadre juridique et des enjeux économiques, référencer les services en ligne, participer à l’évolution d’un site Web.",
      realisationsIds: [],
      stage: "Aucune mission BEA associée à ce jour (À compléter si applicable)",
      projet: "Ce portfolio web E5 (HTML5/CSS3/JS) — Emplacement prévu pour ajouter d'autres preuves scolaires/pro",
      outils: "HTML5, CSS3, JavaScript, Git (Emplacement à compléter)",
      preuves: "Emplacement prévu : Code source du portfolio E5, TP ou projet web scolaire à ajouter.",
      mobilisation: "À compléter"
    },
    {
      code: "B1.4",
      intitule: "Travailler en mode projet",
      definition: "Analyser les objectifs et les modalités d’organisation d’un projet, planifier les activités, évaluer les indicateurs de suivi d’un projet et analyser les écarts.",
      realisationsIds: ["bea2-f1", "proj-3"],
      stage: "Stage 2 (BEA) — Conception maquette",
      projet: "Maquette réseau Cisco Packet Tracer & Mise en place WireGuard (À compléter avec livrables projet)",
      outils: "Cisco Packet Tracer, Git, Microsoft Office / Google Workspace",
      preuves: "Emplacement prévu : Cahier des charges, plan d'adressage, étapes de réalisation et bilan technique (À compléter).",
      mobilisation: "Intermédiaire (À ajuster)"
    },
    {
      code: "B1.5",
      intitule: "Mettre à disposition des utilisateurs un service informatique",
      definition: "Réaliser les tests d’intégration et d’acceptation d’un service, déployer un service, accompagner les utilisateurs dans la mise en place d’un service.",
      realisationsIds: ["bea1-f1", "bea1-f2", "bea2-f5", "proj-1"],
      stage: "Stage 1 & Stage 2 (BEA)",
      projet: "Projet 1 — VPN WireGuard sous Debian",
      outils: "Windows 10/11, imprimantes réseau, VirtualBox, WireGuard",
      preuves: "Fiches de mise en service postes/imprimantes, tests d'impression, tests VPN (À compléter)",
      mobilisation: "Forte (À ajuster)"
    },
    {
      code: "B1.6",
      intitule: "Organiser son développement professionnel",
      definition: "Mettre en place son environnement d’apprentissage personnel, mettre en œuvre des outils et stratégies de veille informationnelle, gérer son identité professionnelle, développer son projet professionnel.",
      realisationsIds: [],
      stage: "Transversal (2024–2026 — INGETIS Paris)",
      projet: "Veille technologique, laboratoire VirtualBox/Debian, Portfolio E5 & CV",
      outils: "CERT-FR, ANSSI, Cisco Advisories, VirtualBox, Git, LinkedIn (à compléter)",
      preuves: "Page Veille technologique, CV actualisé, fiches de projets personnels, profil LinkedIn (À compléter)",
      mobilisation: "Continue (À ajuster)"
    }
  ]
};
