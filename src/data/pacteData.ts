import { PublicTender } from '../types/daribati';

const BASE_URL =
  (typeof import.meta !== 'undefined' &&
    (import.meta as ImportMeta & { env?: { BASE_URL?: string } }).env?.BASE_URL) ||
  '/';

export type PactePage =
  | 'accueil'
  | 'comprendre'
  | 'voir'
  | 'participer'
  | 'agir'
  | 'profil';

export type PacteSectorId = 'education' | 'sante' | 'routes' | 'services';

export interface PacteSector {
  id: PacteSectorId;
  name: string;
  defaultPct: number;
  color: string;
  imageLabel: string;
  description: string;
  source: string;
  // Mapping to Daribati payment receipt allocation IDs
  daribatiSectorId: string;
  daribatiSectorTitle: string;
  daribatiSubSectorId: string;
  daribatiSubSectorName: string;
}

export interface PacteRegion {
  id: string;
  name: string;
  cities: string[];
  summary: string;
  recettesMdDH: { is: number; tva: number; ir: number };
  depensesMdDH: { investissement: number; fonctionnement: number };
  projects: {
    id: string;
    title: string;
    province: string;
    budget: string;
    timeline: string;
    status: 'Prévu' | 'En cours' | 'Livré';
    initialPriorityVotes: number;
  }[];
}

export interface PacteIndicator {
  name: string;
  measure: string;
  objective: string;
  result: string;
  frequency: string;
  commitment: string;
  updatedAt: string;
  source: string;
  status: 'ok' | 'md' | 'bd';
  history: number[];
}

export interface PacteProposal {
  id: string;
  theme: string;
  region: string;
  status: 'Retenue' | 'Examinée' | 'Reçue';
  text: string;
  ts: number;
}

export const PACTE_SECTORS: PacteSector[] = [
  {
    id: 'education',
    name: 'Éducation',
    defaultPct: 40,
    color: '#1a3f94',
    imageLabel: 'Une salle de classe, un cartable',
    description:
      'Votre contribution finance des places d’école, des enseignants et le réseau de 12 400 établissements scolaires.',
    source: 'Ministère de l’Éducation nationale, 2025',
    daribatiSectorId: 'education',
    daribatiSectorTitle: 'Education and Training',
    daribatiSubSectorId: 'ed-k12',
    daribatiSubSectorName: 'Public schools (K–12)',
  },
  {
    id: 'sante',
    name: 'Santé',
    defaultPct: 30,
    color: '#1c9a85',
    imageLabel: 'Un hôpital, un centre de soins',
    description:
      '27 000 lits hospitaliers et des consultations financés dans votre région.',
    source: 'Ministère de la Santé, 2025',
    daribatiSectorId: 'healthcare',
    daribatiSectorTitle: 'Healthcare and Public Health',
    daribatiSubSectorId: 'hc-hospitals',
    daribatiSubSectorName: 'Public hospitals and clinics',
  },
  {
    id: 'routes',
    name: 'Routes et transports',
    defaultPct: 20,
    color: '#a8641a',
    imageLabel: 'Une route, un pont, un transport public',
    description:
      'Des kilomètres de routes bitumées (réseau national de 48 000 km en service en 2025).',
    source: 'Ministère de l’Équipement, 2025',
    daribatiSectorId: 'transportation',
    daribatiSectorTitle: 'Transportation and Infrastructure',
    daribatiSubSectorId: 'tr-roads',
    daribatiSubSectorName: 'Roads, bridges & traffic',
  },
  {
    id: 'services',
    name: 'Services publics et autres',
    defaultPct: 10,
    color: '#6b4a8f',
    imageLabel: 'Un guichet, un agent, l’eau et l’électricité',
    description:
      'Des démarches simplifiées, des délais réduits, l’eau, l’électricité et les services essentiels.',
    source: 'PLF 2025',
    daribatiSectorId: 'utilities',
    daribatiSectorTitle: 'Utilities and Environmental Services',
    daribatiSubSectorId: 'ut-water',
    daribatiSubSectorName: 'Water supply & sewer systems',
  },
];

// Default ranking weights when user ranks 1er -> 4e
export const RANK_DEFAULT_WEIGHTS = [40, 30, 20, 10];

export const PACTE_REGIONS: PacteRegion[] = [
  {
    id: 'casablanca-settat',
    name: 'Casablanca-Settat',
    cities: ['Casablanca', 'Mohammédia', 'El Jadida', 'Settat'],
    summary: '1 890 établissements · 5 400 lits · 5 200 km de routes bitumées',
    recettesMdDH: { is: 38.4, tva: 31.2, ir: 22.8 },
    depensesMdDH: { investissement: 18.6, fonctionnement: 24.1 },
    projects: [
      {
        id: 'cs-1',
        title: 'Extension du réseau de busway & pôles d’échanges Grand Casablanca',
        province: 'Casablanca',
        budget: '420 M DH',
        timeline: '2025 – 2026',
        status: 'En cours',
        initialPriorityVotes: 412,
      },
      {
        id: 'cs-2',
        title: 'Réhabilitation des centres de santé urbains à Settat & Berrechid',
        province: 'Settat',
        budget: '68 M DH',
        timeline: '2025',
        status: 'Livré',
        initialPriorityVotes: 298,
      },
      {
        id: 'cs-3',
        title: 'Campus numérique & lycée technique d’El Jadida',
        province: 'El Jadida',
        budget: '94 M DH',
        timeline: '2026 – 2027',
        status: 'Prévu',
        initialPriorityVotes: 245,
      },
    ],
  },
  {
    id: 'rabat-sale-kenitra',
    name: 'Rabat-Salé-Kénitra',
    cities: ['Rabat', 'Salé', 'Kénitra', 'Témara'],
    summary: '1 520 établissements · 4 300 lits · 4 600 km de routes bitumées',
    recettesMdDH: { is: 21.5, tva: 18.9, ir: 17.4 },
    depensesMdDH: { investissement: 14.2, fonctionnement: 19.3 },
    projects: [
      {
        id: 'rsk-1',
        title: 'Nouveau pôle hospitalier de proximité à Kénitra',
        province: 'Kénitra',
        budget: '185 M DH',
        timeline: '2025 – 2026',
        status: 'En cours',
        initialPriorityVotes: 367,
      },
      {
        id: 'rsk-2',
        title: 'Dédoublement de la rocade interurbaine Salé – Témara',
        province: 'Salé / Skhirat-Témara',
        budget: '240 M DH',
        timeline: '2025',
        status: 'Livré',
        initialPriorityVotes: 281,
      },
      {
        id: 'rsk-3',
        title: 'Équipement de 18 écoles rurales connectées (Gharb)',
        province: 'Sidi Kacem',
        budget: '42 M DH',
        timeline: '2026',
        status: 'Prévu',
        initialPriorityVotes: 219,
      },
    ],
  },
  {
    id: 'fes-meknes',
    name: 'Fès-Meknès',
    cities: ['Fès', 'Meknès', 'Taza', 'Ifrane'],
    summary: '1 590 établissements · 3 200 lits · 5 300 km de routes bitumées',
    recettesMdDH: { is: 6.8, tva: 7.4, ir: 6.2 },
    depensesMdDH: { investissement: 9.8, fonctionnement: 12.4 },
    projects: [
      {
        id: 'fm-1',
        title: 'Construction d’un lycée public bioclimatique (Appel d’offres ouvert)',
        province: 'Fès',
        budget: '12 M DH',
        timeline: '2026 – 2027',
        status: 'En cours',
        initialPriorityVotes: 514,
      },
      {
        id: 'fm-2',
        title: 'Modernisation du réseau d’adduction d’eau rurale (Taounate – Taza)',
        province: 'Taza',
        budget: '84 M DH',
        timeline: '2025',
        status: 'Livré',
        initialPriorityVotes: 332,
      },
      {
        id: 'fm-3',
        title: 'Pôle de formation professionnelle artisanat & numérique à Meknès',
        province: 'Meknès',
        budget: '56 M DH',
        timeline: '2026',
        status: 'Prévu',
        initialPriorityVotes: 274,
      },
    ],
  },
  {
    id: 'marrakech-safi',
    name: 'Marrakech-Safi',
    cities: ['Marrakech', 'Safi', 'Essaouira', 'El Kelâa des Sraghna'],
    summary: '1 640 établissements · 3 450 lits · 5 500 km de routes bitumées',
    recettesMdDH: { is: 8.9, tva: 9.7, ir: 7.1 },
    depensesMdDH: { investissement: 11.4, fonctionnement: 13.8 },
    projects: [
      {
        id: 'ms-1',
        title: 'Bus à haut niveau de service et mobilité verte Marrakech',
        province: 'Marrakech',
        budget: '210 M DH',
        timeline: '2025 – 2026',
        status: 'En cours',
        initialPriorityVotes: 390,
      },
      {
        id: 'ms-2',
        title: 'Unité régionale de soins maternels et pédiatriques à Safi',
        province: 'Safi',
        budget: '78 M DH',
        timeline: '2025',
        status: 'Livré',
        initialPriorityVotes: 304,
      },
      {
        id: 'ms-3',
        title: 'Réfection des pistes rurales scolaires du Haut-Atlas (Al Haouz)',
        province: 'Al Haouz',
        budget: '115 M DH',
        timeline: '2026',
        status: 'Prévu',
        initialPriorityVotes: 448,
      },
    ],
  },
  {
    id: 'tanger-tetouan-al-hoceima',
    name: 'Tanger-Tétouan-Al Hoceïma',
    cities: ['Tanger', 'Tétouan', 'Al Hoceïma', 'Larache'],
    summary: '1 380 établissements · 2 850 lits · 4 100 km de routes bitumées',
    recettesMdDH: { is: 12.6, tva: 11.8, ir: 8.9 },
    depensesMdDH: { investissement: 12.1, fonctionnement: 13.5 },
    projects: [
      {
        id: 'tta-1',
        title: 'Lycée d’excellence scientifique & internat rural à Chefchaouen',
        province: 'Chefchaouen',
        budget: '48 M DH',
        timeline: '2025 – 2026',
        status: 'En cours',
        initialPriorityVotes: 318,
      },
      {
        id: 'tta-2',
        title: 'Extension de l’hôpital provincial d’Al Hoceïma',
        province: 'Al Hoceïma',
        budget: '130 M DH',
        timeline: '2025',
        status: 'Livré',
        initialPriorityVotes: 295,
      },
      {
        id: 'tta-3',
        title: 'Voie express côtière Tétouan – Martil – Fnideq',
        province: 'Tétouan',
        budget: '165 M DH',
        timeline: '2026',
        status: 'Prévu',
        initialPriorityVotes: 241,
      },
    ],
  },
  {
    id: 'souss-massa',
    name: 'Souss-Massa',
    cities: ['Agadir', 'Inezgane', 'Taroudant', 'Tiznit'],
    summary: '1 120 établissements · 2 100 lits · 4 200 km de routes bitumées',
    recettesMdDH: { is: 7.4, tva: 8.1, ir: 5.9 },
    depensesMdDH: { investissement: 9.2, fonctionnement: 10.6 },
    projects: [
      {
        id: 'sm-1',
        title: 'Réseau intelligent d’eau potable & détection de fuites (Appel d’offres)',
        province: 'Agadir-Ida Outanane',
        budget: '8,2 M DH',
        timeline: '2026 – 2027',
        status: 'En cours',
        initialPriorityVotes: 405,
      },
      {
        id: 'sm-2',
        title: 'Électrification solaire de 35 dispensaires ruraux à Taroudant',
        province: 'Taroudant',
        budget: '29 M DH',
        timeline: '2025',
        status: 'Livré',
        initialPriorityVotes: 287,
      },
      {
        id: 'sm-3',
        title: 'Pôle universitaire technologique & agriculture durable',
        province: 'Chtouka-Aït Baha',
        budget: '72 M DH',
        timeline: '2026',
        status: 'Prévu',
        initialPriorityVotes: 230,
      },
    ],
  },
  {
    id: 'oriental',
    name: 'L’Oriental',
    cities: ['Oujda', 'Nador', 'Berkane', 'Taourirt'],
    summary: '940 établissements · 1 950 lits · 4 400 km de routes bitumées',
    recettesMdDH: { is: 4.9, tva: 5.6, ir: 4.8 },
    depensesMdDH: { investissement: 7.5, fonctionnement: 9.4 },
    projects: [
      {
        id: 'or-1',
        title: 'Désenclavement routier des communes de Figuig & Jerada',
        province: 'Figuig',
        budget: '96 M DH',
        timeline: '2025 – 2026',
        status: 'En cours',
        initialPriorityVotes: 278,
      },
      {
        id: 'or-2',
        title: 'Centre régional d’oncologie et de diagnostic (Oujda)',
        province: 'Oujda-Angad',
        budget: '110 M DH',
        timeline: '2025',
        status: 'Livré',
        initialPriorityVotes: 312,
      },
      {
        id: 'or-3',
        title: 'Bibliothèque et espace numérique des jeunes à Berkane',
        province: 'Berkane',
        budget: '24 M DH',
        timeline: '2026',
        status: 'Prévu',
        initialPriorityVotes: 184,
      },
    ],
  },
  {
    id: 'beni-mellal-khenifra',
    name: 'Béni Mellal-Khénifra',
    cities: ['Béni Mellal', 'Khouribga', 'Khénifra', 'Fquih Ben Salah'],
    summary: '1 040 établissements · 1 650 lits · 3 900 km de routes bitumées',
    recettesMdDH: { is: 4.1, tva: 4.5, ir: 3.9 },
    depensesMdDH: { investissement: 6.8, fonctionnement: 8.7 },
    projects: [
      {
        id: 'bmk-1',
        title: 'Transport scolaire rural & 14 nouvelles salles de classe (Azilal)',
        province: 'Azilal',
        budget: '38 M DH',
        timeline: '2025 – 2026',
        status: 'En cours',
        initialPriorityVotes: 341,
      },
      {
        id: 'bmk-2',
        title: 'Mise à niveau des urgences du CHR de Béni Mellal',
        province: 'Béni Mellal',
        budget: '52 M DH',
        timeline: '2025',
        status: 'Livré',
        initialPriorityVotes: 263,
      },
      {
        id: 'bmk-3',
        title: 'Ouvrage d’art et sécurisation de la RN8 vers Khénifra',
        province: 'Khénifra',
        budget: '74 M DH',
        timeline: '2026',
        status: 'Prévu',
        initialPriorityVotes: 196,
      },
    ],
  },
  {
    id: 'draa-tafilalet',
    name: 'Drâa-Tafilalet',
    cities: ['Errachidia', 'Ouarzazate', 'Zagora', 'Tinghir'],
    summary: '760 établissements · 1 100 lits · 4 700 km de routes bitumées',
    recettesMdDH: { is: 2.3, tva: 2.8, ir: 2.5 },
    depensesMdDH: { investissement: 6.4, fonctionnement: 7.2 },
    projects: [
      {
        id: 'dt-1',
        title: 'Modernisation solaire d’une clinique rurale (Appel d’offres ouvert)',
        province: 'Ouarzazate',
        budget: '4,5 M DH',
        timeline: '2026',
        status: 'En cours',
        initialPriorityVotes: 462,
      },
      {
        id: 'dt-2',
        title: 'Protection contre les crues et ponts ruraux à Tinghir',
        province: 'Tinghir',
        budget: '88 M DH',
        timeline: '2025',
        status: 'Livré',
        initialPriorityVotes: 309,
      },
      {
        id: 'dt-3',
        title: 'Internat scolaire et cantines solaires à Zagora',
        province: 'Zagora',
        budget: '31 M DH',
        timeline: '2026',
        status: 'Prévu',
        initialPriorityVotes: 254,
      },
    ],
  },
  {
    id: 'guelmim-oued-noun',
    name: 'Guelmim-Oued Noun',
    cities: ['Guelmim', 'Tan-Tan', 'Sidi Ifni', 'Assa-Zag'],
    summary: '240 établissements · 420 lits · 2 500 km de routes bitumées',
    recettesMdDH: { is: 1.2, tva: 1.5, ir: 1.4 },
    depensesMdDH: { investissement: 3.9, fonctionnement: 4.1 },
    projects: [
      {
        id: 'gon-1',
        title: 'Station de dessalement et réseau communal de Sidi Ifni',
        province: 'Sidi Ifni',
        budget: '64 M DH',
        timeline: '2025 – 2026',
        status: 'En cours',
        initialPriorityVotes: 221,
      },
      {
        id: 'gon-2',
        title: 'Centre hospitalier de proximité à Tan-Tan',
        province: 'Tan-Tan',
        budget: '45 M DH',
        timeline: '2025',
        status: 'Livré',
        initialPriorityVotes: 194,
      },
      {
        id: 'gon-3',
        title: 'Lycée qualifiant et complexe sportif à Guelmim',
        province: 'Guelmim',
        budget: '39 M DH',
        timeline: '2026',
        status: 'Prévu',
        initialPriorityVotes: 162,
      },
    ],
  },
  {
    id: 'laayoune-sakia-el-hamra',
    name: 'Laâyoune-Sakia El Hamra',
    cities: ['Laâyoune', 'Boujdour', 'Smara', 'Tarfaya'],
    summary: '190 établissements · 380 lits · 2 100 km de routes bitumées',
    recettesMdDH: { is: 2.1, tva: 2.4, ir: 1.9 },
    depensesMdDH: { investissement: 5.2, fonctionnement: 4.6 },
    projects: [
      {
        id: 'lsh-1',
        title: 'CHU régional et faculté de médecine de Laâyoune',
        province: 'Laâyoune',
        budget: '310 M DH',
        timeline: '2025 – 2026',
        status: 'En cours',
        initialPriorityVotes: 355,
      },
      {
        id: 'lsh-2',
        title: 'Liaison routière sécurisée Laâyoune – Smara',
        province: 'Smara',
        budget: '140 M DH',
        timeline: '2025',
        status: 'Livré',
        initialPriorityVotes: 247,
      },
      {
        id: 'lsh-3',
        title: 'Institut des métiers des énergies renouvelables à Tarfaya',
        province: 'Tarfaya',
        budget: '54 M DH',
        timeline: '2026',
        status: 'Prévu',
        initialPriorityVotes: 198,
      },
    ],
  },
  {
    id: 'dakhla-oued-ed-dahab',
    name: 'Dakhla-Oued Ed-Dahab',
    cities: ['Dakhla', 'Aousserd'],
    summary: '90 établissements · 200 lits · 1 500 km de routes bitumées',
    recettesMdDH: { is: 1.4, tva: 1.7, ir: 1.3 },
    depensesMdDH: { investissement: 4.8, fonctionnement: 3.4 },
    projects: [
      {
        id: 'dod-1',
        title: 'Dessalement éolien et alimentation agricole & urbaine de Dakhla',
        province: 'Oued Ed-Dahab',
        budget: '195 M DH',
        timeline: '2025 – 2026',
        status: 'En cours',
        initialPriorityVotes: 289,
      },
      {
        id: 'dod-2',
        title: 'Unité mobile médicale saharienne (Aousserd)',
        province: 'Aousserd',
        budget: '18 M DH',
        timeline: '2025',
        status: 'Livré',
        initialPriorityVotes: 176,
      },
      {
        id: 'dod-3',
        title: 'Lycée maritime et pôle logistique formation',
        province: 'Dakhla',
        budget: '62 M DH',
        timeline: '2026',
        status: 'Prévu',
        initialPriorityVotes: 151,
      },
    ],
  },
];

export const PACTE_INDICATORS: PacteIndicator[] = [
  {
    name: 'Publication des dépenses publiques',
    measure: '% du budget détaillé en ligne, date de dernière publication',
    objective: '100 %',
    result: '82 %',
    frequency: 'Trimestrielle',
    commitment: 'Transparence, bonne gestion',
    updatedAt: 'T1 2025',
    source: 'PLF 2025 / Ministère de l’Économie et des Finances',
    status: 'md',
    history: [60, 64, 68, 70, 72, 75, 76, 78, 79, 80, 81, 82],
  },
  {
    name: 'Taux de satisfaction des citoyens',
    measure: '% d’usagers satisfaits (questionnaire après chaque démarche)',
    objective: '75 %',
    result: '64 %',
    frequency: 'Mensuelle',
    commitment: 'Amélioration des services',
    updatedAt: '2025',
    source: 'DGI — Baromètre des usagers',
    status: 'md',
    history: [50, 52, 55, 54, 58, 60, 59, 61, 62, 63, 63, 64],
  },
  {
    name: 'Délais de traitement administratif',
    measure: 'Délai moyen de remboursement et de réponse aux réclamations, % traité à temps',
    objective: '30 jours',
    result: '48 jours',
    frequency: 'Mensuelle',
    commitment: 'Simplification',
    updatedAt: '2025',
    source: 'DGI — Suivi de la qualité de service',
    status: 'bd',
    history: [40, 42, 41, 44, 45, 46, 47, 46, 48, 49, 48, 48],
  },
  {
    name: 'Nombre de propositions citoyennes',
    measure: 'Propositions reçues, examinées, puis retenues',
    objective: '500 examinées sous 30 jours',
    result: '37 examinées',
    frequency: 'Trimestrielle',
    commitment: 'Participation',
    updatedAt: '2025',
    source: 'Plateforme Le Pacte Contribuable',
    status: 'md',
    history: [5, 8, 10, 14, 18, 20, 24, 27, 30, 33, 35, 37],
  },
];

export const SEED_PROPOSALS: PacteProposal[] = [
  {
    id: 'prop-1',
    theme: 'Simplification',
    region: 'National',
    status: 'Retenue',
    text: 'Pré-remplir automatiquement les attestations de retenue à la source sur le portail en ligne.',
    ts: 1740100000000,
  },
  {
    id: 'prop-2',
    theme: 'Transparence',
    region: 'Fès-Meknès',
    status: 'Examinée',
    text: 'Publier chaque trimestre le détail des projets régionaux d’écoles et d’hôpitaux financés.',
    ts: 1740000000000,
  },
  {
    id: 'prop-3',
    theme: 'Services publics',
    region: 'Casablanca-Settat',
    status: 'Reçue',
    text: 'Mettre en place un accusé de réception horodaté avec suivi en temps réel des réclamations.',
    ts: 1739900000000,
  },
];

export const TAX_RATES_AND_2027_PROJECTION = [
  {
    impot: 'IS — Impôt sur les Sociétés',
    actuel2025: 'Taux progressifs en convergence (17,5 % à 20 % PME ; 32 % grandes entreprises ; 39,25 % banques/assurances)',
    projection2027: 'Cible unifiée Loi-Cadre 69-19 : 20 % (bénéfice < 100 M DH), 35 % (≥ 100 M DH), 40 % (établissements financiers)',
    impact: 'Visibilité pluriannuelle pour l’investissement productif et baisse de la pression sur les PME.',
  },
  {
    impot: 'IR — Impôt sur le Revenu',
    actuel2025: 'Exonération portée à 40 000 DH/an (PLF 2025), barème révisé avec taux marginal réduit à 37 %',
    projection2027: 'Extension de la retenue à la source automatisée, numérisation intégrale et crédit d’impôt formation/transition verte',
    impact: 'Hausse du pouvoir d’achat des classes moyennes et simplification pour les salariés & indépendants.',
  },
  {
    impot: 'TVA — Taxe sur la Valeur Ajoutée',
    actuel2025: 'Alignement vers 2 pôles principaux : 20 % (taux normal) et 10 % (taux réduit), exonérations ciblées produits de base',
    projection2027: 'Achèvement de la neutralité de la TVA (remboursement du crédit de TVA sous 30 jours, facturation électronique)',
    impact: 'Élimination de l’effet de butoir sur la trésorerie des entreprises formelles.',
  },
];

export const SIMPLIFIED_REGIMES = [
  {
    name: 'Statut Auto-Entrepreneur',
    who: 'Activités individuelles (CA ≤ 500 000 DH services / ≤ 200 000 DH commerce-artisanat)',
    rate: '1 % du CA (prestations) · 0,5 % du CA (commerce/industrie)',
    example: 'Exemple : 120 000 DH de CA annuel en conseil = 1 200 DH d’impôt par an (300 DH/trimestre) + couverture AMO incluse.',
  },
  {
    name: 'CPU — Contribution Professionnelle Unique',
    who: 'Commerçants, artisans et prestataires de proximité (ex-forfaitaires)',
    rate: '10 % sur une base forfaitaire + droit complémentaire AMO (protection sociale)',
    example: 'Exemple : atelier de menuiserie à Fès (CA 180 000 DH) : impôt unique trimestriel simplifié + accès AMO & crédits TPE.',
  },
  {
    name: 'Professions libérales & TPE (Régime RNS)',
    who: 'Médecins, architectes, avocats, bureaux d’études, consultants',
    rate: 'Résultat net simplifié (recettes encaissées − dépenses justifiées), barème IR 2025 (0 % jusqu’à 40 000 DH)',
    example: 'Exemple : revenu net annuel 95 000 DH → abattement exonéré 40 000 DH + tranches progressives réduites.',
  },
];

export const REFORM_ROADMAP = [
  {
    period: '2023 – 2024',
    status: 'Réalisé' as const,
    title: 'Convergence progressive de l’IS & réforme de la TVA',
    detail: 'Amorçage de la baisse vers 20 % pour les PME, rationalisation des taux intermédiaires de TVA (eau, électricité, produits de base exonérés).',
  },
  {
    period: '2025',
    status: 'Réalisé' as const,
    title: 'Allègement de l’IR & généralisation de la télédéclaration',
    detail: 'Seuil d’exonération relevé à 40 000 DH/an, taux marginal ramené à 37 %, déploiement de SIMPL et des indicateurs de transparence budgétaire.',
  },
  {
    period: '2026',
    status: 'En cours' as const,
    title: 'Facturation électronique & budgets participatifs territoriaux',
    detail: 'Remboursement accéléré des crédits de TVA (< 30 jours), ouverture de l’observatoire régional et vote citoyen sur les appels d’offres.',
  },
  {
    period: 'Horizon 2027',
    status: 'À venir' as const,
    title: 'Cible finale Loi-Cadre 69-19 & Contrat fiscal unifié',
    detail: 'Stabilisation complète des taux cibles IS (20 % / 35 % / 40 %) et TVA (10 % / 20 %), intégration CNSS-DGI pour la protection sociale universelle.',
  },
];

export const OFFICIAL_SIMPL_PORTALS = [
  {
    code: 'SIMPL-IS',
    title: 'Impôt sur les Sociétés',
    deadline: 'Déclaration annuelle : 31 mars · Acomptes : fin mars, juin, sept., déc.',
    url: 'https://www.tax.gov.ma',
    description: 'Dépôt des liasses fiscales, acomptes provisionnels et télépaiement.',
  },
  {
    code: 'SIMPL-TVA',
    title: 'Taxe sur la Valeur Ajoutée',
    deadline: 'Mensuelle (avant le 20) ou Trimestrielle (avant le 20 avril, juil., oct., janv.)',
    url: 'https://www.tax.gov.ma',
    description: 'Déclaration du chiffre d’affaires, déductions et demande de remboursement.',
  },
  {
    code: 'SIMPL-IR',
    title: 'Impôt sur le Revenu',
    deadline: 'Revenus professionnels / fonciers : 30 avril · Auto-entrepreneur : trimestriel',
    url: 'https://www.tax.gov.ma',
    description: 'Déclaration annuelle du revenu global, attestations et délais de paiement.',
  },
  {
    code: 'Marchés Publics',
    title: 'Portail des Appels d’Offres',
    deadline: 'Soumissions dématérialisées en continu',
    url: 'https://www.marchespublics.gov.ma',
    description: 'Accès aux dossiers d’appels d’offres (ex. quota 30 % réservé aux PME marocaines).',
  },
];

export const FES_MEKNES_CITIES: string[] = [
  'Fès',
  'Meknès',
  'Taza',
  'Ifrane',
  'Sefrou',
  'Moulay Yacoub',
  'El Hajeb',
  'Boulemane',
  'Taounate',
];

export const FES_MEKNES_TENDERS: PublicTender[] = [
  {
    id: 'tender-fes-highschool',
    code: 'AO-2026-FM-014',
    title: 'Construction d’un Lycée public bioclimatique moderne à Fès',
    region: 'Fès-Meknès · Fès',
    sectorTitle: 'Éducation',
    budgetDH: 12_000_000,
    deadlineDate: '15 Déc 2026',
    imageUrl: `${BASE_URL}src/assets/images/tender_fes_highschool_1795355855508.jpg`,
    summary:
      'Lycée public de 24 salles bioclimatiques avec laboratoires scientifiques, médiathèque numérique, ombrières solaires et plateau sportif pour 1 100 élèves à Fès.',
    bids: [
      {
        id: 'bid-atlas-megabuild',
        companyName: 'Atlas MegaBuild Corp',
        enterpriseType: 'Large Corporate',
        city: 'Casablanca',
        foundedYear: 1989,
        technicalPriceScore: 82,
        initialCitizenVotes: 142,
        bidPriceDH: 11_850_000,
        deliveryMonths: 16,
        ecoRating: 'B+',
        localJobsCreated: 45,
        certifications: 'ISO 9001 · Classe 1 BTP',
        summary:
          'Modèle clé en main standardisé adossé à des flottes nationales de chantier avec sous-traitance majoritaire.',
      },
      {
        id: 'bid-fes-greenbuild',
        companyName: 'Fès GreenBuild SARL',
        enterpriseType: 'Local SME',
        city: 'Fès',
        foundedYear: 2017,
        technicalPriceScore: 75,
        initialCitizenVotes: 388,
        bidPriceDH: 11_420_000,
        deliveryMonths: 14,
        ecoRating: 'A+',
        localJobsCreated: 92,
        certifications: 'HQE Maroc · PME Engagée',
        summary:
          'PME éco-construction de Fès utilisant pierre calcaire thermique locale, récupération des eaux de pluie et 90 % d’artisans de Fès-Meknès.',
      },
      {
        id: 'bid-alomrane-youth',
        companyName: 'Al-Omrane Youth Engineering',
        enterpriseType: 'Local SME',
        city: 'Meknès',
        foundedYear: 2020,
        technicalPriceScore: 74,
        initialCitizenVotes: 270,
        bidPriceDH: 11_290_000,
        deliveryMonths: 15,
        ecoRating: 'A',
        localJobsCreated: 78,
        certifications: 'ISO 14001 · Coopérative Jeunes Ingénieurs',
        summary:
          'PME fondée par des lauréats ENSAM Meknès proposant des classes connectées modulaires, suivi transparent par caméra et quota d’apprentis locaux.',
      },
    ],
  },
  {
    id: 'tender-fes-clinic',
    code: 'AO-2026-FM-029',
    title: 'Modernisation solaire du centre de santé & maternité rurale (Taza – Taounate)',
    region: 'Fès-Meknès · Taza / Taounate',
    sectorTitle: 'Santé',
    budgetDH: 4_500_000,
    deadlineDate: '22 Déc 2026',
    imageUrl: `${BASE_URL}src/assets/images/tender_solar_clinic_1795355856722.jpg`,
    summary:
      'Réhabilitation complète d’une maternité et unité d’urgences rurales dans le Rif de Fès-Meknès avec autonomie solaire 100 %, chaîne du froid vaccinale et télémédecine.',
    bids: [
      {
        id: 'bid-maghreb-infragroup',
        companyName: 'Maghreb InfraGroup SA',
        enterpriseType: 'Large Corporate',
        city: 'Rabat',
        foundedYear: 1994,
        technicalPriceScore: 81,
        initialCitizenVotes: 95,
        bidPriceDH: 4_460_000,
        deliveryMonths: 10,
        ecoRating: 'B+',
        localJobsCreated: 22,
        certifications: 'ISO 9001 · BTP Médical National',
        summary:
          'Grand groupe d’infrastructure offrant un lot d’équipement hospitalier standardisé importé via la plateforme logistique centrale.',
      },
      {
        id: 'bid-fes-sunmed',
        companyName: 'Saïss SunMed SARL',
        enterpriseType: 'Local SME',
        city: 'Fès',
        foundedYear: 2018,
        technicalPriceScore: 76,
        initialCitizenVotes: 310,
        bidPriceDH: 4_280_000,
        deliveryMonths: 8,
        ecoRating: 'A+',
        localJobsCreated: 48,
        certifications: 'Certifié Solaire MASEN · PME Locale',
        summary:
          'PME régionale spécialisée en autonomie solaire médicale avec 72h de stockage batterie, isolation thermique et maintenance gratuite sur site pendant 5 ans.',
      },
      {
        id: 'bid-taza-ecohealth',
        companyName: 'Taza EcoHealth Bâtisseurs',
        enterpriseType: 'Local SME',
        city: 'Taza',
        foundedYear: 2019,
        technicalPriceScore: 73,
        initialCitizenVotes: 245,
        bidPriceDH: 4_190_000,
        deliveryMonths: 9,
        ecoRating: 'A',
        localJobsCreated: 41,
        certifications: 'Bâtiment Vert PME · Conforme CNSS',
        summary:
          'Équipe d’ingénieurs de Taza privilégiant la pierre locale, des espaces d’attente ombragés et un phasage en 9 mois sans interruption des soins.',
      },
    ],
  },
  {
    id: 'tender-fes-water',
    code: 'AO-2026-FM-041',
    title: 'Réseau intelligent d’eau potable & détection de fuites (Meknès – Ifrane)',
    region: 'Fès-Meknès · Meknès / Ifrane',
    sectorTitle: 'Routes & Services publics',
    budgetDH: 8_200_000,
    deadlineDate: '08 Jan 2027',
    imageUrl: `${BASE_URL}src/assets/images/tender_water_network_1795355861519.jpg`,
    summary:
      'Renouvellement de 18 km de conduites d’eau potable et capteurs acoustiques IoT dans le bassin Meknès-Sefrou-Ifrane pour réduire les pertes d’eau de 34 %.',
    bids: [
      {
        id: 'bid-omnium-hydromaroc',
        companyName: 'Omnium HydroMaroc SA',
        enterpriseType: 'Large Corporate',
        city: 'Casablanca',
        foundedYear: 1984,
        technicalPriceScore: 83,
        initialCitizenVotes: 120,
        bidPriceDH: 8_150_000,
        deliveryMonths: 12,
        ecoRating: 'B+',
        localJobsCreated: 34,
        certifications: 'ISO 9001 · Hydraulique Classe 1',
        summary:
          'Opérateur hydraulique national proposant une télégestion SCADA propriétaire et de fortes garanties financières.',
      },
      {
        id: 'bid-meknes-aquatech',
        companyName: 'Meknès AquaTech PME',
        enterpriseType: 'Local SME',
        city: 'Meknès',
        foundedYear: 2016,
        technicalPriceScore: 77,
        initialCitizenVotes: 295,
        bidPriceDH: 7_840_000,
        deliveryMonths: 11,
        ecoRating: 'A+',
        localJobsCreated: 64,
        certifications: 'Hydro Open-Data · PME Innovante',
        summary:
          'PME hydraulique de Meknès déployant une télémétrie ouverte visible sur les tableaux de bord communaux, réduisant de 40 % les coûts de maintenance.',
      },
      {
        id: 'bid-atlas-civil',
        companyName: 'Moyen-Atlas Génie Civil SARL',
        enterpriseType: 'Local SME',
        city: 'Sefrou',
        foundedYear: 2015,
        technicalPriceScore: 72,
        initialCitizenVotes: 185,
        bidPriceDH: 7_690_000,
        deliveryMonths: 12,
        ecoRating: 'A',
        localJobsCreated: 58,
        certifications: 'ISO 14001 · PME Régionale',
        summary:
          'Coopérative de génie civil de Sefrou spécialisée dans la pose sans tranchée afin de limiter les coupures de voirie pour les commerçants et riverains.',
      },
    ],
  },
];
