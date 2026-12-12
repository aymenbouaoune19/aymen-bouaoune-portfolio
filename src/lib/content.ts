import type { Locale } from "./site";

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
}

export interface Project {
  title: string;
  kind: string;
  description: string;
  stack: string[];
  link?: string;
  featured?: boolean;
  accent: "teal" | "violet" | "amber" | "rose";
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  note?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Language {
  name: string;
  level: string;
  value: number;
}

export interface Dictionary {
  meta: { title: string; description: string; ogAlt: string };
  nav: { about: string; work: string; experience: string; skills: string; contact: string; cv: string };
  hero: {
    eyebrow: string;
    roles: string[];
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    available: string;
    scroll: string;
  };
  about: { kicker: string; title: string; paragraphs: string[]; stats: Stat[]; photoAlt: string; badge: string };
  work: { kicker: string; title: string; intro: string; visit: string; projects: Project[] };
  experience: { kicker: string; title: string; items: Experience[]; partnersTitle: string; partners: string[] };
  skills: { kicker: string; title: string; intro: string; groups: SkillGroup[]; cloudHint: string };
  education: { kicker: string; title: string; items: Education[]; languagesTitle: string; languages: Language[]; interestsTitle: string; interests: string[] };
  contact: { kicker: string; title: string; lead: string; email: string; whatsapp: string; location: string; copy: string; copied: string };
  footer: { rights: string; built: string; switchTo: string };
}

const sharedSkills = {
  mobile: ["Flutter", "Dart", "Riverpod", "BLoC", "Provider", "go_router", "Clean Architecture", "Android (Java)", "Firebase", "Cloud Messaging", "Google Play Console", "App Store Connect"],
  web: ["React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express", "NestJS", "PHP", "Laravel", "Tailwind CSS", "HTML / CSS", "Prisma"],
  data: ["Python", "Pandas", "Matplotlib", "Model training", "LaTeX", "Tkinter", "PySide"],
  infra: ["PostgreSQL", "MySQL", "Supabase", "Firestore", "SQL", "Cisco Packet Tracer", "VPS / Linux", "Vercel", "Git / GitHub", "Figma", "Excel / VBA"],
};

const en: Dictionary = {
  meta: {
    title: "Aymen Bouaoune | Full-Stack & Mobile Developer, Founder of Wander Agency",
    description:
      "Aymen Bouaoune (Bouaoune Aymen) is a Full-Stack and Mobile developer from Sétif, Algeria, founder of Wander Agency and Master 1 Data Science student. Flutter, React, Next.js, Laravel, Node.js, Python and AI.",
    ogAlt: "Portrait of Aymen Bouaoune, full-stack developer and founder of Wander Agency",
  },
  nav: { about: "About", work: "Work", experience: "Experience", skills: "Skills", contact: "Contact", cv: "Résumé" },
  hero: {
    eyebrow: "Sétif, Algeria",
    roles: ["Full-Stack Developer", "Mobile Engineer", "Founder of Wander Agency", "Master 1 Data Science"],
    lead:
      "I design, build and ship web platforms, mobile apps and business software, from the first specification to production servers. Founder of Wander Agency, currently studying Data Science.",
    ctaPrimary: "See my work",
    ctaSecondary: "Get in touch",
    available: "Open to projects and collaborations",
    scroll: "Scroll",
  },
  about: {
    kicker: "01 / About",
    title: "Engineer by training, founder by choice.",
    paragraphs: [
      "I am Aymen Bouaoune, a Full-Stack and Mobile developer based in Sétif, Algeria. I founded Wander Agency, a registered development studio that turns ideas into products used every day by hotels, accountants, public institutions, shops and clinicians.",
      "My profile spans the whole chain: native Android and Flutter apps, web platforms in React, Next.js, Laravel and Node.js, network infrastructure and VPS deployment, and now data science and AI as a Master 1 Data Science student after a Bachelor's degree in Information Systems at Université Ferhat Abbas Sétif 1.",
      "I work autonomously, learn fast and hold every delivery to a high standard of quality.",
    ],
    stats: [
      { value: 12, suffix: "+", label: "products shipped" },
      { value: 100, suffix: "+", label: "practitioners on one platform" },
      { value: 3, suffix: "", label: "languages spoken at C2 / native" },
      { value: 2024, suffix: "", label: "Wander Agency founded" },
    ],
    photoAlt: "Aymen Bouaoune, founder of Wander Agency",
    badge: "Founder",
  },
  work: {
    kicker: "02 / Selected work",
    title: "Products built for real people.",
    intro: "A selection of products I designed and built, for my own studio and for clients across Algeria.",
    visit: "Visit",
    projects: [
      {
        title: "CV-DZIRI",
        kind: "Web + Android product",
        description:
          "A free Algerian CV builder with no sign-up: fill a form, get a beautifully typeset PDF instantly, also sent by email. Companion Flutter app with subscriptions through Chargily Pay.",
        stack: ["React", "react-pdf", "Flutter", "Firebase", "Vercel"],
        link: "https://cv-dziri.vercel.app",
        featured: true,
        accent: "teal",
      },
      {
        title: "Istibsar",
        kind: "Mental health platform",
        description:
          "A bilingual Arabic / French platform for psychologists: patient files, sessions, PHQ-9 scales, rule-based diagnostic support (DSM-5-TR / ICD-11), signed reports, and WhatsApp and email follow-up.",
        stack: ["Next.js", "Prisma", "PostgreSQL", "WhatsApp Cloud API"],
        link: "https://istibsar-psi.vercel.app",
        featured: true,
        accent: "violet",
      },
      {
        title: "Depanini",
        kind: "Roadside assistance platform",
        description:
          "Roadside assistance across Algeria: towing, battery, tyre and fuel. Drivers request help in one tap, receive offers from verified providers nearby and track their arrival live. Client and provider apps with secure authentication and real-time notifications.",
        stack: ["Flutter", "Riverpod", "NestJS", "Supabase", "Cloudflare"],
        link: "https://depanini.com",
        featured: true,
        accent: "amber",
      },
      {
        title: "Hotel Zidane Software",
        kind: "Hotel management system",
        description:
          "Complete management software for a hotel in the heart of Sétif, giving the owners full control over rooms, bookings, staff and finances.",
        stack: ["Desktop", "SQL", "Reporting"],
        featured: true,
        accent: "rose",
      },
      {
        title: "Public Education Social Services",
        kind: "Government web platform",
        description:
          "Platform for national education employees: loans, cooperative and trips management, hardened access and sessions, full admin panel.",
        stack: ["PHP", "Laravel", "MySQL"],
        accent: "teal",
      },
      {
        title: "Accounting Software",
        kind: "Business software",
        description: "Accounting software adopted by a large number of businesses across the wilaya of Sétif.",
        stack: ["Desktop", "SQL", "Excel / VBA"],
        accent: "violet",
      },
      {
        title: "Medical Appointments",
        kind: "Mobile platform",
        description:
          "Cloud booking platform with integrated maps and a database of more than 100 practitioners.",
        stack: ["Flutter", "Firebase", "Firestore", "Maps"],
        accent: "amber",
      },
      {
        title: "BIGHOME",
        kind: "E-commerce",
        description: "Online tools store with catalog, cart and a complete admin panel for products, categories and orders.",
        stack: ["Next.js", "PostgreSQL", "Vercel Blob"],
        link: "https://bighome.vercel.app",
        accent: "rose",
      },
      {
        title: "Bilingual E-commerce",
        kind: "E-commerce",
        description: "Advanced catalog management, order exports and logistics integration with a delivery partner covering all 58 wilayas.",
        stack: ["React", "Node.js", "Delivery API"],
        accent: "teal",
      },
      {
        title: "Context-Aware Automations",
        kind: "Android app",
        description: "Automatically silences the phone based on detected events and context, with a multilingual interface.",
        stack: ["Android", "Java", "Background services"],
        accent: "violet",
      },
      {
        title: "Wander Agency",
        kind: "Studio website",
        description: "Bilingual French / Arabic website of my studio, with RTL support, portfolio and contact pipeline.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        link: "https://www.wander-dz.com",
        accent: "amber",
      },
      {
        title: "Proto Market",
        kind: "National prototype competition",
        description:
          "Recognised at the national prototype development competition, with an honouring ceremony and research funding awarded by the rector of Université Sétif 2.",
        stack: ["Prototype", "Research"],
        accent: "rose",
      },
    ],
  },
  experience: {
    kicker: "03 / Experience",
    title: "Leading a studio, end to end.",
    items: [
      {
        role: "Founder & Full-Stack Developer",
        company: "Wander Agency (registered auto-entrepreneur)",
        period: "2024 - Present",
        points: [
          "Run a development studio in Sétif handling several client projects at once, from specification to delivery and maintenance.",
          "Lead projects with public institutions, including a social services platform for national education employees.",
          "Designed, built and published Android and iOS apps on Google Play and the App Store.",
          "Delivered complete web platforms: e-commerce, booking, administrative management and public services.",
          "Network and software engagements for private companies (sole proprietorships, SARL, EURL) nationwide.",
          "Worked with the commercial services of Algérie Télécom, Mobilis, Ooredoo and Netbeopen; installed and deployed applications on VPS servers.",
          "Contributed to the network infrastructure of Hotel El Mokhtar in Sétif.",
        ],
      },
    ],
    partnersTitle: "Worked alongside",
    partners: ["Algérie Télécom", "Mobilis", "Ooredoo", "Netbeopen", "Université Sétif 2", "Éducation Nationale"],
  },
  skills: {
    kicker: "04 / Stack",
    title: "One profile, the whole chain.",
    intro: "From pixels to servers: mobile, web, data and infrastructure.",
    cloudHint: "Drag to spin",
    groups: [
      { title: "Mobile", items: sharedSkills.mobile },
      { title: "Web", items: sharedSkills.web },
      { title: "Data Science & AI", items: sharedSkills.data },
      { title: "Data & Infrastructure", items: sharedSkills.infra },
    ],
  },
  education: {
    kicker: "05 / Education",
    title: "Always learning.",
    items: [
      { degree: "Master 1, Data Science", school: "In progress", period: "2026 - Present" },
      { degree: "Bachelor's degree, Information Systems", school: "Université Ferhat Abbas Sétif 1", period: "2022 - 2025" },
      { degree: "Baccalauréat, Sciences", school: "Average 15.29 / 20", period: "2021 - 2022" },
    ],
    languagesTitle: "Languages",
    languages: [
      { name: "Arabic", level: "Native", value: 100 },
      { name: "French", level: "C2", value: 96 },
      { name: "English", level: "C2", value: 96 },
    ],
    interestsTitle: "Outside the editor",
    interests: ["Chess", "Music", "Learning languages", "Linux", "Open source"],
  },
  contact: {
    kicker: "06 / Contact",
    title: "Let's build something remarkable.",
    lead: "A product, a platform, an internship or a research collaboration: tell me about it.",
    email: "Email",
    whatsapp: "WhatsApp",
    location: "Based in Sétif, working with clients everywhere",
    copy: "Copy email",
    copied: "Copied",
  },
  footer: { rights: "All rights reserved.", built: "Designed and built by Aymen Bouaoune with Astro and Three.js.", switchTo: "Version française" },
};

const fr: Dictionary = {
  meta: {
    title: "Aymen Bouaoune | Développeur Full-Stack & Mobile, Fondateur de Wander Agency",
    description:
      "Aymen Bouaoune (Bouaoune Aymen), développeur Full-Stack et Mobile à Sétif, Algérie, fondateur de Wander Agency et étudiant en Master 1 Data Science. Flutter, React, Next.js, Laravel, Node.js, Python et IA.",
    ogAlt: "Portrait d'Aymen Bouaoune, développeur full-stack et fondateur de Wander Agency",
  },
  nav: { about: "À propos", work: "Projets", experience: "Parcours", skills: "Compétences", contact: "Contact", cv: "CV" },
  hero: {
    eyebrow: "Sétif, Algérie",
    roles: ["Développeur Full-Stack", "Ingénieur Mobile", "Fondateur de Wander Agency", "Master 1 Data Science"],
    lead:
      "Je conçois, développe et déploie des plateformes web, des applications mobiles et des logiciels métier, du cahier des charges jusqu'aux serveurs de production. Fondateur de Wander Agency, étudiant en Data Science.",
    ctaPrimary: "Voir mes projets",
    ctaSecondary: "Me contacter",
    available: "Disponible pour projets et collaborations",
    scroll: "Défiler",
  },
  about: {
    kicker: "01 / À propos",
    title: "Ingénieur de formation, fondateur par choix.",
    paragraphs: [
      "Je suis Aymen Bouaoune, développeur Full-Stack et Mobile basé à Sétif, en Algérie. J'ai fondé Wander Agency, une agence de développement agréée qui transforme des idées en produits utilisés au quotidien par des hôtels, des comptables, des organismes publics, des commerces et des cliniciens.",
      "Mon profil couvre toute la chaîne : applications Android natives et Flutter, plateformes web en React, Next.js, Laravel et Node.js, infrastructure réseau et déploiement sur VPS, et désormais la science des données et l'IA en tant qu'étudiant en Master 1 Data Science, après une Licence en Systèmes d'Information à l'Université Ferhat Abbas Sétif 1.",
      "Autonome, rigoureux et orienté résultats, j'apprends vite et j'exige une grande qualité sur chaque projet livré.",
    ],
    stats: [
      { value: 12, suffix: "+", label: "produits livrés" },
      { value: 100, suffix: "+", label: "praticiens sur une plateforme" },
      { value: 3, suffix: "", label: "langues, natif ou C2" },
      { value: 2024, suffix: "", label: "création de Wander Agency" },
    ],
    photoAlt: "Aymen Bouaoune, fondateur de Wander Agency",
    badge: "Fondateur",
  },
  work: {
    kicker: "02 / Réalisations",
    title: "Des produits pour de vraies personnes.",
    intro: "Une sélection de produits conçus et développés pour mon agence et pour des clients partout en Algérie.",
    visit: "Visiter",
    projects: [
      {
        title: "CV-DZIRI",
        kind: "Produit web + Android",
        description:
          "Créateur de CV algérien gratuit et sans inscription : un formulaire, un PDF soigné généré instantanément et envoyé par email. Application Flutter avec abonnements via Chargily Pay.",
        stack: ["React", "react-pdf", "Flutter", "Firebase", "Vercel"],
        link: "https://cv-dziri.vercel.app",
        featured: true,
        accent: "teal",
      },
      {
        title: "Istibsar",
        kind: "Plateforme de santé mentale",
        description:
          "Plateforme bilingue arabe / français pour psychologues : dossiers patients, séances, échelle PHQ-9, aide au diagnostic à base de règles (DSM-5-TR / CIM-11), rapports signés, suivi WhatsApp et email.",
        stack: ["Next.js", "Prisma", "PostgreSQL", "WhatsApp Cloud API"],
        link: "https://istibsar-psi.vercel.app",
        featured: true,
        accent: "violet",
      },
      {
        title: "Depanini",
        kind: "Plateforme d'assistance routière",
        description:
          "Assistance routière partout en Algérie : remorquage, batterie, roue et essence. Le conducteur demande de l'aide en un geste, reçoit les offres de dépanneurs vérifiés autour de lui et suit leur arrivée en direct. Applications client et prestataire, authentification sécurisée, notifications en temps réel.",
        stack: ["Flutter", "Riverpod", "NestJS", "Supabase", "Cloudflare"],
        link: "https://depanini.com",
        featured: true,
        accent: "amber",
      },
      {
        title: "Logiciel Hôtel Zidane",
        kind: "Gestion hôtelière",
        description:
          "Logiciel de gestion complet pour un hôtel au cœur de Sétif : contrôle total des chambres, réservations, personnel et finances.",
        stack: ["Desktop", "SQL", "Reporting"],
        featured: true,
        accent: "rose",
      },
      {
        title: "Services sociaux de l'Éducation nationale",
        kind: "Plateforme publique",
        description:
          "Plateforme pour les employés de l'éducation nationale : prêts, coopérative et voyages, sécurisation des accès et des sessions, panneau d'administration complet.",
        stack: ["PHP", "Laravel", "MySQL"],
        accent: "teal",
      },
      {
        title: "Logiciel de comptabilité",
        kind: "Logiciel métier",
        description: "Logiciel de comptabilité adopté par un grand nombre de clients à travers la wilaya de Sétif.",
        stack: ["Desktop", "SQL", "Excel / VBA"],
        accent: "violet",
      },
      {
        title: "Prise de rendez-vous médicaux",
        kind: "Plateforme mobile",
        description: "Architecture cloud, cartographie intégrée et base de données de plus de 100 praticiens.",
        stack: ["Flutter", "Firebase", "Firestore", "Maps"],
        accent: "amber",
      },
      {
        title: "BIGHOME",
        kind: "E-commerce",
        description: "Boutique en ligne d'outillage avec catalogue, panier et panneau d'administration complet.",
        stack: ["Next.js", "PostgreSQL", "Vercel Blob"],
        link: "https://bighome.vercel.app",
        accent: "rose",
      },
      {
        title: "E-commerce bilingue",
        kind: "E-commerce",
        description: "Gestion avancée du catalogue, export des commandes et intégration logistique avec un partenaire de livraison sur les 58 wilayas.",
        stack: ["React", "Node.js", "API livraison"],
        accent: "teal",
      },
      {
        title: "Automatisations contextuelles",
        kind: "Application Android",
        description: "Mise en silence automatique selon les événements détectés, interface multilingue.",
        stack: ["Android", "Java", "Services"],
        accent: "violet",
      },
      {
        title: "Wander Agency",
        kind: "Site de l'agence",
        description: "Site bilingue français / arabe de mon agence, avec support RTL, portfolio et formulaire de contact.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        link: "https://www.wander-dz.com",
        accent: "amber",
      },
      {
        title: "Proto Market",
        kind: "Concours national de prototypes",
        description:
          "Distingué au concours national de développement de prototypes : cérémonie d'hommage et financements remis par le recteur de l'Université Sétif 2.",
        stack: ["Prototype", "Recherche"],
        accent: "rose",
      },
    ],
  },
  experience: {
    kicker: "03 / Parcours",
    title: "Diriger une agence, de bout en bout.",
    items: [
      {
        role: "Fondateur & Développeur Full-Stack",
        company: "Wander Agency (auto-entrepreneur agréé)",
        period: "2024 - Présent",
        points: [
          "Direction d'une agence à Sétif gérant plusieurs projets clients simultanément, du cahier des charges à la livraison et la maintenance.",
          "Conduite de projets avec des organismes étatiques, dont une plateforme de services sociaux pour les employés de l'éducation nationale.",
          "Conception, développement et publication d'applications Android et iOS sur Google Play et l'App Store.",
          "Plateformes web complètes : e-commerce, prise de rendez-vous, gestion administrative et services publics.",
          "Missions réseau et logiciel pour des entreprises privées (EI, SARL, EURL) au niveau national.",
          "Collaboration avec les services commerciaux d'Algérie Télécom, Mobilis, Ooredoo et Netbeopen ; installation et déploiement d'applications sur VPS.",
          "Contribution à l'infrastructure réseau de l'hôtel El Mokhtar à Sétif.",
        ],
      },
    ],
    partnersTitle: "Aux côtés de",
    partners: ["Algérie Télécom", "Mobilis", "Ooredoo", "Netbeopen", "Université Sétif 2", "Éducation Nationale"],
  },
  skills: {
    kicker: "04 / Stack",
    title: "Un profil, toute la chaîne.",
    intro: "Des pixels aux serveurs : mobile, web, données et infrastructure.",
    cloudHint: "Glisser pour tourner",
    groups: [
      { title: "Mobile", items: sharedSkills.mobile },
      { title: "Web", items: sharedSkills.web },
      { title: "Data Science & IA", items: sharedSkills.data },
      { title: "Données & Infrastructure", items: sharedSkills.infra },
    ],
  },
  education: {
    kicker: "05 / Formation",
    title: "Toujours en apprentissage.",
    items: [
      { degree: "Master 1 Data Science", school: "En cours", period: "2026 - Présent" },
      { degree: "Licence en Systèmes d'Information", school: "Université Ferhat Abbas Sétif 1", period: "2022 - 2025" },
      { degree: "Baccalauréat, filière Sciences", school: "Moyenne 15,29 / 20", period: "2021 - 2022" },
    ],
    languagesTitle: "Langues",
    languages: [
      { name: "Arabe", level: "Langue maternelle", value: 100 },
      { name: "Français", level: "C2", value: 96 },
      { name: "Anglais", level: "C2", value: 96 },
    ],
    interestsTitle: "Hors de l'éditeur",
    interests: ["Échecs", "Musique", "Apprentissage des langues", "Linux", "Open source"],
  },
  contact: {
    kicker: "06 / Contact",
    title: "Construisons quelque chose de remarquable.",
    lead: "Un produit, une plateforme, un stage ou une collaboration de recherche : parlons-en.",
    email: "Email",
    whatsapp: "WhatsApp",
    location: "Basé à Sétif, avec des clients partout",
    copy: "Copier l'email",
    copied: "Copié",
  },
  footer: { rights: "Tous droits réservés.", built: "Conçu et développé par Aymen Bouaoune avec Astro et Three.js.", switchTo: "English version" },
};

const dictionaries: Record<Locale, Dictionary> = { en, fr };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
