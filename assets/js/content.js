// All copy for the site, French and English. Figures come only from the owner's archive
// (malik-memory archive/*.md, find-travail france/projects.md), checked 2026-12-12.
// OGP: only the approved line, always "backtest". Teams digest: the person is never named.
// Mission Control: no returns, no account values.
window.SITE = {
  ui: {
    fr: {
      navCity: "La ville", navBooks: "La bibliothèque", profile: "Mon profil", back: "Retour aux projets",
      mapKicker: "Burhanuddin HOZEFA · Agents IA",
      mapTitle: "9 projets. <b>Un seul système.</b>",
      mapHint: "Glissez pour tourner, touchez un projet ou la vitre",
      vSkip: "Passer", vLoading: "Chargement de la vidéo", vSoundOn: "Activer le son", vReplay: "Voir la vidéo",
      lgBuild: "construit par Dev Sensei", lgFeed: "envoie des idées", lgBranch: "même filiale (PME)",
      openProject: "Voir le projet", close: "Fermer", prev: "Projet précédent", next: "Projet suivant", home: "Vue d'ensemble",
      howProfile: "Ma méthode : une équipe d'agents IA",
      photos: "Photos", shots: "Captures réelles", shotsHint: "Touchez pour agrandir",
      navProjects: "Projets", navTour: "Visite guidée", navContact: "Contact",
      heroKicker: "Jeune diplômé · Agents IA · Automatisation",
      heroTitle: "Je construis des agents IA<br>qui font vraiment le travail.",
      heroSub: "Neuf projets construits avec Claude, de l'idée au produit en service. Des résultats réels, mesurés, et une méthode que vous pouvez reproduire.",
      ctaProjects: "Voir les projets", ctaTour: "Visite guidée", ctaContact: "Me contacter",
      targets: "Je vise : agents IA et Forward Deployed Engineer, puis ML en finance, conseil, PO / PM.",
      statsTitle: "En chiffres",
      howTitle: "Comment je construis",
      howSub: "Chaque projet passe par la même chaîne, tenue par mon équipe d'agents IA. Rien n'est codé avant d'avoir été challengé et planifié.",
      problem: "Le problème", does: "Ce que ça fait", gains: "Ce que ça rapporte", money: "Argent", time: "Temps", life: "Au-delà de l'argent",
      status: "Statut", stack: "Construit avec", repro: "Le reproduire vous-même", why: "Pourquoi vous allez l'aimer",
      more: "Fiche produit complète", less: "Réduire", link: "Lien direct",
      demo: "Données de démonstration",
      trustTitle: "Des chiffres honnêtes",
      trust: "Chaque chiffre de ce site est réel et daté. Un backtest est appelé backtest. Aucune donnée personnelle de tiers n'est affichée.",
      contactTitle: "Parlons de votre prochain agent.",
      contactSub: "Disponible pour un CDI. Je réponds sous 24 h.",
      email: "Écrire un e-mail", linkedin: "LinkedIn",
      legal: "Mentions légales", madeWith: "Conçu et construit avec Claude et mon équipe Dev Sensei.",
      morph: "Survolez ou touchez la photo",
      tourSoon: "La visite guidée arrive très bientôt."
    },
    en: {
      navCity: "The city", navBooks: "Bookshelf", profile: "My profile", back: "Back to projects",
      mapKicker: "Burhanuddin HOZEFA · AI agents",
      mapTitle: "9 projects. <b>One system.</b>",
      mapHint: "Swipe to turn, tap a project or the glass",
      vSkip: "Skip", vLoading: "Loading the video", vSoundOn: "Sound on", vReplay: "Watch the video (in French)",
      lgBuild: "built by Dev Sensei", lgFeed: "sends ideas", lgBranch: "same branch (SMBs)",
      openProject: "Open the project", close: "Close", prev: "Previous project", next: "Next project", home: "Overview",
      howProfile: "My method: a team of AI agents",
      photos: "Photos", shots: "Real screenshots", shotsHint: "Tap to enlarge",
      navProjects: "Projects", navTour: "Guided tour", navContact: "Contact",
      heroKicker: "Recent graduate · AI agents · Automation",
      heroTitle: "I build AI agents<br>that actually do the work.",
      heroSub: "Nine projects built with Claude, from idea to product in daily use. Real, measured results, and a method you can reproduce.",
      ctaProjects: "See the projects", ctaTour: "Guided tour", ctaContact: "Get in touch",
      targets: "Looking for: AI agents and Forward Deployed Engineer roles, then ML in finance, consulting, PO / PM.",
      statsTitle: "By the numbers",
      howTitle: "How I build",
      howSub: "Every project goes through the same chain, run by my team of AI agents. Nothing is coded before it has been challenged and planned.",
      problem: "The problem", does: "What it does", gains: "What it brings", money: "Money", time: "Time", life: "Beyond money",
      status: "Status", stack: "Built with", repro: "Build it yourself", why: "Why you'll like it",
      more: "Full product sheet", less: "Show less", link: "Direct link",
      demo: "Demo data",
      trustTitle: "Honest numbers",
      trust: "Every figure on this site is real and dated. A backtest is called a backtest. No third party's personal data is shown.",
      contactTitle: "Let's talk about your next agent.",
      contactSub: "Open to a permanent role (CDI) in France. I reply within 24 hours.",
      email: "Send an email", linkedin: "LinkedIn",
      legal: "Legal notice", madeWith: "Designed and built with Claude and my Dev Sensei team.",
      morph: "Hover or tap the photo",
      tourSoon: "The guided tour is coming very soon."
    }
  },

  stats: [
    { v: 8, fr: "projets construits avec Claude", en: "projects built with Claude" },
    { v: 11, fr: "agents IA dans Find Travail", en: "AI agents in Find Travail" },
    { v: -73, suf: "%", fr: "de coût du gaspillage sur une branche pilote (backtest)", en: "waste cost at a pilot branch (backtest)" },
    { v: -60, suf: "%", fr: "de temps de lecture Teams (5 h → 2 h / semaine)", en: "Teams reading time (5 h → 2 h a week)" }
  ],

  how: [
    { n: "Nova", c: "#a78bfa", fr: "L'idée, poussée au maximum", en: "The idea, pushed to the max" },
    { n: "Rex", c: "#f87171", fr: "Le test de réalité : coût, légal, RGPD", en: "Reality check: cost, legal, GDPR" },
    { n: "Atlas", c: "#60a5fa", fr: "Le plan, vérifié point par point", en: "The plan, checked line by line" },
    { n: "David", c: "#e58fb0", fr: "Le design, clair même pour un enfant", en: "The design, clear even to a child" },
    { n: "Forge", c: "#fbbf24", fr: "La construction, plan d'abord", en: "The build, plan first" },
    { n: "Serenity", c: "#34d399", fr: "Les tests de bout en bout", en: "End-to-end tests" },
    { n: "Plato", c: "#e5e7eb", fr: "La mémoire de tout ce qui a été fait", en: "Memory of everything done" }
  ],

  // home map: one big real number per project (same figures as the specs below)
  map: {
    "find-travail": { icon: "brief", v: "11", fr: "agents", en: "agents" },
    "anti-gaspi": { icon: "leaf", v: "−73 %", en_v: "−73%", fr: "gaspillage · backtest", en: "waste · backtest" },
    "dev-sensei": { icon: "tower", v: "8", fr: "agents au siège", en: "HQ agents" },
    "opt-lab": { icon: "bolt", v: "20", fr: "optimisations", en: "optimisations" },
    "reel-brain": { icon: "play", v: "20", fr: "images / reel", en: "frames / reel" },
    "teams-digest": { icon: "chat", v: "−60 %", en_v: "−60%", fr: "temps de lecture", en: "reading time" },
    "mission-control": { icon: "chart", v: "7", fr: "agents planifiés", en: "scheduled agents" },
    "lead-finder": { icon: "search", v: "730", fr: "prospects", en: "leads" },
    "academy": { icon: "cap", v: "45", fr: "missions", en: "missions" }
  },

  // real screenshots of the dashboards as built (Find Travail offers are demo data; counts are real)
  shots: {
    "find-travail": [
      { f: "ft-today", w: 1280, h: 800, fr: "L'app Find Travail : le résultat du travail de nuit des agents", en: "The Find Travail app: what the agents did overnight" },
      { f: "ft-charts", w: 1160, h: 720, fr: "De 913 offres collectées à la liste du jour", en: "From 913 offers collected to today's list" },
      { f: "ft-list", w: 1160, h: 420, fr: "La liste du jour, classée (offres de démonstration)", en: "Today's ranked list (demo offers)" }
    ],
    "dev-sensei": [
      { f: "loops-map", w: 1280, h: 800, fr: "Des boucles dans des boucles : tous mes projets sur une seule carte", en: "Loops in loops: all my projects on one map" },
      { f: "city-day", w: 1280, h: 800, fr: "Dev Sensei City : un immeuble par entreprise", en: "Dev Sensei City: one building per company" },
      { f: "city-night", w: 1280, h: 800, fr: "La nuit, à l'heure de Paris", en: "At night, on Paris time" },
      { f: "city-books", w: 1280, h: 800, fr: "Devant le siège : la bibliothèque géante de Claude", en: "In front of headquarters: Claude's giant bookshelf" },
      { f: "city-hq", w: 1280, h: 800, fr: "Le siège en vue éclatée : un étage par agent", en: "Headquarters, exploded: one floor per agent" },
      { f: "opt-lab", w: 1280, h: 800, fr: "Claude Optimisations Lab : chaque astuce qui fait aller Claude plus loin", en: "Claude Optimisations Lab: every trick that makes Claude go further" }
    ],
    "opt-lab": [
      { f: "books", w: 1280, h: 800, fr: "La bibliothèque : chaque livre apprend un métier à Claude", en: "The bookshelf: each book teaches Claude one job" },
      { f: "books-open", w: 1280, h: 800, fr: "Un livre ouvert : une petite scène 3D montre ce qu'il fait", en: "An open book: a small 3D scene shows what it does" },
      { f: "books-loops", w: 1280, h: 800, fr: "Les boucles : chaque horloge est un travail que Claude répète seul", en: "The loops: each clock is a job Claude repeats on its own" },
      { f: "opt-lab", w: 1280, h: 800, fr: "Le tableau de bord : chaque optimisation, sa date et son effet", en: "The dashboard: every optimisation, its date and its effect" }
    ],
    "reel-brain": [
      { f: "reel-lab", w: 1280, h: 800, fr: "Reel Brain Lab : les 34 reels analysés, en 3D", en: "Reel Brain Lab: the 34 reels analysed, in 3D" }
    ],
    "academy": [
      { f: "academy", w: 1280, h: 800, fr: "Les 45 missions en orbite autour du parcours", en: "The 45 missions in orbit around the path" },
      { f: "academy-orbits", w: 1280, h: 800, fr: "Les six thèmes et les 12 certificats visés", en: "The six topics and the 12 certificates to earn" }
    ]
  },

  projects: [
    {
      id: "find-travail", name: "Find Travail", color: "#38bdf8", visual: "findtravail",
      eyebrow: { fr: "Agents IA · Recherche d'emploi", en: "AI agents · Job search" },
      tagline: { fr: "Onze agents IA qui cherchent, trient et préparent mes candidatures pendant que je dors.", en: "Eleven AI agents that find, rank and prepare my job applications while I sleep." },
      specs: [
        { v: "11", fr: "agents spécialisés", en: "specialised agents" },
        { v: "3×", fr: "mises à jour par jour", en: "updates a day" },
        { v: "1 045 → 23", en_v: "1,045 → 23", fr: "offres collectées → offres retenues (1er run complet)", en: "offers collected → offers listed (first full run)" }
      ],
      problem: { fr: "Chercher un CDI en France, c'est des dizaines de sites, des centaines d'offres et des heures de tri avant d'écrire la moindre lettre.", en: "Looking for a permanent job in France means dozens of sites, hundreds of offers and hours of sorting before writing a single letter." },
      does: {
        fr: ["Collecte chaque nuit les offres des job boards, des sites carrières et de YC", "Note chaque offre selon mon profil et ne garde qu'une courte liste du jour (20 à 25)", "Écrit un CV et une lettre en français sur mesure, relus par un contrôle à 5 lecteurs", "Suit chaque candidature et prépare les relances, sans jamais rien envoyer seul"],
        en: ["Collects offers from job boards, career sites and YC every night", "Scores each offer against my profile and keeps a short daily list (20 to 25)", "Writes a tailored French CV and cover letter, reviewed by a 5-reader check", "Tracks every application and drafts follow-ups, and never sends anything on its own"]
      },
      gains: {
        money: { fr: "0 € de plus par mois : tourne dans mon abonnement Claude, avec GitHub gratuit.", en: "€0 extra a month: runs inside my Claude plan, with free GitHub." },
        time: { fr: "Je lis 23 offres pertinentes au lieu de plus de 1 000.", en: "I read 23 relevant offers instead of more than 1,000." },
        life: { fr: "Une recherche calme et mesurable, et une vraie expérience de système multi-agents en production.", en: "A calm, measurable search, and real hands-on experience of a multi-agent system in production." }
      },
      status: { fr: "En service depuis le 11 décembre 2026 : équipe de nuit sur GitHub Actions + tâches Claude planifiées.", en: "Live since 11 December 2026: night shift on GitHub Actions plus scheduled Claude runs." },
      stack: ["Claude Opus", "Claude Code", "Multi-agents", "GitHub Actions", "Python", "career-ops (open source)"],
      repro: {
        fr: ["Partir de career-ops (github.com/santifer/career-ops, licence MIT)", "Ajouter son CV, ses métiers cibles et ses filtres", "Programmer une GitHub Action de nuit qui collecte les offres", "Lancer des tâches Claude planifiées qui notent et rédigent", "Toujours relire et envoyer soi-même"],
        en: ["Start from career-ops (github.com/santifer/career-ops, MIT licence)", "Add your CV, target roles and filters", "Schedule a nightly GitHub Action that collects offers", "Run scheduled Claude tasks that score and draft", "Always review and send yourself"]
      },
      why: { fr: "Il traite la recherche d'emploi comme un pipeline produit : mesurable, répétable, et humain, car rien ne part sans moi.", en: "It treats a job search like a product pipeline: measurable, repeatable and humane, because nothing goes out without me." }
    },
    {
      id: "anti-gaspi", name: "Anti-Gaspi Poulet", color: "#fb923c", visual: "antigaspi",
      eyebrow: { fr: "Agent IA · Restauration · Client réel", en: "AI agent · Food retail · Real client" },
      tagline: { fr: "Prévoir combien de poulets commander, branche par branche, pour arrêter de jeter.", en: "Forecast how many chickens to order, branch by branch, and stop throwing food away." },
      specs: [
        { v: "−73 %", en_v: "−73%", fr: "de coût du gaspillage sur une branche pilote (backtest)", en: "waste cost at a pilot branch (backtest)" },
        { v: "12", fr: "branches en Île-de-France", en: "branches in Île-de-France" },
        { v: "✓", fr: "prototype accepté par le client", en: "prototype accepted by the client" }
      ],
      problem: { fr: "Une chaîne de 12 rôtisseries jette des poulets invendus chaque soir. Les commandes se faisaient au feeling.", en: "A 12-branch rotisserie chain throws away unsold chickens every night. Orders were based on gut feeling." },
      does: {
        fr: ["Prévoit les ventes de chaque branche (même jour de semaine + marge de sécurité)", "Une page par branche et une vue réseau pour le gérant", "Une commande WhatsApp groupée par zone de livraison, déjà rédigée", "Un agent Claude qui explique et ajuste la commande"],
        en: ["Forecasts each branch's sales (same weekday plus a safety margin)", "One page per branch and a network view for the manager", "One grouped WhatsApp order per delivery zone, already written", "A Claude agent that explains and adjusts the order"]
      },
      gains: {
        money: { fr: "−73 % de coût du gaspillage sur une branche pilote (backtest sur les données réelles du gérant).", en: "−73% waste cost at a pilot branch (backtest on the manager's real data)." },
        time: { fr: "La commande du soir est préparée pour chaque zone, il ne reste qu'à l'envoyer.", en: "The evening order is prepared for each zone, ready to send." },
        life: { fr: "Moins de nourriture jetée, et un gérant qui décide sur des chiffres.", en: "Less food thrown away, and a manager who decides on numbers." }
      },
      status: { fr: "Prototype accepté par le client. La vraie plateforme est en développement.", en: "Prototype accepted by the client. The real platform is in development." },
      stack: ["Claude (tool use)", "JavaScript", "Prévision", "Backtest", "WhatsApp"],
      repro: {
        fr: ["Noter les ventes et invendus de chaque jour, par branche", "Prévoir : moyenne du même jour de semaine + une marge", "Faire un backtest sur l'historique avant d'y croire", "Générer le message fournisseur automatiquement", "Commencer par une seule branche pilote"],
        en: ["Log daily sales and leftovers per branch", "Forecast: same-weekday average plus a margin", "Backtest on past data before trusting it", "Generate the supplier message automatically", "Start with a single pilot branch"]
      },
      why: { fr: "Un modèle simple, un vrai client, un impact mesurable sur le gaspillage.", en: "A simple model, a real client, a measurable impact on waste." }
    },
    {
      id: "dev-sensei", name: "Dev Sensei", color: "#a78bfa", visual: "devsensei",
      eyebrow: { fr: "Système multi-agents · Ma méthode", en: "Multi-agent system · My method" },
      tagline: { fr: "Ma propre entreprise d'IA : huit employés agents qui transforment une idée en produit qui marche.", en: "My own AI company: eight agent employees that turn an idea into a working product." },
      specs: [
        { v: "8", fr: "agents au siège", en: "agents at headquarters" },
        { v: "3D", fr: "ville vivante de mes entreprises", en: "live city of my companies" },
        { v: "1", fr: "mémoire partagée par tous", en: "memory shared by all" }
      ],
      problem: { fr: "Seul avec une IA, les idées se perdent, les plans sautent des étapes et chaque conversation repart de zéro.", en: "Alone with an AI, ideas get lost, plans skip steps and every chat starts from zero." },
      does: {
        fr: ["Malik (PDG) reçoit chaque demande et la confie au bon agent", "Nova imagine, Rex challenge (coût, légal, RGPD), Atlas planifie, David dessine", "Forge construit après un plan validé, Serenity teste, Plato archive", "Chaque projet qui grandit devient une filiale, visible dans une ville 3D où les robots s'allument quand ils travaillent"],
        en: ["Malik (CEO) takes every request and hands it to the right agent", "Nova imagines, Rex challenges (cost, legal, GDPR), Atlas plans, David designs", "Forge builds after an approved plan, Serenity tests, Plato archives", "Each project that grows becomes a branch company, shown in a 3D city where robots light up when they work"]
      },
      gains: {
        money: { fr: "0 € de plus : abonnement Claude et GitHub gratuit.", en: "€0 extra: Claude plan and free GitHub." },
        time: { fr: "Une méthode réutilisée sur chaque projet, sans repartir de zéro.", en: "One method reused on every project, never starting from zero." },
        life: { fr: "Rien n'est oublié entre deux conversations, et chaque idée passe un test de réalité honnête.", en: "Nothing is forgotten between chats, and every idea gets an honest reality check." }
      },
      status: { fr: "Actif. Ce site a été conçu par cette équipe.", en: "Active. This website was designed by this team." },
      stack: ["Claude Skills", "Claude Code subagents", "GitHub", "three.js", "Artifacts database"],
      repo: "https://github.com/hburhan786/EntAI",
      inside: [
        { n: { fr: "Des boucles dans des boucles", en: "Loops in loops" }, fr: "Une carte à explorer : chaque projet est un petit train dans une boucle plus grande.", en: "A map to explore: each project is a small train inside a bigger loop.", href: "boucles/", hrefEn: "boucles/en.html", go: { fr: "Explorer les boucles →", en: "Explore the loops →" } },
        { n: "Dev Sensei City", fr: "Une ville 3D où chaque entreprise est un immeuble et chaque agent un robot qui s'allume quand il travaille.", en: "A 3D city where each company is a building and each agent a robot that lights up when it works.", tour: true },
        { n: "Claude Optimisations Lab", fr: "Le labo qui rend Claude plus efficace : mémoire, modèles, outils testés et gardés ou rejetés.", en: "The lab that makes Claude more efficient: memory, models, tools tested and kept or dropped." },
        { n: "Journal + mémoire", fr: "Un journal partagé et une archive : chaque conversation sait ce que les autres ont fait.", en: "A shared journal and archive: every chat knows what the others did." },
        { n: "Filiales", fr: "Chaque projet qui grandit devient une entreprise avec son manager : Find Travail, Reel Brain, Trading, IT pour PME, Academy.", en: "Each project that grows becomes a company with its manager: Find Travail, Reel Brain, Trading, IT for small businesses, Academy." }
      ],
      repro: {
        fr: ["Ouvrir le dépôt public github.com/hburhan786/EntAI", "Copier le dossier skills/ dans vos Skills Claude", "Copier claude-code/agents/ dans ~/.claude/agents", "Mettre \"agent\": \"malik\" dans vos réglages Claude Code", "Écrire « Malik, nouvelle idée : … »"],
        en: ["Open the public repo github.com/hburhan786/EntAI", "Copy the skills/ folder into your Claude Skills", "Copy claude-code/agents/ into ~/.claude/agents", "Set \"agent\": \"malik\" in your Claude Code settings", "Type \"Malik, new idea: …\""]
      },
      why: { fr: "Il montre comment manager des agents IA comme une vraie équipe, avec des rôles, des contre-pouvoirs et une mémoire.", en: "It shows how to manage AI agents like a real team, with roles, checks and balances, and memory." }
    },
    {
      id: "opt-lab", name: "Claude Optimisations Lab", color: "#a3e635", visual: "optlab",
      eyebrow: { fr: "Productivité IA · Labo", en: "AI productivity · Lab" },
      tagline: { fr: "Le labo qui fait aller Claude plus loin : chaque astuce testée, mesurée, puis gardée ou rejetée.", en: "The lab that makes Claude go further: every trick tested, measured, then kept or dropped." },
      specs: [
        { v: "20", fr: "optimisations en service", en: "optimisations live" },
        { v: "96", fr: "skills et outils rangés par métier", en: "skills and tools, shelved by job" },
        { v: "0 €", fr: "modèles de secours gratuits (Gemini)", en: "free fallback models (Gemini)" }
      ],
      problem: { fr: "Un abonnement Claude a une limite par semaine. Sans méthode, on la brûle en longues conversations et en outils à la mode qui n'apportent rien.", en: "A Claude plan has a weekly limit. Without a method you burn it on long chats and trendy tools that add nothing." },
      does: {
        fr: ["Mémoire : un seul cerveau partagé, un journal commun et une archive, pour ne jamais tout réexpliquer", "Tokens : passage de relais court au lieu de longues conversations, un CLAUDE.md par projet", "Modèles : le bon modèle par employé, et des modèles Gemini gratuits via OmniRoute pour les tâches simples", "Outils : chaque outil vu dans un reel est testé, puis gardé ou rejeté avec la raison"],
        en: ["Memory: one shared brain, a common journal and an archive, so nothing is explained twice", "Tokens: short handovers instead of long chats, a CLAUDE.md per project", "Models: the right model per employee, and free Gemini models through OmniRoute for simple jobs", "Tools: every tool seen in a reel is tested, then kept or dropped with the reason"]
      },
      gains: {
        money: { fr: "0 € de plus : modèles de secours gratuits, aucun outil payant.", en: "€0 extra: free fallback models, no paid tools." },
        time: { fr: "Les longues conversations sont remplacées par des passages de relais courts.", en: "Long chats are replaced by short handovers." },
        life: { fr: "Je sais ce qui marche vraiment, preuves à l'appui, au lieu de croire les promesses des reels.", en: "I know what really works, with proof, instead of trusting reel promises." }
      },
      status: { fr: "En service depuis le 12 décembre 2026 : un tableau de bord vivant, mis à jour à chaque décision.", en: "Live since 12 December 2026: a live dashboard, updated with every decision." },
      stack: ["Claude Code", "OmniRoute", "Gemini (gratuit)", "Hooks", "Artifacts database"],
      inside: [
        { n: { fr: "La bibliothèque", en: "The bookshelf" }, fr: "Un livre par skill : le meilleur est de face, les plans B attendent leur tour.", en: "One book per skill: the best one faces you, the backups wait their turn.", href: "bibliotheque/", hrefEn: "bibliotheque/en.html", go: { fr: "Ouvrir la bibliothèque →", en: "Open the bookshelf →" } },
        { n: { fr: "Les boucles", en: "The loops" }, fr: "Chaque horloge est un travail que Claude répète seul, avec son nom et son heure.", en: "Each clock is a job Claude repeats on its own, with its name and time.", href: "bibliotheque/#s-loops", hrefEn: "bibliotheque/en.html#s-loops", go: { fr: "Voir les horloges →", en: "See the clocks →" } }
      ],
      repro: {
        fr: ["Tenir une liste : chaque astuce avec sa date, son effet et son statut", "Écrire un CLAUDE.md dans chaque projet", "Couper les longues conversations par un résumé de passage", "Installer OmniRoute pour des modèles gratuits sur les tâches simples", "Tester chaque nouvel outil avant de le garder"],
        en: ["Keep a list: each trick with its date, effect and status", "Write a CLAUDE.md in every project", "Cut long chats with a handover summary", "Install OmniRoute for free models on simple jobs", "Test every new tool before keeping it"]
      },
      why: { fr: "Il prouve que je sais utiliser l'IA avec méthode et maîtriser son coût, pas seulement la faire tourner.", en: "It shows I can use AI with method and keep its cost under control, not just run it." }
    },
    {
      id: "reel-brain", name: "Reel Brain", color: "#22d3ee", visual: "reel",
      eyebrow: { fr: "Bot IA · Veille", en: "AI bot · Research" },
      tagline: { fr: "J'envoie un reel Instagram, je reçois une analyse honnête et un brief pour le construire.", en: "I send an Instagram reel and get an honest analysis plus a brief to build it." },
      specs: [
        { v: "~0,15 $", en_v: "~$0.15", fr: "de coût API par reel (mesuré)", en: "API cost per reel (measured)" },
        { v: "20", fr: "images extraites par reel", en: "frames pulled per reel" },
        { v: "24/7", fr: "en ligne sur Telegram", en: "live on Telegram" }
      ],
      problem: { fr: "Des dizaines de reels « IA » enregistrés, jamais revus, et impossible de savoir lesquels sont sérieux.", en: "Dozens of saved \"AI\" reels, never watched again, and no way to tell which ones are serious." },
      does: {
        fr: ["Télécharge le reel envoyé sur Telegram", "Transcrit l'audio et extrait jusqu'à 20 images", "Claude juge : légitime ou pas, utile pour moi, première étape", "/brief écrit un brief de construction ; un labo 3D suit chaque reel"],
        en: ["Downloads the reel sent on Telegram", "Transcribes the audio and pulls up to 20 frames", "Claude judges: legit or not, useful for me, first step", "/brief writes a build brief; a 3D lab tracks every reel"]
      },
      gains: {
        money: { fr: "Environ 0,15 $ d'API par reel (coût mesuré par le bot), hébergement environ 5 $ par mois.", en: "About $0.15 of API per reel (cost logged by the bot), hosting about $5 a month." },
        time: { fr: "Une analyse en une minute au lieu de recherches à la main.", en: "An analysis in a minute instead of manual research." },
        life: { fr: "Plusieurs projets de cette page sont nés d'un reel, ce site compris.", en: "Several projects on this page started from a reel, this website included." }
      },
      status: { fr: "En service depuis le 7 décembre 2026.", en: "Live since 7 December 2026." },
      stack: ["Python", "Telegram Bot API", "yt-dlp", "ffmpeg", "faster-whisper", "Claude API", "Railway"],
      repro: {
        fr: ["Créer un bot avec @BotFather sur Telegram", "Télécharger la vidéo avec yt-dlp", "Transcrire avec faster-whisper, extraire des images avec ffmpeg", "Envoyer texte + images à Claude avec une grille d'analyse", "Héberger sur Railway"],
        en: ["Create a bot with @BotFather on Telegram", "Download the video with yt-dlp", "Transcribe with faster-whisper, pull frames with ffmpeg", "Send text and frames to Claude with an analysis grid", "Host it on Railway"]
      },
      why: { fr: "Il transforme le scroll en veille utile : chaque vidéo devient une décision.", en: "It turns scrolling into useful research: every video becomes a decision." }
    },
    {
      id: "teams-digest", name: "Teams Digest", color: "#34d399", visual: "teams",
      eyebrow: { fr: "Power Automate + IA · Entreprise", en: "Power Automate + AI · Corporate" },
      tagline: { fr: "Un seul résumé par jour au lieu de 200 messages Teams.", en: "One daily digest instead of 200 Teams messages." },
      specs: [
        { v: "−60 %", en_v: "−60%", fr: "de temps de lecture", en: "reading time" },
        { v: "5 h → 2 h", fr: "par semaine", en: "a week" },
        { v: "~200", fr: "messages par jour filtrés", en: "messages a day filtered" }
      ],
      problem: { fr: "Une professionnelle de l'IT en grande entreprise passait 5 h par semaine à lire environ 5 groupes Teams très actifs.", en: "An IT professional in a large company spent 5 hours a week reading about 5 very busy Teams group chats." },
      does: {
        fr: ["Un flux Power Automate parcourt les groupes chaque jour", "Il garde seulement les messages qui la concernent", "Il envoie un seul e-mail récapitulatif", "Étape 2 prévue : un agent Python local qui résume encore mieux"],
        en: ["A Power Automate flow scans the group chats every day", "It keeps only the messages that concern her", "It sends one summary email", "Planned step 2: a local Python agent that summarises even better"]
      },
      gains: {
        money: null,
        time: { fr: "5 h → 2 h de lecture par semaine (−60 %), mesuré : 3 h rendues au vrai travail.", en: "5 h → 2 h of reading a week (−60%), measured: 3 hours given back to real work." },
        life: { fr: "Plus de notifications en continu, moins de stress, aucun message important manqué.", en: "No more constant notifications, less stress, no important message missed." }
      },
      status: { fr: "Étape 1 construite et utilisée chaque jour. Étape 2 (IA locale) prévue.", en: "Step 1 built and used every day. Step 2 (local AI) planned." },
      stack: ["Power Automate", "Microsoft Teams", "Outlook", "Python (prévu)"],
      repro: {
        fr: ["Créer un flux Power Automate planifié chaque jour", "Lister les messages des groupes choisis", "Filtrer par mentions et mots-clés", "Composer un e-mail HTML et l'envoyer", "Couper les notifications Teams"],
        en: ["Create a Power Automate flow scheduled daily", "List the messages of the chosen chats", "Filter by mentions and keywords", "Compose an HTML email and send it", "Turn off Teams notifications"]
      },
      why: { fr: "Petit outil, gros effet : la preuve que l'automatisation la plus utile est souvent la plus simple.", en: "Small tool, big effect: proof that the most useful automation is often the simplest." }
    },
    {
      id: "mission-control", name: "Mission Control", color: "#f472b6", visual: "mission",
      eyebrow: { fr: "Agents IA · Finance", en: "AI agents · Finance" },
      tagline: { fr: "Un bureau d'analyse IA : 7 agents planifiés qui préparent des notes de marché et vérifient leurs propres prédictions.", en: "An AI research desk: 7 scheduled agents that prepare market briefs and check their own predictions." },
      specs: [
        { v: "7", fr: "agents planifiés", en: "scheduled agents" },
        { v: "19 / 26", fr: "prédictions justes (petit échantillon)", en: "predictions right (small sample)" },
        { v: "↻", fr: "boucle de vérification", en: "self-check loop" }
      ],
      problem: { fr: "Suivre les marchés seul, c'est trop d'informations et aucun moyen de savoir si son analyse était juste.", en: "Following markets alone means too much information and no way to know whether your reading was right." },
      does: {
        fr: ["7 agents planifiés écrivent des notes de recherche et des missions", "Chaque prédiction est enregistrée puis vérifiée plus tard", "Objectif : des agents d'analyse, de stratégie et de backtest", "Je passe chaque ordre moi-même"],
        en: ["7 scheduled agents write research briefs and missions", "Every prediction is logged and checked later", "Goal: agents for analysis, strategy and backtesting", "I place every trade myself"]
      },
      gains: {
        money: { fr: "Volontairement non affiché : ce projet sert à apprendre, pas à promettre.", en: "Deliberately not shown: this project is about learning, not promises." },
        time: { fr: "Les notes du jour sont prêtes avant l'ouverture.", en: "The day's briefs are ready before the open." },
        life: { fr: "De la discipline et un historique honnête de mes analyses.", en: "Discipline, and an honest track record of my calls." }
      },
      status: { fr: "En pause depuis le 31 octobre 2026. Prochaine étape : agents de stratégie et de backtest. Pas un conseil financier.", en: "Paused since 31 October 2026. Next stage: strategy and backtesting agents. Not financial advice." },
      stack: ["Claude", "Tâches planifiées", "Multi-agents", "Artifact app"],
      repro: {
        fr: ["Définir 7 rôles (actualité, secteurs, risques, missions…)", "Les planifier comme tâches Claude à heure fixe", "Enregistrer chaque prédiction avec sa date", "Vérifier automatiquement chaque semaine", "Garder l'humain pour toute décision"],
        en: ["Define 7 roles (news, sectors, risk, missions…)", "Schedule them as Claude tasks at fixed times", "Log each prediction with its date", "Check them automatically every week", "Keep a human for every decision"]
      },
      why: { fr: "Une IA qui note ses propres erreurs : c'est la base de tout agent fiable.", en: "An AI that grades its own mistakes: the basis of any reliable agent." }
    },
    {
      id: "lead-finder", name: "Lead Finder", color: "#facc15", visual: "leads",
      eyebrow: { fr: "IA · Prospection locale", en: "AI · Local prospecting" },
      tagline: { fr: "10 778 commerces passés au crible, 730 prospects qualifiés, rangés dans Excel : ma prospection d'automatisation, faite par l'IA.", en: "10,778 businesses screened, 730 qualified leads, sorted in Excel: my automation prospecting, done with AI." },
      specs: [
        { v: "10 778 → 730", en_v: "10,778 → 730", fr: "établissements filtrés → prospects", en: "businesses screened → leads" },
        { v: "116", fr: "haute confiance", en: "high confidence" },
        { v: "139", fr: "propriétaires multi-sites", en: "multi-site owners" }
      ],
      problem: { fr: "Trouver les premiers clients d'automatisation pour de petits commerces, sans fichier ni budget.", en: "Finding the first automation clients among small shops, with no list and no budget." },
      does: {
        fr: ["Récupère tous les commerces alimentaires actifs du 94 via l'API publique recherche-entreprises.api.gouv.fr", "Filtre par enseigne et type de commerce (épiceries, restaurants, grossistes de cuisine d'Asie du Sud)", "Ajoute les téléphones publiés, dédoublonne par adresse, note la confiance", "Livre un fichier Excel : 48 villes, types, multi-sites, argumentaire et statut de suivi"],
        en: ["Pulls every active food business in the 94 area from the public API recherche-entreprises.api.gouv.fr", "Filters by trade name and type (South Asian cuisine grocery shops, restaurants, wholesalers)", "Adds published phone numbers, removes duplicates by address, scores confidence", "Delivers an Excel file: 48 towns, types, multi-site owners, pitch and follow-up status"]
      },
      gains: {
        money: { fr: "Un vivier de clients potentiels pour une activité d'automatisation.", en: "A pool of potential clients for an automation business." },
        time: { fr: "10 778 établissements triés automatiquement : un travail de plusieurs semaines à la main.", en: "10,778 businesses sorted automatically: weeks of work by hand." },
        life: { fr: "Aider des commerçants de mon entourage à gagner du temps.", en: "Helping local shop owners around me save time." }
      },
      status: { fr: "Liste terminée (48 villes). Prospection pas encore commencée.", en: "List done (48 towns). Outreach not started yet." },
      stack: ["Claude", "API publique (data.gouv)", "Python", "Excel", "Scoring"],
      repro: {
        fr: ["Définir le client idéal (secteur, zone, taille)", "Demander à Claude d'interroger recherche-entreprises.api.gouv.fr par code postal", "Filtrer par mots-clés d'enseigne et code d'activité", "Compléter avec les annuaires publics, dédoublonner, noter la confiance", "Exporter vers Excel avec une colonne statut, et démarrer par 3 à 5 cibles"],
        en: ["Define the ideal client (sector, area, size)", "Ask Claude to query recherche-entreprises.api.gouv.fr by postcode", "Filter by trade-name keywords and activity code", "Enrich from public directories, de-duplicate, score confidence", "Export to Excel with a status column, and start with 3 to 5 targets"]
      },
      why: { fr: "De la donnée brute à un plan commercial concret, sans outil payant.", en: "From raw data to a concrete sales plan, with no paid tool." }
    },
    {
      id: "academy", name: "AI Learning Academy", color: "#e5482f", visual: "academy",
      eyebrow: { fr: "Apprentissage · Gamification", en: "Learning · Gamification" },
      tagline: { fr: "Mon parcours IA en mode jeu : 45 missions, six thèmes et un coach.", en: "My AI learning path as a game: 45 missions, six topics and a coach." },
      specs: [
        { v: "45", fr: "missions", en: "missions" },
        { v: "6", fr: "thèmes, de la théorie à la preuve", en: "topics, from theory to proof" },
        { v: "0 €", en_v: "€0", fr: "cours gratuits, 12 certificats visés", en: "free courses, 12 certificates to earn" }
      ],
      problem: { fr: "Les cours en ligne s'empilent et on abandonne au bout d'une semaine.", en: "Online courses pile up and you give up after a week." },
      does: {
        fr: ["Planifie une mission par jour sur des cours gratuits (Anthropic, Hugging Face, OpenClassrooms)", "1 h en semaine, 2 h le week-end", "XP, série de jours, badges et missions « boss » sur mes propres projets", "Un coach « Ask Malik » répond aux questions sur les leçons"],
        en: ["Plans one mission a day on free courses (Anthropic, Hugging Face, OpenClassrooms)", "1 hour on weekdays, 2 at weekends", "XP, streaks, badges and \"boss\" missions on my own projects", "An \"Ask Malik\" coach answers questions about the lessons"]
      },
      gains: {
        money: { fr: "0 € : cours gratuits, inclus dans mon abonnement.", en: "€0: free courses, inside my plan." },
        time: { fr: "Un plan clair chaque jour, plus de temps perdu à choisir quoi apprendre.", en: "A clear plan every day, no more time lost choosing what to learn." },
        life: { fr: "Apprendre les fondamentaux de l'IA de façon régulière, et le prouver.", en: "Learning AI fundamentals steadily, and proving it." }
      },
      status: { fr: "Actif, objectif fin : janvier 2027.", en: "Active, target end: January 2027." },
      stack: ["Claude Academy", "Artifact app", "Canvas", "Artifacts database"],
      repro: {
        fr: ["Lister les cours gratuits sur academy.claude.com", "Les découper en sessions de 1 h", "Ajouter XP, séries et badges", "Un coach IA pour les questions", "Ne jamais casser la série"],
        en: ["List the free courses on academy.claude.com", "Split them into 1-hour sessions", "Add XP, streaks and badges", "An AI coach for questions", "Never break the streak"]
      },
      why: { fr: "La preuve que je continue d'apprendre, chaque jour, avec méthode.", en: "Proof that I keep learning every day, with method." }
    }
  ]
};
