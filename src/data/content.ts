import hashreconIdentify from "../assets/screenshots/hashrecon-identify.webp";
import hashreconCrack from "../assets/screenshots/hashrecon-crack.webp";
import portreconScan from "../assets/screenshots/portrecon-scan.webp";
import myvetSwagger from "../assets/screenshots/myvet-swagger.webp";
import zsecurityImg from "../assets/certs/zsecurity-certificate.webp";
import artFactoryImg from "../assets/certs/art-factory-certificate.webp";
import aiesecImg from "../assets/certs/aiesec-certificate.webp";

export const profile = {
  name: "Rooya Jelassi",
  handle: "rooyajelassi",
  location: "Tunis, Tunisie",
  email: "rooyajelassi3@gmail.com",
  linkedin: "https://www.linkedin.com/in/rooya-jelassi-49ab75295",
  githubPrimary: "https://github.com/rooyajelassi",
  githubPrimaryLabel: "github.com/rooyajelassi",
  githubSecondary: "https://github.com/Rooyajelassi6",
  githubSecondaryLabel: "github.com/Rooyajelassi6",
  cvHref: "/Rooya-Jelassi-CV-FR.pdf",
  cvHrefEn: "/Rooya-Jelassi-CV-EN.pdf",
  badges: ["sécurité offensive", "ctf — 1ère place", "htb cpts — en cours", "étudiante en dernière année"],
  abstract:
    "Étudiante en dernière année d'informatique, avec une approche concrète de la sécurité offensive : 1ère place à un CTF national, à mi-parcours du parcours CPTS de Hack The Box, et conceptrice d'outils red-team / blue-team, dont une plateforme de détection pilotée par IA. Chaque projet ci-dessous est accompagné de l'outil réel en fonctionnement — pas seulement d'une description.",
};

export type Entry = {
  org: string;
  role: string;
  place: string;
  period: string;
  bullets: string[];
};

export const experience: Entry[] = [
  {
    org: "Sagemcom",
    role: "Stagiaire Développeuse d'Applications Mobiles",
    place: "Ezzahra, Tunisie",
    period: "Août 2026",
    bullets: [
      "Migration d'un outil interne d'atelier d'une application web partagée vers une application mobile React Native (Expo), avec conception d'une authentification individuelle (Django REST Framework + JWT) pour ~66 utilisateurs, remplaçant une connexion partagée non authentifiée.",
      "Mise en place de contrôles de défense en profondeur : jetons de rafraîchissement tournants/révocables, limitation du débit de connexion, stockage des jetons au niveau du système (iOS Keychain / Android Keystore), HTTPS imposé. A reçu une lettre de recommandation écrite.",
    ],
  },
  {
    org: "El Mazraa",
    role: "Stagiaire IT",
    place: "Nabeul, Tunisie",
    period: "Juil. – Août 2025",
    bullets: [
      "Résolution de problèmes réseau et matériels avec l'équipe IT, acquérant une expérience pratique de la configuration réseau et des vulnérabilités des équipements.",
    ],
  },
];

export const education: Entry[] = [
  {
    org: "Tunis Business School",
    role: "Licence en Administration des Affaires — spécialité Informatique, mineure en Analytique d'Affaires",
    place: "Tunis, Tunisie",
    period: "Sept. 2023 – Juin 2027 (prévu)",
    bullets: [
      "Cours : Algorithmique & Programmation, Programmation Orientée Objet, Conception de Bases de Données, Fondamentaux des Réseaux, Administration Système Linux, Services Web, Assurance et Sécurité de l'Information, Intelligence Artificielle.",
      "En cours : Apprentissage Automatique, Cloud Computing. Moyenne (3 derniers semestres) : 3,04/4.0.",
      "Projet de fin d'études (PFE) : stage de 4 mois en sécurité offensive débutant en janvier/février 2027, encadré par le chef du département informatique.",
    ],
  },
  {
    org: "Lycée Pilote Bourguiba Tunis",
    role: "Baccalauréat, section Mathématiques — Mention Très Bien (concours national d'entrée)",
    place: "Tunis, Tunisie",
    period: "Juin 2023",
    bullets: [],
  },
];

export type Impact = "critical" | "high" | "medium";

export type Screenshot = { src: string; caption: string };

export type Project = {
  id: string;
  exhibit: string;
  name: string;
  impact: Impact;
  stack: string[];
  summary: string;
  detail: string;
  features?: string[];
  repoUrl?: string;
  repoLabel?: string;
  demo?: "hashrecon" | "ransomware" | "portrecon";
  screenshots?: Screenshot[];
};

export const projects: Project[] = [
  {
    id: "haris",
    exhibit: "PIÈCE A",
    name: "HARIS — Plateforme de Sécurité IA",
    impact: "critical",
    stack: ["FastAPI", "React", "Neo4j", "Docker"],
    summary:
      "Agent IA qui simule des attaques red-team et apprend à les détecter, conçu pour assister les équipes SOC. 2e place, catégorie IA × Cybersécurité, CyberHorizon Hackathon.",
    detail:
      "Architecture en microservices autour d'une base de données en graphe Neo4j (index vectoriel) qui génère des attaques, évalue les détections et conserve des traces forensiques auditables — un projet d'équipe réalisé sous la pression d'un hackathon.",
    repoLabel: "Voir sur GitHub",
  },
  {
    id: "ransomware-sim",
    exhibit: "PIÈCE B",
    name: "Simulateur de Rançongiciel",
    impact: "critical",
    stack: ["Python", "Flask"],
    summary:
      "Simulateur complet de la chaîne d'attaque d'un rançongiciel : chiffrement hybride AES-256, encapsulation de clé RSA-2048-OAEP, et serveur de commande et contrôle Flask en HTTPS.",
    detail:
      "TTPs cartographiées selon MITRE ATT&CK ; le projet réel ne s'exécute que dans un laboratoire VirtualBox isolé du réseau. Le panneau ci-dessous est une visualisation sûre, exécutée dans votre navigateur, de la même chaîne d'attaque — rien ne quitte cet onglet.",
    demo: "ransomware",
  },
  {
    id: "hashrecon",
    exhibit: "PIÈCE C",
    name: "HashRecon",
    impact: "high",
    stack: ["Python", "rich", "bcrypt", "pytest"],
    summary:
      "Outil en ligne de commande qui classe les algorithmes probables d'un hachage par niveau de confiance et tente une attaque par dictionnaire pour en retrouver le texte en clair.",
    detail:
      "L'identification couvre plus de 13 formats de hachage (MD5 → SHA-3, BLAKE2, bcrypt) avec des niveaux de confiance justifiés ; le cassage prend en charge la variation de casse, le choix manuel de l'algorithme, un mode interactif, et une comparaison des empreintes en temps constant via hmac.compare_digest. Lorsqu'aucun candidat identifié n'est pris en charge (Argon2, scrypt, NTLM…), l'outil le signale au lieu de deviner. Le panneau ci-dessous est une illustration plus simple de la même idée, exécutée côté client — la sortie réelle de l'outil en ligne de commande est dans les captures d'écran à côté.",
    features: [
      "Identification classée avec confiance et justification, pas une simple estimation",
      "Attaque par dictionnaire sur MD5, SHA-1/2/3, BLAKE2 et bcrypt",
      "Variation de casse, choix manuel de l'algorithme (--algo), mode interactif",
      "Codes de sortie pour l'automatisation ; rapport du nombre d'essais et du temps écoulé",
    ],
    repoUrl: "https://github.com/rooyajelassi/hashrecon",
    repoLabel: "github.com/rooyajelassi/hashrecon",
    demo: "hashrecon",
    screenshots: [
      { src: hashreconIdentify, caption: "hashrecon identify — candidats d'algorithme classés" },
      { src: hashreconCrack, caption: "hashrecon crack — véritable attaque par dictionnaire, 16 essais" },
    ],
  },
  {
    id: "portrecon",
    exhibit: "PIÈCE D",
    name: "PortRecon",
    impact: "high",
    stack: ["Python", "asyncio", "pytest"],
    summary:
      "Scanner TCP connect concurrent avec récupération de bannières, classant chaque port demandé comme ouvert, fermé, filtré, injoignable ou en erreur.",
    detail:
      "Fondé sur les véritables résultats de connexion au niveau du système d'exploitation (ECONNREFUSED → fermé, délai dépassé → filtré) plutôt que sur des suppositions, et précise explicitement que l'état « filtré » est une déduction, non une preuve de pare-feu. Prend en charge les plages de ports, un balayage complet de 1 à 65535, l'export JSON, et un mode rapide sans récupération de bannière. La capture d'écran à côté de cette fiche est un scan réel effectué par l'outil sur le localhost de cette machine — pas une maquette.",
    features: [
      "Classification à 5 états (ouvert / fermé / filtré / injoignable / erreur)",
      "Scan connect concurrent avec nombre de threads et délais configurables",
      "Récupération légère de bannières, export JSON, filtrage --only-open",
      "Suite de tests pytest complète couvrant l'analyse, la classification et le tri",
    ],
    repoUrl: "https://github.com/rooyajelassi/portrecon",
    repoLabel: "github.com/rooyajelassi/portrecon",
    demo: "portrecon",
    screenshots: [{ src: portreconScan, caption: "portrecon 127.0.0.1 — un scan réel de cette machine" }],
  },
  {
    id: "myvet",
    exhibit: "PIÈCE E",
    name: "MyVet",
    impact: "medium",
    stack: ["Flask", "flask-smorest", "JWT", "PyOTP", "React"],
    summary:
      "Plateforme de prise de rendez-vous vétérinaires pour la Tunisie, pensée API-first : authentification JWT, 2FA TOTP obligatoire, accès basé sur les rôles, et un catalogue de services trilingue (EN/FR/AR).",
    detail:
      "Chaque utilisateur — propriétaire, vétérinaire ou administrateur — passe par une connexion en deux étapes (mot de passe puis TOTP) avant de recevoir un JWT. L'API est entièrement autodocumentée via Swagger/OpenAPI généré automatiquement (flask-smorest), et inclut une recherche de proximité géolocalisée pour trouver les cliniques proches. La capture d'écran montre cette interface Swagger réelle, obtenue en construisant et en exécutant l'image Docker du projet.",
    features: [
      "2FA TOTP obligatoire pour chaque compte, pas une simple option",
      "Accès basé sur les rôles : propriétaires, vétérinaires et administrateurs ont chacun une interface distincte",
      "Noms des services et recherche disponibles en anglais, français et arabe",
      "Documentation OpenAPI 3.0 générée automatiquement ; point d'accès de géolocalisation pour la recherche par distance",
    ],
    repoUrl: "https://github.com/Rooyajelassi6/MyVet",
    repoLabel: "github.com/Rooyajelassi6/MyVet",
    screenshots: [{ src: myvetSwagger, caption: "Documentation Swagger / OpenAPI en direct de MyVet" }],
  },
];

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  image?: string;
};

export const certifications: Certification[] = [
  { name: "Learn Hacking Using the Cloud From Scratch", issuer: "zSecurity", date: "Août 2026", image: zsecurityImg },
  { name: "Certificate of Membership — President", issuer: "Art Factory, Tunis Business School", date: "2024 – 2025", image: artFactoryImg },
  { name: "Leadership Development Experience — Global Volunteer", issuer: "AIESEC", date: "Août 2024", image: aiesecImg },
  { name: "Penetration Testing (CPTS path)", issuer: "Hack The Box Academy", date: "En cours — à mi-parcours" },
];

export const awards = [
  {
    title: "CyberHorizon Hackathon — Hammamet",
    detail: "1ère place, catégorie CTF · 2e place, catégorie IA × Cybersécurité",
    date: "Avr. 2026",
  },
  {
    title: "Présidente, Art Factory — Tunis Business School",
    detail: "A dirigé un club de 60 membres ; a organisé « TBS Got Talent », un événement phare du campus.",
    date: "2024 – 2025",
  },
  {
    title: "Volontaire International, AIESEC",
    detail: "A enseigné l'anglais à des jeunes à Istanbul au sein d'une équipe de volontaires internationale.",
    date: "Été 2024",
  },
];

export const skills = {
  "Sécurité Offensive": ["Burp Suite", "gobuster", "Hydra", "Kali Linux", "Empire", "BeEF", "Hack The Box", "TryHackMe", "CTF"],
  Programmation: ["Python", "C", "Java", "Kotlin", "JavaScript", "SQL", "Shell"],
  "Dev & Infra": ["FastAPI", "Flask", "Django REST Framework", "JWT", "React", "React Native", "Neo4j", "Docker", "nginx", "Git"],
  Langues: ["Anglais (courant)", "Français (courant)", "Arabe (courant)", "Allemand (débutant)", "Coréen (débutant)"],
};
