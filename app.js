(function () {
  "use strict";

  // --- 1. Barre de confort senior (taille de texte + contraste) ---
  const scaleSteps = [90, 100, 115, 130, 145];
  let scaleIndex = 1;
  const scaleLabel = document.getElementById("font-scale-label");
  const fontDec = document.getElementById("font-dec");
  const fontInc = document.getElementById("font-inc");
  const contrastBtn = document.getElementById("contrast-toggle");

  function applyScale() {
    const pct = scaleSteps[scaleIndex];
    document.documentElement.style.setProperty("--font-scale", String(pct / 100));
    scaleLabel.textContent = pct + " %";
    fontDec.disabled = scaleIndex === 0;
    fontInc.disabled = scaleIndex === scaleSteps.length - 1;
  }

  fontDec.addEventListener("click", () => {
    if (scaleIndex > 0) { scaleIndex--; applyScale(); }
  });
  fontInc.addEventListener("click", () => {
    if (scaleIndex < scaleSteps.length - 1) { scaleIndex++; applyScale(); }
  });
  contrastBtn.addEventListener("click", () => {
    const active = document.body.classList.toggle("high-contrast");
    contrastBtn.setAttribute("aria-pressed", String(active));
  });
  applyScale();

  // --- 2. Bascule Moi / Proche aidant ---
  const audienceContent = {
    senior: {
      heroTitle: "Un compagnon patient qui vous aide à la voix, sans jargon ni stress.",
      heroLead: "Parlez simplement à votre téléphone : Jouvi note vos rendez-vous, prépare vos SMS, lit vos courriers papier, vérifie les arnaques, rappelle vos médicaments et lance la radio en un geste.",
      pills: [
        "Texte agrandissable jusqu’à 200 %",
        "Confirmation avant chaque SMS ou appel",
        "Données chiffrées sur votre téléphone"
      ],
      whyTitle: "Une application qui s’adapte à vous, et jamais l’inverse",
      whySubtitle: "Chaque écran est épuré, lisible et rassurant pour que vous gardiez toujours la main.",
      pillars: [
        { title: "Parler naturellement", desc: "Dites simplement « Note mon dentiste jeudi à 15h » ou « Mets France Inter », sans chercher dans des menus." },
        { title: "Zéro risque d’erreur", desc: "Jouvi ne valide jamais un SMS ni un appel dans votre dos : tout est relu clairement avec vous." },
        { title: "Fait pour les yeux", desc: "Couleurs douces ivoire et émeraude, gros boutons 60 dp, mode contraste renforcé et loupe intégrée." },
        { title: "Toujours patient", desc: "Bouton « Plus simple » sous chaque réponse, vitesse de parole réglable et réécoute à volonté." }
      ]
    },
    family: {
      heroTitle: "Rassurez votre parent au quotidien et installez tout en 5 minutes.",
      heroLead: "Jouvi protège vos proches contre les arnaques SMS/e-mail, rappelle leurs prises de médicaments à voix haute et leur permet d’envoyer « Tout va bien aujourd’hui » en un geste.",
      pills: [
        "Espace proche / aidant intégré",
        "Bouton « Tout va bien » & fiche ICE",
        "Bouclier anti-arnaque local instantané"
      ],
      whyTitle: "Sérénité pour votre parent, tranquillité d’esprit pour la famille",
      whySubtitle: "Configurez l’essentiel une seule fois : votre proche profite ensuite d’une interface simple et autonome.",
      pillars: [
        { title: "Prêt en 5 minutes", desc: "L’Espace aidant règle en 1 clic le confort senior (texte 130 %, voix lente, écoute patiente, rappels parlés)." },
        { title: "Sécurité anti-arnaque", desc: "Alerte feu tricolore sur les faux colis, faux conseillers bancaires et liens raccourcis douteux." },
        { title: "Proches & Urgences", desc: "Fiche médicale locale, itinéraire « Rentrer à la maison », appel rapide aux proches et numéros 15/112/18." },
        { title: "Sauvegarde chiffrée", desc: "Si votre parent change de téléphone, ses notes, pilulier, guides maison et fiche repères se restaurent en 1 fichier." }
      ]
    }
  };

  function renderAudience(mode) {
    const data = audienceContent[mode] || audienceContent.senior;
    document.getElementById("hero-title").textContent = data.heroTitle;
    document.getElementById("hero-lead").textContent = data.heroLead;
    document.getElementById("why-title").textContent = data.whyTitle;
    document.getElementById("why-subtitle").textContent = data.whySubtitle;

    const pills = document.getElementById("hero-pills");
    pills.innerHTML = data.pills.map((p) => "<li>" + p + "</li>").join("");

    const grid = document.getElementById("pillars-grid");
    grid.innerHTML = data.pillars.map((item, i) => (
      '<article class="pillar">'
      + '<span class="pillar__num">' + (i + 1) + '</span>'
      + '<h3>' + item.title + '</h3>'
      + '<p>' + item.desc + '</p>'
      + '</article>'
    )).join("");
  }

  document.querySelectorAll(".audience-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".audience-tab").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderAudience(tab.dataset.audience);
    });
  });
  renderAudience("senior");

  // --- 3. Icônes SVG vectorielles fidèles à CompanionIcon ---
  const ICONS = {
    heart: '<path d="M12 20C4 14.5 3 9.5 6.2 6.5 8.3 4.5 11 5.5 12 7.8 13 5.5 15.7 4.5 17.8 6.5 21 9.5 20 14.5 12 20Z"/>',
    camera: '<rect x="3" y="7" width="18" height="12" rx="2.8"/><path d="M8 7l1.6-2.5h4.8L16 7"/><circle cx="12" cy="13" r="3.3"/>',
    pill: '<g transform="rotate(-45 12 12)"><rect x="5" y="8.5" width="14" height="7" rx="3.5"/><line x1="12" y1="8.5" x2="12" y2="15.5"/></g>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><line x1="15.5" y1="15.5" x2="20.5" y2="20.5"/>',
    radio: '<rect x="3.5" y="8.5" width="17" height="11" rx="2.5"/><line x1="7" y1="8.5" x2="16" y2="4"/><circle cx="8.5" cy="14" r="2.3"/><line x1="13.5" y1="12" x2="17.5" y2="12"/><line x1="13.5" y1="15.5" x2="17.5" y2="15.5"/>',
    news: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.2"/><rect x="6.5" y="7.5" width="5" height="4.5"/><line x1="14" y1="8.2" x2="18" y2="8.2"/><line x1="14" y1="11.5" x2="18" y2="11.5"/><line x1="6.5" y1="15.5" x2="18" y2="15.5"/>',
    shield: '<path d="M12 3.2L19.5 6.2v5.6c0 4.7-3.5 7.5-7.5 9.2-4-1.7-7.5-4.5-7.5-9.2V6.2L12 3.2Z"/><polyline points="9.2 12.2 11.2 14.3 15.2 9.8"/>',
    timer: '<circle cx="12" cy="13" r="7.5"/><line x1="9.5" y1="3.2" x2="14.5" y2="3.2"/><line x1="12" y1="3.2" x2="12" y2="5.5"/><polyline points="12 9.2 12 13 15 14.5"/>',
    book: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><line x1="9" y1="8" x2="15.5" y2="8"/><line x1="9" y1="12" x2="15.5" y2="12"/><line x1="9" y1="16" x2="13.5" y2="16"/>',
    calendar: '<rect x="3.5" y="5.5" width="17" height="14.5" rx="2.4"/><line x1="3.5" y1="10" x2="20.5" y2="10"/><line x1="8" y1="3.5" x2="8" y2="7"/><line x1="16" y1="3.5" x2="16" y2="7"/>'
  };

  function svgIcon(name, color) {
    return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="' + color + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || ICONS.book) + '</svg>';
  }

  // --- 4. Explorateur des 10 fonctionnalités ---
  const TOOLS = [
    {
      id: "rdv",
      icon: "calendar",
      accent: "#12614F",
      tint: "#E1F3EC",
      title: "Agenda & SMS autonomes",
      sub: "Dicter, déplacer ou prévenir",
      desc: "Jouvi enregistre vos rendez-vous dans votre agenda Android, détecte les conflits d’horaires et prépare vos SMS avec vos appellations de proches (ma fille, mon docteur…).",
      quote: "« Note rendez-vous chez le docteur Martin jeudi à 15h. »",
      points: [
        "Création, déplacement et annulation de rendez-vous à la voix",
        "Alerte automatique si un autre rendez-vous existe déjà à cette heure",
        "Envoi de SMS uniquement après votre confirmation claire"
      ]
    },
    {
      id: "courrier",
      icon: "camera",
      accent: "#12614F",
      tint: "#E1F3EC",
      title: "Lire un courrier papier",
      sub: "Photo expliquée à voix haute",
      desc: "Photographiez une lettre administrative, une facture ou une boîte de médicament : Jouvi la lit et la résume en 4 points très clairs.",
      quote: "« Photographie et explique ce courrier. »",
      points: [
        "Résume de qui vient le courrier, ce qu’il faut faire et la date limite",
        "Lecture à voix haute immédiate",
        "1 clic pour noter la date à l’agenda ou partager le résumé à un proche"
      ]
    },
    {
      id: "arnaque",
      icon: "shield",
      accent: "#B42318",
      tint: "#FEF2F0",
      title: "Bouclier anti-arnaque",
      sub: "Feu tricolore SMS, mail, lien",
      desc: "Un doute sur un SMS de colis, d’amende ou de banque ? Jouvi analyse les indices directement sur votre téléphone et affiche un feu Vert, Orange ou Rouge.",
      quote: "« Est-ce que ce message est une arnaque ? »",
      points: [
        "Vérification locale instantanée sans envoyer vos données",
        "Détecte faux colis, liens raccourcis, demandes PCS/Transcash et numéros 089x",
        "Bouton 1-clic pour demander l’avis d’un proche par SMS"
      ]
    },
    {
      id: "medoc",
      icon: "pill",
      accent: "#12614F",
      tint: "#E1F3EC",
      title: "Pilulier vocal & photo",
      sub: "Stock pharmacie & bilan 7 j",
      desc: "Dictez directement vos prises (« Ajoute dans mon pilulier paracétamol un comprimé tous les jours à 6h du matin »), photographiez la boîte et laissez Jouvi vous prévenir en grand écran à voix haute.",
      quote: "« Je veux ajouter dans mon pilulier paracétamol un comprimé tous les jours à 6h du matin. »",
      points: [
        "Ajout vocal direct + regroupement Matin / Midi / Soir / Coucher + barre de progression",
        "Photo réelle de la boîte affichée en grand lors du rappel + décompte de stock pharmacie",
        "Bilan des 7 derniers jours partageable en 1 appui avec un proche ou le médecin"
      ]
    },
    {
      id: "proches",
      icon: "heart",
      accent: "#B42318",
      tint: "#FEF2F0",
      title: "Mes proches & Anniversaires",
      sub: "Cartes photo, SMS & urgences",
      desc: "De grandes cartes individuelles avec photo ou initiales colorées pour appeler ou rassurer vos proches en un geste, votre itinéraire « Rentrer à la maison » et les anniversaires de la famille.",
      quote: "« Ajoute l’anniversaire de ma fille Sophie le 15 mai » ou « Rassurer mes proches »",
      points: [
        "Grandes cartes Proches avec médaillon photo/initiales et gros boutons Appeler / SMS",
        "SMS rassurant « Tout va bien aujourd’hui » + fiche médicale ICE + secours (15, 112, 18)",
        "Anniversaires de la famille annoncés automatiquement le matin dans Bonjour Jouvi"
      ]
    },
    {
      id: "loupe",
      icon: "search",
      accent: "#12614F",
      tint: "#E1F3EC",
      title: "Loupe de lecture éclairée",
      sub: "Zoom, lampe et haut contraste",
      desc: "Lisez facilement les petites notices ou étiquettes grâce au zoom fluide, à la lampe torche, au filtre jaune sur noir et au bouton « Figer l’image ».",
      quote: "« Ouvre la loupe de lecture. »",
      points: [
        "Mise au point au toucher et pincer-zoom jusqu’à 6x",
        "Filtre noir & blanc renforcé ou jaune sur noir pour malvoyance",
        "Bouton « Lire cette image avec Jouvi » dès que l’image est figée"
      ]
    },
    {
      id: "radio",
      icon: "radio",
      accent: "#B85614",
      tint: "#FFF4E6",
      title: "Ma radio & minuterie soir",
      sub: "France Inter, RTL, Nostalgie…",
      desc: "Écoutez vos stations françaises favorites en un appui ou à la voix, reprenez votre dernière station d’un geste et programmez la minuterie d’endormissement (15, 30, 45 ou 60 min).",
      quote: "« Mets Nostalgie » ou « Arrête la radio dans 30 minutes »",
      points: [
        "8 grandes stations françaises prêtes (France Inter, franceinfo, RTL, Nostalgie, FIP…)",
        "Bouton « Reprendre la dernière station » + minuterie d’endormissement vocale",
        "Continue même écran éteint avec bouton d’arrêt sur l’écran de verrouillage"
      ]
    },
    {
      id: "actus",
      icon: "news",
      accent: "#B85614",
      tint: "#FFF4E6",
      title: "Actualités & Infos du jour",
      sub: "Titres franceinfo et Wikipédia",
      desc: "Écoutez les principaux titres d’actualités du jour en direct avec leurs sources, vérifiez un sujet sur Wikipédia en français ou ouvrez la pharmacie de garde en 1 clic.",
      quote: "« Quelles sont les actualités du jour ? »",
      points: [
        "Titres en direct de franceinfo / France 24 lus à voix haute",
        "Résumés Wikipédia clairs et raccourcis pratiques (pharmacie de garde, programme TV)",
        "100 % gratuit, sans compte à créer ni publicité"
      ]
    },
    {
      id: "minuteur",
      icon: "timer",
      accent: "#12614F",
      tint: "#E1F3EC",
      title: "Minuteur de cuisine vocal",
      sub: "Gros décompte & sonnerie",
      desc: "Lancez un décompte en un appui (3, 5, 10, 15, 20 ou 30 min) ou à la voix, avec affichage géant et annonce vocale dès que la cuisson est terminée.",
      quote: "« Mets un minuteur de 12 minutes pour les pâtes. »",
      points: [
        "Indépendant de l’application Horloge du téléphone",
        "Boutons +1 min et +5 min accessibles immédiatement",
        "Sonnerie claire et gros bouton « Arrêter la sonnerie »"
      ]
    },
    {
      id: "carnet",
      icon: "book",
      accent: "#12614F",
      tint: "#E1F3EC",
      title: "Bonjour Jouvi & Carnet",
      sub: "Routine matin, notes & guides",
      desc: "Lancez « Bonjour Jouvi » le matin (ou programmez-le) : date, fête du jour, anniversaires, pilulier, agenda et 3 grands titres d’actualités lus à voix haute, plus votre carnet et vos guides maison hors ligne.",
      quote: "« Bonjour Jouvi, fais mon point du matin. »",
      points: [
        "Routine vocale « Bonjour Jouvi » en 1 appui ou automatique chaque matin",
        "Continuité de conversation naturelle (Jouvi garde le fil de votre discussion)",
        "Assistant « Fiabilité des rappels » spécial Xiaomi, Samsung et Android"
      ]
    }
  ];

  const toolsGrid = document.getElementById("tools-grid");
  const detailBadge = document.getElementById("detail-badge");
  const detailTitle = document.getElementById("detail-title");
  const detailDesc = document.getElementById("detail-desc");
  const detailQuote = document.getElementById("detail-quote");
  const detailPoints = document.getElementById("detail-points");
  const detailTryBtn = document.getElementById("detail-try-btn");
  let currentToolId = TOOLS[0].id;

  function renderToolDetail(tool) {
    currentToolId = tool.id;
    detailBadge.style.background = tool.tint;
    detailBadge.innerHTML = svgIcon(tool.icon, tool.accent);
    detailTitle.textContent = tool.title;
    detailDesc.textContent = tool.desc;
    detailQuote.textContent = tool.quote;
    detailPoints.innerHTML = tool.points.map((p) => "<li>" + p + "</li>").join("");

    document.querySelectorAll(".tool-tile").forEach((el) => {
      el.classList.toggle("is-selected", el.dataset.id === tool.id);
    });
  }

  toolsGrid.innerHTML = TOOLS.map((tool) => (
    '<button type="button" class="tool-tile" data-id="' + tool.id + '" role="listitem">'
    + '<span class="tool-tile__icon" style="background:' + tool.tint + '">' + svgIcon(tool.icon, tool.accent) + '</span>'
    + '<span class="tool-tile__title">' + tool.title + '</span>'
    + '<span class="tool-tile__sub">' + tool.sub + '</span>'
    + '</button>'
  )).join("");

  toolsGrid.querySelectorAll(".tool-tile").forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = TOOLS.find((t) => t.id === btn.dataset.id);
      if (found) renderToolDetail(found);
    });
  });
  renderToolDetail(TOOLS[0]);

  // --- 5. Simulateur interactif de Jouvi (avec synthèse vocale française réelle) ---
  const SCENARIOS = {
    medoc_add: {
      user: "Je veux ajouter dans mon pilulier paracétamol un comprimé tous les jours à 6h du matin",
      reply: "C’est ajouté directement dans votre pilulier : « Paracétamol un comprimé » (Matin), avec rappel quotidien à 06h00. Vous pouvez aussi prendre la boîte en photo dans Mes prises du jour.",
      action: "Pilulier · Ajouté et rappel programmé à 06h00",
      danger: false
    },
    bonjour: {
      user: "Bonjour Jouvi, fais mon point du matin",
      reply: "Bonjour ! Aujourd’hui c’est l’anniversaire de votre petit-fils Léo (12 ans). Côté pilulier : Paracétamol prévu à 06h00. Côté agenda : dentiste à 15h00. Et voici les 3 grands titres franceinfo du matin.",
      action: "Bonjour Jouvi · Résumé vocal complet du matin",
      danger: false
    },
    rdv: {
      user: "Note mon rendez-vous chez le docteur Martin jeudi à 15h",
      reply: "C’est enregistré dans votre agenda : « Rendez-vous docteur Martin », jeudi à 15h00 pour 1 heure. Aucun conflit trouvé sur ce créneau.",
      action: "Agenda · Rendez-vous vérifié et enregistré",
      danger: false
    },
    sms: {
      user: "Envoie un SMS à ma fille pour lui dire que tout va bien",
      reply: "J’ai préparé le SMS pour Sophie (ma fille) : « Bonjour, un petit message pour te dire que tout va bien aujourd’hui ! ». Voulez-vous que je l’envoie ?",
      action: "SMS sécurisé · En attente de votre confirmation",
      danger: false
    },
    courrier: {
      user: "Explique-moi simplement ce courrier papier",
      reply: "1) Il vient de votre mutuelle. 2) C’est votre nouvelle carte de tiers payant. 3) Aucune somme à payer et aucune démarche urgente. 4) Courrier cohérent, aucun signe d’arnaque.",
      action: "Courrier lu · Garder dans le carnet ou envoyer à un proche",
      danger: false
    },
    medoc: {
      user: "Ai-je pris mon médicament de ce matin ?",
      reply: "Déjà validé aujourd’hui : Vitamine D (Matin, pris à 08h32). Il reste votre comprimé du soir prévu à 20h00 : je vous le rappellerai à voix haute.",
      action: "Pilulier · Rappel quotidien actif à 20h00",
      danger: false
    },
    radio: {
      user: "Mets Nostalgie et arrête la radio dans 30 minutes",
      reply: "Je lance Nostalgie en direct et je programme l’arrêt automatique dans 30 minutes. La radio continuera même si votre écran s’éteint.",
      action: "Radio · Nostalgie (Direct) · Minuterie 30 min",
      danger: false
    },
    actus: {
      user: "Quelles sont les actualités du jour ?",
      reply: "Voici les principaux titres du jour selon franceinfo : 1. Prévisions météo calmes sur la majeure partie du pays. 2. Les conseils santé pour bien préparer l’hiver. Souhaitez-vous écouter la suite ?",
      action: "Actualités · Source franceinfo en direct",
      danger: false
    },
    arnaque: {
      user: "J’ai reçu un SMS Chronopost avec un lien bit.ly, est-ce une arnaque ?",
      reply: "Feu rouge : forte suspicion d’arnaque. Le message combine un colis, un lien raccourci qui masque la vraie adresse et un expéditeur inconnu. Ne cliquez pas dessus et supprimez-le.",
      action: "Feu rouge · Ne cliquez sur aucun lien",
      danger: true
    },
    proches: {
      user: "Rassurer mes proches",
      reply: "Votre fiche Mes proches & Urgence est prête. Touchez « Tout va bien aujourd’hui » pour envoyer un petit message rassurant à Sophie.",
      action: "Mes proches · SMS rassurant prêt en 1 appui",
      danger: false
    },
    loupe: {
      user: "Ouvre la loupe de lecture",
      reply: "La loupe est ouverte au zoom 2x avec la lampe disponible et le contraste renforcé jaune sur noir. Touchez « Figer l’image » pour lire sans trembler.",
      action: "Loupe · Zoom 2,0x · Mise au point tactile active",
      danger: false
    },
    minuteur: {
      user: "Mets un minuteur de 12 minutes pour les pâtes",
      reply: "C’est lancé : minuteur « Pâtes » réglé sur 12 minutes. Je vous préviendrai avec une sonnerie claire et à voix haute.",
      action: "Minuteur cuisine · 12:00 en cours",
      danger: false
    },
    carnet: {
      user: "Ajoute des œufs et du lait à ma liste de courses",
      reply: "C’est ajouté dans votre liste « Courses » : œufs, lait. Vous pourrez la retrouver dans Mon carnet même sans Internet.",
      action: "Carnet · Liste « Courses » mise à jour",
      danger: false
    }
  };

  const demoChat = document.getElementById("demo-chat");
  const demoStatus = document.getElementById("demo-status");
  const demoForm = document.getElementById("demo-form");
  const demoInput = document.getElementById("demo-input");
  const demoSpeakBtn = document.getElementById("demo-speak-btn");
  let lastReplyText = "Bonjour ! Touchez un exemple ci-dessous ou écrivez votre demande pour voir comment je vous aide au quotidien.";

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function showDemoExchange(userText, replyText, actionText, isDanger) {
    lastReplyText = replyText;
    demoStatus.textContent = "Réponse prête";
    demoChat.innerHTML =
      '<div class="bubble bubble--user">'
      + '<span class="bubble__who">VOUS</span>'
      + '<p>' + escapeHtml(userText) + '</p>'
      + '</div>'
      + '<div class="bubble bubble--jouvi">'
      + '<span class="bubble__who">JOUVI</span>'
      + '<p>' + escapeHtml(replyText) + '</p>'
      + (actionText ? '<div class="bubble__action' + (isDanger ? ' bubble__action--danger' : '') + '">' + escapeHtml(actionText) + '</div>' : '')
      + '</div>';
    demoChat.scrollTop = demoChat.scrollHeight;
  }

  function runScenario(key) {
    const s = SCENARIOS[key] || SCENARIOS.rdv;
    document.querySelectorAll(".preset-chip").forEach((c) => {
      c.classList.toggle("is-active", c.dataset.scenario === key);
    });
    showDemoExchange(s.user, s.reply, s.action, s.danger);
  }

  document.querySelectorAll(".preset-chip").forEach((chip) => {
    chip.addEventListener("click", () => runScenario(chip.dataset.scenario));
  });

  detailTryBtn.addEventListener("click", () => {
    runScenario(currentToolId);
    document.getElementById("essayer").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  demoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = demoInput.value.trim();
    if (!raw) return;
    const n = raw.toLowerCase();
    demoInput.value = "";
    if (/arnaque|colis|amende|bit\.ly|banque|suspect/.test(n)) {
      const res = analyzeScamLocal(raw);
      showDemoExchange(raw, res.title + ". " + res.summary, res.badge, res.level === "red");
    } else if (/rendez|rdv|agenda|dentiste|docteur|m[eé]decin/.test(n)) {
      showDemoExchange(raw, "C’est noté ! Je vérifie qu’il n’y a aucun conflit d’horaire et j’enregistre ce rendez-vous directement dans votre agenda Android.", "Agenda · Création vérifiée", false);
    } else if (/sms|message|fille|fils|envoyer|pr[eé]venir/.test(n)) {
      showDemoExchange(raw, "J’ai préparé votre SMS avec vos mots. Relisez-le tranquillement puis touchez « Envoyer » pour confirmer.", "SMS · Confirmation requise avant envoi", false);
    } else if (/radio|france inter|rtl|nostalgie|fip/.test(n)) {
      showDemoExchange(raw, "Je lance votre station en direct. Elle continuera de jouer même lorsque l’écran s’éteint.", "Radio · Lecture en direct", false);
    } else if (/m[eé]dicament|pilule|comprim|prise|pilulier/.test(n)) {
      showDemoExchange(raw, "Je vérifie votre pilulier local : vos prises validées aujourd’hui sont enregistrées et le prochain rappel est programmé.", "Pilulier · Suivi chiffré sur ce téléphone", false);
    } else if (/minuteur|cuisson|minutes|p[aâ]tes/.test(n)) {
      showDemoExchange(raw, "Minuteur cuisine lancé ! Vous verrez le gros décompte à l’écran et j’annoncerai la fin à voix haute.", "Minuteur · Décompte actif", false);
    } else if (/actu|nouvelle|info/.test(n)) {
      runScenario("actus");
    } else {
      showDemoExchange(raw, "Dans l’application Jouvi sur votre téléphone, je vous réponds à voix haute en français simple, avec un bouton « Plus simple » si besoin et des actions en 1 clic.", "Compagnon vocal · Réponse claire et patiente", false);
    }
  });

  demoSpeakBtn.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) {
      demoStatus.textContent = "Synthèse vocale non disponible dans ce navigateur";
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(lastReplyText);
    utter.lang = "fr-FR";
    utter.rate = 0.92;
    utter.onstart = () => { demoStatus.textContent = "Jouvi vous lit la réponse…"; };
    utter.onend = () => { demoStatus.textContent = "Prêt à vous écouter"; };
    window.speechSynthesis.speak(utter);
  });

  // --- 6. Atelier interactif Anti-Arnaque (reprend les règles réelles de SmsScamDetector.java) ---
  const SCAM_SAMPLES = {
    colis: "CHRONOPOST : Votre colis n°FR88412 est bloqué au centre de tri. Reprogrammez la livraison sous 24h sur https://bit.ly/suivi-colis-fr",
    banque: "URGENT : Votre conseiller bancaire a détecté un virement suspect. Votre carte est bloquée, appelez immédiatement le 08 99 42 10 20 ou achetez un coupon PCS.",
    famille: "Coucou maman, on passe dimanche midi avec une tarte aux pommes ! Appelle-moi quand tu as un moment."
  };

  function normalizeFr(text) {
    return (text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  function analyzeScamLocal(raw) {
    const clean = (raw || "").trim();
    const norm = normalizeFr(clean);
    const reasons = [];
    let score = 0;

    if (/(https?:\/\/|www\.|\b[a-z0-9-]+\.(?:xyz|top|club|info|online|site|click|link|cc|ly)\b)/i.test(clean)) {
      score += 2;
      reasons.push("Contient un lien Internet cliquable");
    }
    if (/\b(?:bit\.ly|tinyurl\.com|t\.co|goo\.gl|shorturl\.at|is\.gd|cutt\.ly|rb\.gy)\//i.test(clean)) {
      score += 2;
      reasons.push("Utilise un lien raccourci qui masque la vraie adresse");
    }
    if (/(colis|livraison|chronopost|mondial relay|la poste|antai|amende|ameli|carte vitale|impots|cpf)/.test(norm)) {
      score += 2;
      reasons.push("Évoque un colis, une amende ou un organisme public");
    }
    if (/(compte bloque|carte bloquee|sous 24h|sous 48h|urgent|immediatement|conseiller bancaire|virement suspect|coupon pcs|transcash|carte cadeau|reprogrammez)/.test(norm)) {
      score += 2;
      reasons.push("Utilise un ton d’urgence, bancaire ou demande un paiement inhabituel");
    }
    if (/\b08\s*9\d(?:[ .-]?\d{2}){3}\b/.test(clean)) {
      score += 2;
      reasons.push("Indique un numéro surtaxé (089x)");
    }

    if (score >= 4) {
      return {
        level: "red",
        title: "Feu rouge · Forte suspicion d’arnaque",
        badge: "Feu rouge · Probable arnaque",
        summary: "Ce message cumule plusieurs signes classiques d’escroquerie.",
        reasons,
        tip: "Conseil Jouvi : ne cliquez sur aucun lien, ne rappelez pas le numéro indiqué et ne communiquez aucun code bancaire."
      };
    }
    if (score >= 2) {
      return {
        level: "orange",
        title: "Feu orange · Prudence, à vérifier",
        badge: "Feu orange · À vérifier",
        summary: "Certains éléments méritent une vérification avant d’agir.",
        reasons,
        tip: "Conseil Jouvi : contactez l’organisme par son numéro habituel (sur votre carte ou facture), jamais via le lien du message."
      };
    }
    return {
      level: "green",
      title: "Feu vert · Aucun indice classique détecté",
      badge: "Feu vert · Rassurant en apparence",
      summary: "L’analyse locale n’a repéré aucun piège habituel dans ce texte.",
      reasons: ["Aucun lien suspect, numéro surtaxé ni menace urgente repérés"],
      tip: "Reste toujours prudent : en cas de demande d’argent ou de code, appelez directement la personne."
    };
  }

  const scamInput = document.getElementById("scam-input");
  const scamCheckBtn = document.getElementById("scam-check-btn");
  const verdictLight = document.getElementById("verdict-light");
  const verdictTitle = document.getElementById("verdict-title");
  const verdictSummary = document.getElementById("verdict-summary");
  const verdictReasons = document.getElementById("verdict-reasons");
  const verdictTip = document.getElementById("verdict-tip");

  function displayScamResult() {
    const raw = scamInput.value.trim();
    if (!raw) {
      scamInput.focus();
      return;
    }
    const res = analyzeScamLocal(raw);
    verdictLight.className = "verdict-light verdict-light--" + res.level;
    verdictTitle.textContent = res.title;
    verdictSummary.textContent = res.summary;
    verdictReasons.innerHTML = res.reasons.map((r) => "<li>" + escapeHtml(r) + "</li>").join("");
    verdictTip.textContent = res.tip;
  }

  document.querySelectorAll("[data-scam]").forEach((btn) => {
    btn.addEventListener("click", () => {
      scamInput.value = SCAM_SAMPLES[btn.dataset.scam] || "";
      displayScamResult();
    });
  });
  scamCheckBtn.addEventListener("click", displayScamResult);

  // --- 7. Menu mobile accessible ---
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!open));
      mobileNav.hidden = open;
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // --- 8. Générateur de message de demande de présentation à domicile ---
  const copyRequestBtn = document.getElementById("copy-request-btn");
  const copyFeedback = document.getElementById("copy-feedback");
  if (copyRequestBtn && copyFeedback) {
    copyRequestBtn.addEventListener("click", () => {
      const checked = Array.from(document.querySelectorAll("#need-checks input:checked"))
        .map((el) => el.value);
      const needsText = checked.length
        ? checked.join(", ")
        : "une découverte générale de Jouvi";
      const message = "Bonjour, je souhaiterais organiser une présentation et l’installation de Jouvi à domicile. Ce qui nous intéresse le plus : " + needsText + ". Quelles seraient vos disponibilités ?";

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(message).then(() => {
          copyFeedback.textContent = "Message copié ! Vous pouvez le coller directement dans un SMS, WhatsApp ou e-mail.";
        }).catch(() => {
          copyFeedback.textContent = message;
        });
      } else {
        copyFeedback.textContent = message;
      }
    });
  }

  // --- 9. Détection automatique de la dernière version publiée (v1/direct/stable) ---
  fetch("v1/direct/stable", { cache: "no-store" })
    .then((res) => (res.ok ? res.json() : null))
    .then((manifest) => {
      if (!manifest || !manifest.versionName || !manifest.apkPath) return;
      const version = String(manifest.versionName);
      const sizeMb = manifest.sizeBytes
        ? (manifest.sizeBytes / (1024 * 1024)).toFixed(1).replace(".", ",") + " Mo"
        : "";
      const apkHref = String(manifest.apkPath).replace(/^\/+/, "");

      const demoLabel = document.getElementById("demo-version-label");
      if (demoLabel) demoLabel.textContent = "Jouvi " + version + " · Démo en direct";

      const eyebrow = document.getElementById("dl-eyebrow");
      if (eyebrow) eyebrow.textContent = "PRÉSENTATION & INSTALLATION · JOUVI " + version;

      const apkBtn = document.getElementById("dl-apk-btn");
      if (apkBtn) {
        apkBtn.href = apkHref;
        apkBtn.textContent = "Télécharger Jouvi " + version + (sizeMb ? " (" + sizeMb + ")" : " (APK)");
      }

      const meta = document.getElementById("dl-meta");
      if (meta && sizeMb) {
        meta.textContent = "Version " + version + " · " + sizeMb
          + " · Android 10+ · Aligné 16 Kio · Mises à jour automatiques signées · Données chiffrées en local";
      }

      const footerLink = document.getElementById("footer-version-link");
      if (footerLink) footerLink.textContent = "Présentation & " + version;
    })
    .catch(() => { /* Conserver le lien statique par défaut en cas d'échec réseau */ });
})();