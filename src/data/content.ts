// Tout le contenu du site. Pour ajouter un projet, ajouter une entrée dans `projects`.

export const profile = {
  name: 'Ethan Wiss',
  role: 'Développeur informatique',
  status: 'Étudiant à Epitech Nancy · recherche un contrat en développement',
  tagline:
    "Je conçois des applications, des outils et des jeux, du C bas niveau jusqu'aux interfaces web.",
  location: 'Nancy (54)',
  links: {
    github: 'https://github.com/Ethan-WISS',
    linkedin: 'https://www.linkedin.com/in/ethan-wiss',
    email: 'ethan.wiss54@gmail.com',
  },
};

export type TimelineItem = {
  period: string;
  kind: string;
  title: string;
  place: string;
  points: string[];
  logo?: string; // fichier dans public/logos, affiché en monochrome
};

export const timeline: TimelineItem[] = [
  {
    period: '07.2025 — 11.2025',
    kind: 'Stage',
    title: 'Développeur / IT',
    place: 'HVC Premium',
    logo: 'hvc.png',
    points: [
      "Conception d'applications SaaS et automatisation par API.",
      "Développement d'outils no-code utilisant l'IA au service des vétérinaires (Bubble, Make).",
      'Support à la maintenance informatique du cabinet Vétonimo, partenaire de HVC Premium.',
    ],
  },
  {
    period: '2024 — 2027',
    kind: 'Formation',
    title: 'Programme Grande École et Bachelor',
    place: 'Epitech, Nancy',
    logo: 'epitech.png',
    points: [
      'Préparation du titre RNCP niveau 6 Concepteur développeur d’applications.',
      'Pédagogie par projets, seul et en équipe.',
    ],
  },
  {
    period: '2017 — 2024',
    kind: 'Diplôme',
    title: 'Baccalauréat général',
    place: 'Collège-Lycée Privé de l’Assomption, Val de Briey',
    logo: 'assomption.png',
    points: [
      'Spécialités Mathématiques et Numérique et Sciences Informatiques (NSI).',
      'Certification PIX.',
    ],
  },
];

export type Project = {
  title: string;
  category: 'perso' | 'uni';
  context: string;
  year?: number;
  description: string;
  tags: string[];
  repo?: string;
  contextLink?: string; // rend `context` cliquable
  logo?: string; // fichier dans public/logos (PNG en couleur, SVG en icône couleur d'accent) ; sinon les initiales
};

const MARPHYS = 'Marphys Studio, mon collectif de création non officiel avec des amis';

export const projects: Project[] = [
  {
    title: 'LMAgent',
    category: 'perso',
    context: 'Avec Jean-Baptiste Gossot',
    contextLink: 'https://github.com/gossotjeanbaptiste',
    year: 2026,
    description:
      "Application Windows qui automatise une recherche d'emploi avec une IA locale : recherche d'entreprises par API publiques, rédaction des candidatures et relances en brouillon, suivi des réponses, interface web. Installeur et mises à jour automatiques.",
    tags: ['Python', 'Flask', 'JavaScript', 'GitHub Actions'],
    repo: 'https://github.com/gossotjeanbaptiste/LMAgent',
    logo: 'lmagent.png',
  },
  {
    title: 'Culler',
    category: 'perso',
    context: MARPHYS,
    year: 2026,
    description:
      'Application Windows de tri rapide de photos JPEG haute résolution, sans aucune perte : comparaison côte à côte ou en superposition, zoom lié au pixel, tri au clavier, RAW déplacé avec son JPEG, annuler / rétablir.',
    tags: ['Rust', 'Tauri', 'JavaScript', 'HTML / CSS'],
    repo: 'https://github.com/Marphys-Studio/Culler',
    logo: 'culler.png',
  },
  {
    title: 'GDT Blitz',
    category: 'perso',
    context: MARPHYS,
    year: 2026,
    description:
      "Jeu de stratégie multijoueur (2 à 6 joueurs) sur une carte de l'Europe : un PC affiche la carte et arbitre, chaque joueur dirige son pays depuis le navigateur de son téléphone.",
    tags: ['JavaScript', 'JSX', 'HTML / CSS', 'Multijoueur'],
    repo: 'https://github.com/Marphys-Studio/GDT_BLITZ',
    logo: 'gdt-blitz.png',
  },
  {
    title: 'Crossbow Warfare',
    category: 'perso',
    context: 'Datapack Minecraft 1.21.4',
    year: 2025,
    description:
      'Datapack qui transforme les arbalètes en armes réalistes (fusil automatique, fusil à pompe, sniper, grenades, mines, frappe aérienne) pour automatiser un mini-jeu entre amis.',
    tags: ['mcfunction', 'Minecraft'],
    repo: 'https://github.com/BOB-Mireillard/crossbow_datapack',
    logo: 'crossbow.png',
  },
  {
    title: 'DHL Maze',
    category: 'perso',
    context: MARPHYS,
    year: 2024,
    description:
      'Jeu de résolution de labyrinthes générés de façon procédurale. Premier jeu terminé, développé en groupe.',
    tags: ['Python', 'Génération procédurale'],
    repo: 'https://github.com/BOB-Mireillard/DHL-MAZE',
    logo: 'dhl-maze.png',
  },
  {
    title: 'Robocar',
    category: 'uni',
    context: 'Epitech · 2025 — 2026',
    year: 2026,
    description:
      "Montage des composants d'une voiture autonome sur un châssis de voiture radiocommandée, et développement d'une IA embarquée pour qu'elle roule seule sur la route.",
    tags: ['IA embarquée', 'Électronique', 'Python'],
    logo: 'robocar.svg',
  },
  {
    title: 'My Hunter',
    category: 'uni',
    context: 'Epitech',
    year: 2025,
    description: 'Jeu vidéo en C : premier projet graphique de la formation.',
    tags: ['C', 'CSFML'],
    repo: 'https://github.com/BOB-Mireillard/MonChasseur',
    logo: 'my-hunter.png',
  },
  {
    title: 'Réimplé\u00ADmentation de la LibC', // \u00AD : césure possible si la carte est étroite
    category: 'uni',
    context: 'Epitech',
    year: 2024,
    description: 'Reprogrammation de fonctions système et de fonctions de la bibliothèque standard C.',
    tags: ['C', 'Unix'],
    logo: 'c.svg',
  },
  {
    title: 'NanoTekSpice',
    category: 'uni',
    context: 'Epitech',
    year: 2026,
    description: 'Simulateur de circuits logiques à partir de composants électroniques.',
    tags: ['C++', 'POO'],
    logo: 'nanotekspice.svg',
  },
  {
    title: 'Fangame Ace Attorney',
    category: 'perso',
    context: 'Visual Novel · en construction depuis 2022',
    year: 2022,
    description: "Jeu vidéo narratif de type Visual Novel, fangame de la série Ace Attorney, en cours de développement.",
    tags: ['Python', 'Jeu'],
    logo: 'ace-attorney.png',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Langages', items: ['C', 'C++', 'Python', 'JavaScript', 'HTML / CSS', 'mcfunction'] },
  { group: 'Frameworks', items: ['Flask'] },
  { group: 'Systèmes', items: ['Linux', 'Unix', 'Windows'] },
  { group: 'Outils & DevOps', items: ['Git', 'GitHub', 'GitHub Actions', 'Pull requests', 'API REST'] },
  { group: 'No-code & automatisation', items: ['Bubble', 'Make'] },
  { group: 'Bureautique', items: ['Suite Microsoft 365'] },
  {
    group: 'Création digitale',
    items: ['Photoshop', 'Lightroom', 'GIMP', 'Paint.net', 'DaVinci Resolve', 'Filmora', 'Blender', 'Adobe Animate', 'Culler'],
  },
];

// flag : fichier dans public/flags (flag-icons, MIT)
export const languages = [
  { name: 'Anglais', flag: 'gb', level: '850/990 au TEPITECH (équivalent TOEIC, niveau B2+)' },
  { name: 'Italien', flag: 'it', level: 'A2' },
];

// icon : fichier dans public/passions (Font Awesome Free, CC BY 4.0)
export const passions: { title: string; text: string; icon: string; tools?: string[] }[] = [
  { title: 'Sport automobile & SimRacing', icon: 'flag-checkered', text: 'Suivre les courses, et piloter en simulation : réglages, trajectoires et régularité. Tout pour gagner le moindre centième de seconde.' },
  { title: 'Photographie', icon: 'camera', tools: ['Lightroom', 'Photoshop', 'Culler'], text: "C'est pour trier mes centaines de photos d'oiseaux  que j'ai développé Culler." },
  { title: 'Montage vidéo', icon: 'film', tools: ['DaVinci Resolve', 'Filmora'], text: 'Montage et étalonnage sous DaVinci Resolve et Filmora, je monte mes parties de jeux avec mes amis dans un style dynamique et humoristique.' },
  { title: 'Modélisation & animation 2D/3D', icon: 'cube', tools: ['Blender', 'Adobe Animate'], text: 'Modélisation sous Blender, animation 2D sous Adobe Animate.' },
  { title: 'Batterie', icon: 'drum', text: 'Je joue de la batterie, avec une affecte pour le rock/métal (Seether, Linkin Park, System Of A Down...)' },
  { title: 'Sciences', icon: 'atom', text: 'Une curiosité pour les sciences en général, dans son sens le plus large.' },
];

export const engagements = [
  "Animateur pour l'association Article 1 : ateliers d'information sur les études supérieures auprès de lycéens.",
  "Formation de chargé d'affaires à TAKER, junior entreprise d'Epitech.",
];

export const softSkills = [
  'Polyvalence', 'Adaptabilité', 'Réflexion',
  "Travail d'équipe", 'Autonomie',
  'Flexibilité', 'Curiosité', 'Rigueur',
];
