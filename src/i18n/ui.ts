import { useLanguage } from "../lib/LanguageContext";

export type UiStrings = {
  langToggleLabel: string; // label shown on the button — the language it switches TO
  sidebar: {
    tagline: string;
    nav: { summary: string; history: string; exhibits: string; attachments: string; contact: string };
    backToTop: string;
    sectionNav: string;
    githubPrimary: string;
    linkedin: string;
    email: string;
  };
  hero: {
    viewExhibits: string;
    downloadCv: string;
    cvOtherLang: string;
    whoami: {
      role: string;
      roleVal: string;
      focus: string;
      focusVal: string;
      location: string;
      ctf: string;
      ctfVal: string;
      htbCpts: string;
      htbCptsVal: string;
      exhibits: string;
      exhibitsVal: (n: number) => string;
    };
  };
  history: { title: string; lede: string; experience: string; education: string; citations: string };
  exhibits: { title: string; lede: string };
  exhibitCard: { runDemo: string; hideDemo: string };
  impact: { critical: string; high: string; medium: string };
  attachments: { title: string; lede: string; inProgress: string; capabilities: string };
  contact: {
    tag: string;
    heading: string;
    body: (firstName: string) => string;
    linkedin: string;
    primary: string;
    secondary: string;
  };
  footer: { eof: string; backToTop: string };
  hashrecon: {
    liveDemo: string;
    step1: string;
    wordAria: string;
    wordPlaceholder: string;
    sendToCracker: string;
    step2: string;
    hashAria: string;
    hashPlaceholder: string;
    run: string;
    sample: (algo: string) => string;
    awaiting: string;
    unrecognized: string;
    detected: (algo: string) => string;
    target: (hash: string) => string;
    trying: (n: number) => string;
    matchFound: (attempts: number, ms: string) => string;
    exhausted: (attempts: number) => string;
    explainer: string;
  };
  portrecon: {
    simulatedDemo: string;
    targetLabel: string;
    scanning: string;
    scanAgain: string;
    runScan: string;
    colPort: string;
    colService: string;
    colState: string;
    colBanner: string;
    state: { open: string; closed: string; filtered: string };
    pressToStart: string;
    explainer: string;
  };
  ransomware: {
    steps: string[];
    samplePlaintext: string;
    liveDemo: string;
    sampleLabel: string;
    sampleAria: string;
    encrypting: string;
    simulateAttack: string;
    recoverWithKey: string;
    willAppear: string;
    generatingKeys: string;
    encryptedBanner: string;
    ciphertextLabel: string;
    wrappedKeyLabel: string;
    recoveredLabel: string;
    explainer: string;
  };
};

export const uiEn: UiStrings = {
  langToggleLabel: "Français",
  sidebar: {
    tagline: "security vault",
    nav: { summary: "summary", history: "history", exhibits: "exhibits", attachments: "attachments", contact: "contact" },
    backToTop: "Back to top",
    sectionNav: "Section navigation",
    githubPrimary: "Primary GitHub profile",
    linkedin: "LinkedIn profile",
    email: "Send email",
  },
  hero: {
    viewExhibits: "./view-exhibits",
    downloadCv: "Download CV",
    cvOtherLang: "CV (Français)",
    whoami: {
      role: "role",
      roleVal: "final-year it student",
      focus: "focus",
      focusVal: "offensive security",
      location: "location",
      ctf: "ctf",
      ctfVal: "1st place",
      htbCpts: "htb_cpts",
      htbCptsVal: "in progress",
      exhibits: "exhibits",
      exhibitsVal: (n) => `${n} shipped`,
    },
  },
  history: {
    title: "history",
    lede: "Experience, education, and record of distinction.",
    experience: "experience",
    education: "education",
    citations: "citations & leadership",
  },
  exhibits: {
    title: "exhibits",
    lede: "Five pieces of entered evidence — each with the real tool's own output, not just a description of it. Three also open a controlled, in-browser demonstration, clearly marked live vs. simulated.",
  },
  exhibitCard: { runDemo: "Run live demo", hideDemo: "Hide live demo" },
  impact: { critical: "Impact: Critical", high: "Impact: High", medium: "Impact: Standard" },
  attachments: {
    title: "attachments",
    lede: "Verified scans and a record of capabilities on file.",
    inProgress: "in progress",
    capabilities: "capabilities on record",
  },
  contact: {
    tag: "further engagement",
    heading: "Open to internships, research collaboration, and graduate programs in cybersecurity.",
    body: (firstName) => `The fastest way to reach ${firstName} is email or LinkedIn. Source for every exhibit above is on GitHub.`,
    linkedin: "LinkedIn",
    primary: "primary",
    secondary: "secondary",
  },
  footer: { eof: "EOF", backToTop: "back to top ↑" },
  hashrecon: {
    liveDemo: "Live demo · runs entirely in your browser",
    step1: "1 · Hash a word",
    wordAria: "Word to hash",
    wordPlaceholder: "type any word",
    sendToCracker: "Send to cracker ↓",
    step2: "2 · Identify & crack",
    hashAria: "Hash to identify and crack",
    hashPlaceholder: "paste a hash, or try a sample below",
    run: "Run",
    sample: (algo) => `sample ${algo}`,
    awaiting: "awaiting input…",
    unrecognized: "format not recognized (expected 32 / 40 / 64 hex chars)",
    detected: (algo) => `algorithm detected: ${algo}`,
    target: (hash) => `target: ${hash}`,
    trying: (n) => `trying candidate #${n}:`,
    matchFound: (attempts, ms) => `✓ match found after ${attempts} attempts (${ms}ms) → plaintext =`,
    exhausted: (attempts) => `✕ not in the ${attempts}-word demo list — a real attack would try millions more`,
    explainer:
      "This is why fast, unsalted hashes (MD5, SHA‑1) are unsafe for passwords: identical input always produces the identical digest, so an attacker just hashes a dictionary and compares. bcrypt and Argon2 defeat this by being deliberately slow and salted — HashRecon's real CLI reports that distinction instead of attempting to crack them.",
  },
  portrecon: {
    simulatedDemo: "Simulated demo · fixed sandbox host · no real network calls",
    targetLabel: "target: ",
    scanning: "Scanning…",
    scanAgain: "Scan again",
    runScan: "Run scan",
    colPort: "PORT",
    colService: "SERVICE",
    colState: "STATE",
    colBanner: "BANNER",
    state: { open: "open", closed: "closed", filtered: "filtered" },
    pressToStart: 'press "run scan" to start…',
    explainer:
      "The real PortRecon opens TCP connect sockets against a target you're authorized to test and classifies states from the raw connection outcome. Running that against visitor-supplied hosts from a public page would be an abuse and legal liability, so this panel replays realistic output against a fixed, fictional host instead — same CLI output shape, zero network calls. Full source on GitHub.",
  },
  ransomware: {
    steps: ["Recon", "Deploy", "Encrypt (AES-256)", "Wrap key (RSA-2048)", "Ransom note"],
    samplePlaintext: "These are the Q3 pentest findings — do not lose this file.",
    liveDemo: "Live demo · Web Crypto, in your browser only · nothing leaves this tab",
    sampleLabel: "Sample file contents (yours — type anything)",
    sampleAria: "Sample file contents to encrypt",
    encrypting: "Encrypting…",
    simulateAttack: "Simulate attack",
    recoverWithKey: "Recover with key",
    willAppear: "ciphertext will appear here…",
    generatingKeys: "generating AES-256 + RSA-2048 keypair…",
    encryptedBanner: "YOUR FILES HAVE BEEN ENCRYPTED.",
    ciphertextLabel: "AES-256-GCM ciphertext:",
    wrappedKeyLabel: "AES key, wrapped under RSA-2048-OAEP (attacker-held):",
    recoveredLabel: "recovered plaintext:",
    explainer:
      "The real project runs this full kill chain — including a Flask HTTPS C2 server — only inside an air-gapped VirtualBox lab, TTPs mapped to MITRE ATT&CK. This panel keeps both keys in your own browser memory so you can see the whole round trip; a real attacker only ever gives you the lock, not the key.",
  },
};

export const uiFr: UiStrings = {
  langToggleLabel: "English",
  sidebar: {
    tagline: "coffre-fort sécurisé",
    nav: { summary: "résumé", history: "parcours", exhibits: "dossiers", attachments: "pièces jointes", contact: "contact" },
    backToTop: "Retour en haut",
    sectionNav: "Navigation des sections",
    githubPrimary: "Profil GitHub principal",
    linkedin: "Profil LinkedIn",
    email: "Envoyer un e-mail",
  },
  hero: {
    viewExhibits: "./voir-dossiers",
    downloadCv: "Télécharger le CV",
    cvOtherLang: "CV (English)",
    whoami: {
      role: "rôle",
      roleVal: "étudiante dernière année",
      focus: "domaine",
      focusVal: "sécurité offensive",
      location: "lieu",
      ctf: "ctf",
      ctfVal: "1ère place",
      htbCpts: "htb_cpts",
      htbCptsVal: "en cours",
      exhibits: "dossiers",
      exhibitsVal: (n) => `${n} livrés`,
    },
  },
  history: {
    title: "parcours",
    lede: "Expérience, formation, et parcours de réussite.",
    experience: "expérience",
    education: "formation",
    citations: "distinctions & leadership",
  },
  exhibits: {
    title: "dossiers",
    lede: "Cinq pièces versées au dossier — chacune avec la sortie réelle de l'outil, pas seulement une description. Trois ouvrent aussi une démonstration contrôlée dans le navigateur, clairement indiquée comme réelle ou simulée.",
  },
  exhibitCard: { runDemo: "Lancer la démo", hideDemo: "Masquer la démo" },
  impact: { critical: "Impact : Critique", high: "Impact : Élevé", medium: "Impact : Standard" },
  attachments: {
    title: "pièces jointes",
    lede: "Scans vérifiés et un relevé des compétences enregistrées.",
    inProgress: "en cours",
    capabilities: "compétences enregistrées",
  },
  contact: {
    tag: "prise de contact",
    heading: "Ouverte aux stages, collaborations de recherche, et programmes de master en cybersécurité.",
    body: (firstName) => `Le moyen le plus rapide de contacter ${firstName} est l'e-mail ou LinkedIn. Le code source de chaque dossier ci-dessus est sur GitHub.`,
    linkedin: "LinkedIn",
    primary: "principal",
    secondary: "secondaire",
  },
  footer: { eof: "EOF", backToTop: "retour en haut ↑" },
  hashrecon: {
    liveDemo: "Démo en direct · s'exécute entièrement dans votre navigateur",
    step1: "1 · Hacher un mot",
    wordAria: "Mot à hacher",
    wordPlaceholder: "tapez n'importe quel mot",
    sendToCracker: "Envoyer au casseur ↓",
    step2: "2 · Identifier & casser",
    hashAria: "Hachage à identifier et casser",
    hashPlaceholder: "collez un hachage, ou essayez un exemple ci-dessous",
    run: "Lancer",
    sample: (algo) => `exemple ${algo}`,
    awaiting: "en attente de saisie…",
    unrecognized: "format non reconnu (32 / 40 / 64 caractères hexadécimaux attendus)",
    detected: (algo) => `algorithme détecté : ${algo}`,
    target: (hash) => `cible : ${hash}`,
    trying: (n) => `essai du candidat n°${n} :`,
    matchFound: (attempts, ms) => `✓ correspondance trouvée après ${attempts} essais (${ms}ms) → texte en clair =`,
    exhausted: (attempts) => `✕ absent de la liste de ${attempts} mots de la démo — une véritable attaque en essaierait des millions de plus`,
    explainer:
      "C'est pourquoi les hachages rapides et non salés (MD5, SHA‑1) sont dangereux pour les mots de passe : une même entrée produit toujours la même empreinte, il suffit donc à un attaquant de hacher un dictionnaire et de comparer. bcrypt et Argon2 contrent cela en étant délibérément lents et salés — le véritable outil en ligne de commande HashRecon signale cette distinction au lieu de tenter de les casser.",
  },
  portrecon: {
    simulatedDemo: "Démo simulée · hôte de test fixe · aucun appel réseau réel",
    targetLabel: "cible : ",
    scanning: "Scan en cours…",
    scanAgain: "Scanner à nouveau",
    runScan: "Lancer le scan",
    colPort: "PORT",
    colService: "SERVICE",
    colState: "ÉTAT",
    colBanner: "BANNIÈRE",
    state: { open: "ouvert", closed: "fermé", filtered: "filtré" },
    pressToStart: "cliquez sur « lancer le scan » pour commencer…",
    explainer:
      "Le véritable PortRecon ouvre des sockets TCP connect contre une cible que vous êtes autorisé·e à tester et classe les états à partir du résultat brut de la connexion. Faire cela contre des hôtes fournis par les visiteurs depuis une page publique serait un abus et une responsabilité légale, donc ce panneau rejoue une sortie réaliste contre un hôte fixe et fictif — la même forme de sortie CLI, zéro appel réseau. Code source complet sur GitHub.",
  },
  ransomware: {
    steps: ["Reconnaissance", "Déploiement", "Chiffrement (AES-256)", "Encapsulation de clé (RSA-2048)", "Message de rançon"],
    samplePlaintext: "Voici les résultats du pentest du T3 — ne perdez pas ce fichier.",
    liveDemo: "Démo en direct · Web Crypto, dans votre navigateur uniquement · rien ne quitte cet onglet",
    sampleLabel: "Contenu de fichier d'exemple (le vôtre — tapez ce que vous voulez)",
    sampleAria: "Contenu de fichier d'exemple à chiffrer",
    encrypting: "Chiffrement…",
    simulateAttack: "Simuler l'attaque",
    recoverWithKey: "Récupérer avec la clé",
    willAppear: "le texte chiffré apparaîtra ici…",
    generatingKeys: "génération de la paire de clés AES-256 + RSA-2048…",
    encryptedBanner: "VOS FICHIERS ONT ÉTÉ CHIFFRÉS.",
    ciphertextLabel: "texte chiffré AES-256-GCM :",
    wrappedKeyLabel: "clé AES, encapsulée via RSA-2048-OAEP (détenue par l'attaquant) :",
    recoveredLabel: "texte en clair récupéré :",
    explainer:
      "Le projet réel exécute cette chaîne d'attaque complète — y compris un serveur de commande et contrôle Flask en HTTPS — uniquement dans un laboratoire VirtualBox isolé du réseau, avec des TTPs cartographiées selon MITRE ATT&CK. Ce panneau conserve les deux clés dans la mémoire de votre propre navigateur afin que vous puissiez voir l'aller-retour complet ; un véritable attaquant ne vous donne jamais que le verrou, jamais la clé.",
  },
};

export const uiByLang = { en: uiEn, fr: uiFr };

export function useT(): UiStrings {
  const { lang } = useLanguage();
  return uiByLang[lang];
}
