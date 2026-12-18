import { Locale } from './translations';

export interface LocalizedIndicator {
  name: string;
  measure: string;
  objective: string;
  result: string;
  frequency: string;
  commitment: string;
  updatedAt: string;
  source: string;
}

export interface LocalizedTaxRateRow {
  impot: string;
  actuel2025: string;
  projection2027: string;
  impact: string;
}

export interface LocalizedRegime {
  name: string;
  who: string;
  rate: string;
  example: string;
}

export interface LocalizedRoadmapStep {
  period: string;
  statusLabel: string;
  title: string;
  detail: string;
}

export interface LocalizedPortal {
  code: string;
  title: string;
  deadline: string;
  description: string;
}

export interface LocalizedTenderCopy {
  title: string;
  region: string;
  sectorTitle: string;
  deadlineDate: string;
  summary: string;
}

export interface LocalizedBidCopy {
  enterpriseType: string;
  city: string;
  certifications: string;
  summary: string;
}

export interface LocalizedSeedProposal {
  theme: string;
  region: string;
  statusLabel: string;
  text: string;
}

export interface PacteDataL10n {
  regionName: string;
  countryLabel: string;
  taxCategories: Record<string, string>;
  cities: Record<string, string>;
  indicators: LocalizedIndicator[];
  taxRates: LocalizedTaxRateRow[];
  regimes: LocalizedRegime[];
  roadmap: LocalizedRoadmapStep[];
  contratRows: string[][];
  portals: Record<string, LocalizedPortal>;
  tenders: Record<string, LocalizedTenderCopy>;
  bids: Record<string, LocalizedBidCopy>;
  seedProposals: Record<string, LocalizedSeedProposal>;
  proposalStatuses: Record<'Retenue' | 'Examinée' | 'Reçue', string>;
  toastPaid: string;
  toastPriority: (rank: number, title: string) => string;
}

export const PACTE_DATA_L10N: Record<Locale, PacteDataL10n> = {
  fr: {
    regionName: 'Fès-Meknès',
    countryLabel: 'Fès-Meknès, Maroc',
    taxCategories: {
      'IS — Impôt sur les Sociétés': 'IS — Impôt sur les Sociétés',
      "Taxe d'Habitation": "Taxe d'Habitation",
      'Taxe Professionnelle': 'Taxe Professionnelle',
      'Combined Annual Civic Tax': 'Contribution Civique Annuelle Combinée',
    },
    cities: {
      Fès: 'Fès',
      Meknès: 'Meknès',
      Taza: 'Taza',
      Ifrane: 'Ifrane',
      Sefrou: 'Sefrou',
      'Moulay Yacoub': 'Moulay Yacoub',
      'El Hajeb': 'El Hajeb',
      Boulemane: 'Boulemane',
      Taounate: 'Taounate',
    },
    indicators: [
      {
        name: 'Publication des dépenses publiques',
        measure: '% du budget détaillé en ligne, date de dernière publication',
        objective: '100 %',
        result: '82 %',
        frequency: 'Trimestrielle',
        commitment: 'Transparence, bonne gestion',
        updatedAt: 'T1 2025',
        source: 'PLF 2025 / Ministère de l’Économie et des Finances',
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
      },
    ],
    taxRates: [
      {
        impot: 'IS — Impôt sur les Sociétés',
        actuel2025:
          'Taux progressifs en convergence (17,5 % à 20 % PME ; 32 % grandes entreprises ; 39,25 % banques/assurances)',
        projection2027:
          'Cible unifiée Loi-Cadre 69-19 : 20 % (bénéfice < 100 M DH), 35 % (≥ 100 M DH), 40 % (établissements financiers)',
        impact:
          'Visibilité pluriannuelle pour l’investissement productif et baisse de la pression sur les PME.',
      },
      {
        impot: 'IR — Impôt sur le Revenu',
        actuel2025:
          'Exonération portée à 40 000 DH/an (PLF 2025), barème révisé avec taux marginal réduit à 37 %',
        projection2027:
          'Extension de la retenue à la source automatisée, numérisation intégrale et crédit d’impôt formation/transition verte',
        impact:
          'Hausse du pouvoir d’achat des classes moyennes et simplification pour les salariés & indépendants.',
      },
      {
        impot: 'TVA — Taxe sur la Valeur Ajoutée',
        actuel2025:
          'Alignement vers 2 pôles principaux : 20 % (taux normal) et 10 % (taux réduit), exonérations ciblées produits de base',
        projection2027:
          'Achèvement de la neutralité de la TVA (remboursement du crédit de TVA sous 30 jours, facturation électronique)',
        impact: 'Élimination de l’effet de butoir sur la trésorerie des entreprises formelles.',
      },
    ],
    regimes: [
      {
        name: 'Statut Auto-Entrepreneur',
        who: 'Activités individuelles (CA ≤ 500 000 DH services / ≤ 200 000 DH commerce-artisanat)',
        rate: '1 % du CA (prestations) · 0,5 % du CA (commerce/industrie)',
        example:
          'Exemple : 120 000 DH de CA annuel en conseil = 1 200 DH d’impôt par an (300 DH/trimestre) + couverture AMO incluse.',
      },
      {
        name: 'CPU — Contribution Professionnelle Unique',
        who: 'Commerçants, artisans et prestataires de proximité (ex-forfaitaires)',
        rate: '10 % sur une base forfaitaire + droit complémentaire AMO (protection sociale)',
        example:
          'Exemple : atelier de menuiserie à Fès (CA 180 000 DH) : impôt unique trimestriel simplifié + accès AMO & crédits TPE.',
      },
      {
        name: 'Professions libérales & TPE (Régime RNS)',
        who: 'Médecins, architectes, avocats, bureaux d’études, consultants',
        rate: 'Résultat net simplifié (recettes encaissées − dépenses justifiées), barème IR 2025 (0 % jusqu’à 40 000 DH)',
        example:
          'Exemple : revenu net annuel 95 000 DH → abattement exonéré 40 000 DH + tranches progressives réduites.',
      },
    ],
    roadmap: [
      {
        period: '2023 – 2024',
        statusLabel: 'Réalisé',
        title: 'Convergence progressive de l’IS & réforme de la TVA',
        detail:
          'Amorçage de la baisse vers 20 % pour les PME, rationalisation des taux intermédiaires de TVA (eau, électricité, produits de base exonérés).',
      },
      {
        period: '2025',
        statusLabel: 'Réalisé',
        title: 'Allègement de l’IR & généralisation de la télédéclaration',
        detail:
          'Seuil d’exonération relevé à 40 000 DH/an, taux marginal ramené à 37 %, déploiement de SIMPL et des indicateurs de transparence budgétaire.',
      },
      {
        period: '2026',
        statusLabel: 'En cours',
        title: 'Facturation électronique & budgets participatifs territoriaux',
        detail:
          'Remboursement accéléré des crédits de TVA (< 30 jours), ouverture de l’observatoire régional et vote citoyen sur les appels d’offres.',
      },
      {
        period: 'Horizon 2027',
        statusLabel: 'À venir',
        title: 'Cible finale Loi-Cadre 69-19 & Contrat fiscal unifié',
        detail:
          'Stabilisation complète des taux cibles IS (20 % / 35 % / 40 %) et TVA (10 % / 20 %), intégration CNSS-DGI pour la protection sociale universelle.',
      },
    ],
    contratRows: [
      [
        'Déclarer',
        'Déclarer ses revenus de façon exacte, dans les délais',
        'Transparence',
        'Publier chaque trimestre l’usage des recettes',
        'Date de dernière publication, % du budget détaillé',
      ],
      [
        'Payer',
        'Régler ses impôts à l’échéance',
        'Bonne gestion',
        'Utiliser l’argent public avec rigueur et rendre des comptes',
        'Exécution budgétaire, conclusions des audits publiés',
      ],
      [
        'Respecter',
        'Se conformer à ses obligations fiscales et signaler toute erreur',
        'Amélioration des services publics',
        'Améliorer les services financés par l’impôt',
        'Délai de remboursement, taux de satisfaction des usagers',
      ],
      [
        '',
        '',
        'Simplification administrative',
        'Réduire le temps et les pièces demandées',
        'Temps moyen de déclaration, % de démarches en ligne',
      ],
    ],
    portals: {
      'SIMPL-IS': {
        code: 'SIMPL-IS',
        title: 'Impôt sur les Sociétés',
        deadline: 'Déclaration annuelle : 31 mars · Acomptes : fin mars, juin, sept., déc.',
        description: 'Dépôt des liasses fiscales, acomptes provisionnels et télépaiement.',
      },
      'SIMPL-TVA': {
        code: 'SIMPL-TVA',
        title: 'Taxe sur la Valeur Ajoutée',
        deadline: 'Mensuelle (avant le 20) ou Trimestrielle (avant le 20 avril, juil., oct., janv.)',
        description: 'Déclaration du chiffre d’affaires, déductions et demande de remboursement.',
      },
      'SIMPL-IR': {
        code: 'SIMPL-IR',
        title: 'Impôt sur le Revenu',
        deadline: 'Revenus professionnels / fonciers : 30 avril · Auto-entrepreneur : trimestriel',
        description: 'Déclaration annuelle du revenu global, attestations et délais de paiement.',
      },
      'Marchés Publics': {
        code: 'Marchés Publics',
        title: 'Portail des Appels d’Offres',
        deadline: 'Soumissions dématérialisées en continu',
        description:
          'Accès aux dossiers d’appels d’offres (ex. quota 30 % réservé aux PME marocaines).',
      },
    },
    tenders: {
      'tender-fes-highschool': {
        title: 'Construction d’un Lycée public bioclimatique moderne à Fès',
        region: 'Fès-Meknès · Fès',
        sectorTitle: 'Éducation',
        deadlineDate: '15 Déc 2026',
        summary:
          'Lycée public de 24 salles bioclimatiques avec laboratoires scientifiques, médiathèque numérique, ombrières solaires et plateau sportif pour 1 100 élèves à Fès.',
      },
      'tender-fes-clinic': {
        title: 'Modernisation solaire du centre de santé & maternité rurale (Taza – Taounate)',
        region: 'Fès-Meknès · Taza / Taounate',
        sectorTitle: 'Santé',
        deadlineDate: '22 Déc 2026',
        summary:
          'Réhabilitation complète d’une maternité et unité d’urgences rurales dans le Rif de Fès-Meknès avec autonomie solaire 100 %, chaîne du froid vaccinale et télémédecine.',
      },
      'tender-fes-water': {
        title: 'Réseau intelligent d’eau potable & détection de fuites (Meknès – Ifrane)',
        region: 'Fès-Meknès · Meknès / Ifrane',
        sectorTitle: 'Routes & Services publics',
        deadlineDate: '08 Jan 2027',
        summary:
          'Renouvellement de 18 km de conduites d’eau potable et capteurs acoustiques IoT dans le bassin Meknès-Sefrou-Ifrane pour réduire les pertes d’eau de 34 %.',
      },
    },
    bids: {
      'bid-atlas-megabuild': {
        enterpriseType: 'Grande entreprise',
        city: 'Casablanca',
        certifications: 'ISO 9001 · Classe 1 BTP',
        summary:
          'Modèle clé en main standardisé adossé à des flottes nationales de chantier avec sous-traitance majoritaire.',
      },
      'bid-fes-greenbuild': {
        enterpriseType: 'PME locale',
        city: 'Fès',
        certifications: 'HQE Maroc · PME Engagée',
        summary:
          'PME éco-construction de Fès utilisant pierre calcaire thermique locale, récupération des eaux de pluie et 90 % d’artisans de Fès-Meknès.',
      },
      'bid-alomrane-youth': {
        enterpriseType: 'PME locale',
        city: 'Meknès',
        certifications: 'ISO 14001 · Coopérative Jeunes Ingénieurs',
        summary:
          'PME fondée par des lauréats ENSAM Meknès proposant des classes connectées modulaires, suivi transparent par caméra et quota d’apprentis locaux.',
      },
      'bid-maghreb-infragroup': {
        enterpriseType: 'Grande entreprise',
        city: 'Rabat',
        certifications: 'ISO 9001 · BTP Médical National',
        summary:
          'Grand groupe d’infrastructure offrant un lot d’équipement hospitalier standardisé importé via la plateforme logistique centrale.',
      },
      'bid-fes-sunmed': {
        enterpriseType: 'PME locale',
        city: 'Fès',
        certifications: 'Certifié Solaire MASEN · PME Locale',
        summary:
          'PME régionale spécialisée en autonomie solaire médicale avec 72h de stockage batterie, isolation thermique et maintenance gratuite sur site pendant 5 ans.',
      },
      'bid-taza-ecohealth': {
        enterpriseType: 'PME locale',
        city: 'Taza',
        certifications: 'Bâtiment Vert PME · Conforme CNSS',
        summary:
          'Équipe d’ingénieurs de Taza privilégiant la pierre locale, des espaces d’attente ombragés et un phasage en 9 mois sans interruption des soins.',
      },
      'bid-omnium-hydromaroc': {
        enterpriseType: 'Grande entreprise',
        city: 'Casablanca',
        certifications: 'ISO 9001 · Hydraulique Classe 1',
        summary:
          'Opérateur hydraulique national proposant une télégestion SCADA propriétaire et de fortes garanties financières.',
      },
      'bid-meknes-aquatech': {
        enterpriseType: 'PME locale',
        city: 'Meknès',
        certifications: 'Hydro Open-Data · PME Innovante',
        summary:
          'PME hydraulique de Meknès déployant une télémétrie ouverte visible sur les tableaux de bord communaux, réduisant de 40 % les coûts de maintenance.',
      },
      'bid-atlas-civil': {
        enterpriseType: 'PME locale',
        city: 'Sefrou',
        certifications: 'ISO 14001 · PME Régionale',
        summary:
          'Coopérative de génie civil de Sefrou spécialisée dans la pose sans tranchée afin de limiter les coupures de voirie pour les commerçants et riverains.',
      },
    },
    seedProposals: {
      'prop-1': {
        theme: 'Simplification',
        region: 'National',
        statusLabel: 'Retenue',
        text: 'Pré-remplir automatiquement les attestations de retenue à la source sur le portail en ligne.',
      },
      'prop-2': {
        theme: 'Transparence',
        region: 'Fès-Meknès',
        statusLabel: 'Examinée',
        text: 'Publier chaque trimestre le détail des projets régionaux d’écoles et d’hôpitaux financés.',
      },
      'prop-3': {
        theme: 'Services publics',
        region: 'Fès-Meknès (Fès)',
        statusLabel: 'Reçue',
        text: 'Mettre en place un accusé de réception horodaté avec suivi en temps réel des réclamations.',
      },
    },
    proposalStatuses: { Retenue: 'Retenue', Examinée: 'Examinée', Reçue: 'Reçue' },
    toastPaid:
      'Impôt payé ! Vous pouvez maintenant prioriser les projets et voter sur les Appels d’Offres de Fès-Meknès.',
    toastPriority: (rank, title) => `Priorité #${rank} enregistrée pour : ${title}`,
  },

  en: {
    regionName: 'Fès-Meknès',
    countryLabel: 'Fès-Meknès, Morocco',
    taxCategories: {
      'IS — Impôt sur les Sociétés': 'IS — Corporate Income Tax',
      "Taxe d'Habitation": 'Housing Tax (TH)',
      'Taxe Professionnelle': 'Business License Tax (TP)',
      'Combined Annual Civic Tax': 'Combined Annual Civic Tax',
    },
    cities: {
      Fès: 'Fez',
      Meknès: 'Meknes',
      Taza: 'Taza',
      Ifrane: 'Ifrane',
      Sefrou: 'Sefrou',
      'Moulay Yacoub': 'Moulay Yacoub',
      'El Hajeb': 'El Hajeb',
      Boulemane: 'Boulemane',
      Taounate: 'Taounate',
    },
    indicators: [
      {
        name: 'Publication of public spending',
        measure: '% of detailed budget online, last publication date',
        objective: '100%',
        result: '82%',
        frequency: 'Quarterly',
        commitment: 'Transparency, sound management',
        updatedAt: 'Q1 2025',
        source: 'Finance Bill 2025 / Ministry of Economy & Finance',
      },
      {
        name: 'Citizen satisfaction rate',
        measure: '% of satisfied users (post-filing survey)',
        objective: '75%',
        result: '64%',
        frequency: 'Monthly',
        commitment: 'Service improvement',
        updatedAt: '2025',
        source: 'DGI — User Barometer',
      },
      {
        name: 'Administrative processing time',
        measure: 'Average refund & claim response time, % handled on schedule',
        objective: '30 days',
        result: '48 days',
        frequency: 'Monthly',
        commitment: 'Simplification',
        updatedAt: '2025',
        source: 'DGI — Service Quality Tracking',
      },
      {
        name: 'Citizen proposals submitted',
        measure: 'Proposals received, reviewed, and adopted',
        objective: '500 reviewed within 30 days',
        result: '37 reviewed',
        frequency: 'Quarterly',
        commitment: 'Participation',
        updatedAt: '2025',
        source: 'The Taxpayer Pact Platform',
      },
    ],
    taxRates: [
      {
        impot: 'IS — Corporate Income Tax',
        actuel2025:
          'Progressive convergence rates (17.5% to 20% SMEs; 32% large corporations; 39.25% banks/insurers)',
        projection2027:
          'Unified Framework Law 69-19 target: 20% (profit < 100M DH), 35% (≥ 100M DH), 40% (financial institutions)',
        impact: 'Multi-year predictability for investment and lower tax pressure on SMEs.',
      },
      {
        impot: 'IR — Personal Income Tax',
        actuel2025:
          'Tax-free threshold raised to 40,000 DH/year (PLF 2025), marginal rate lowered to 37%',
        projection2027:
          'Automated withholding expansion, full digitalization, and training/green transition tax credits',
        impact: 'Higher middle-class purchasing power and simpler compliance for workers & freelancers.',
      },
      {
        impot: 'VAT — Value Added Tax',
        actuel2025:
          'Alignment toward 2 core rates: 20% (standard) and 10% (reduced), targeted exemptions on essentials',
        projection2027:
          'Full VAT neutrality (refund of VAT credits within 30 days, mandatory e-invoicing)',
        impact: 'Eliminates cash-flow lockups for formal businesses.',
      },
    ],
    regimes: [
      {
        name: 'Auto-Entrepreneur Status',
        who: 'Sole traders (turnover ≤ 500,000 DH services / ≤ 200,000 DH trade & crafts)',
        rate: '1% of turnover (services) · 0.5% of turnover (commerce/industry)',
        example:
          'Example: 120,000 DH annual consulting revenue = 1,200 DH tax/year (300 DH/quarter) + AMO health coverage.',
      },
      {
        name: 'CPU — Unified Professional Contribution',
        who: 'Merchants, artisans, and local service providers',
        rate: '10% on fixed tax base + supplemental AMO contribution (social protection)',
        example:
          'Example: carpentry workshop in Fez (180,000 DH turnover): single quarterly payment + AMO & SME credit access.',
      },
      {
        name: 'Liberal Professions & SMEs (RNS)',
        who: 'Doctors, architects, lawyers, engineering firms, consultants',
        rate: 'Simplified net income (cash receipts − eligible expenses), 2025 IR scale (0% up to 40,000 DH)',
        example:
          'Example: 95,000 DH net annual income → 40,000 DH exempt allowance + lower progressive brackets.',
      },
    ],
    roadmap: [
      {
        period: '2023 – 2024',
        statusLabel: 'Completed',
        title: 'Progressive CIT convergence & VAT reform',
        detail:
          'Began reduction toward 20% for SMEs and streamlined intermediate VAT rates (exemptions for water, electricity, staples).',
      },
      {
        period: '2025',
        statusLabel: 'Completed',
        title: 'Personal tax relief & universal e-filing',
        detail:
          'Exemption raised to 40,000 DH/year, top rate cut to 37%, expansion of SIMPL portals and transparency metrics.',
      },
      {
        period: '2026',
        statusLabel: 'In Progress',
        title: 'E-invoicing & territorial participatory budgets',
        detail:
          'Faster VAT credit refunds (< 30 days), launch of regional observatory and citizen voting on public tenders.',
      },
      {
        period: '2027 Horizon',
        statusLabel: 'Upcoming',
        title: 'Final Framework Law 69-19 target & Unified Tax Contract',
        detail:
          'Full stabilization of CIT (20% / 35% / 40%) and VAT (10% / 20%) targets plus CNSS–DGI universal social coverage integration.',
      },
    ],
    contratRows: [
      [
        'File',
        'Report income accurately and on schedule',
        'Transparency',
        'Publish quarterly reports on how revenue is spent',
        'Latest publication date, % of detailed budget',
      ],
      [
        'Pay',
        'Settle taxes due by the legal deadline',
        'Sound management',
        'Manage public funds rigorously and stay accountable',
        'Budget execution, published audit conclusions',
      ],
      [
        'Comply',
        'Meet tax obligations and report any error',
        'Better public services',
        'Improve services funded by taxation',
        'Refund turnaround time, citizen satisfaction rate',
      ],
      [
        '',
        '',
        'Administrative simplification',
        'Reduce filing time and required paperwork',
        'Average filing time, % of online procedures',
      ],
    ],
    portals: {
      'SIMPL-IS': {
        code: 'SIMPL-IS',
        title: 'Corporate Income Tax',
        deadline: 'Annual return: March 31 · Installments: end of March, June, Sept., Dec.',
        description: 'Submit corporate tax packages, quarterly installments, and e-payments.',
      },
      'SIMPL-TVA': {
        code: 'SIMPL-TVA',
        title: 'Value Added Tax',
        deadline: 'Monthly (before 20th) or Quarterly (before April 20, July, Oct., Jan.)',
        description: 'Turnover declarations, input deductions, and VAT refund claims.',
      },
      'SIMPL-IR': {
        code: 'SIMPL-IR',
        title: 'Personal Income Tax',
        deadline: 'Professional / property income: April 30 · Auto-entrepreneur: quarterly',
        description: 'Annual global income filing, tax clearance certificates, and payment extensions.',
      },
      'Marchés Publics': {
        code: 'Public Tenders',
        title: 'National Procurement Portal',
        deadline: 'Continuous electronic bidding',
        description: 'Access official public tender dossiers (including the 30% Moroccan SME quota).',
      },
    },
    tenders: {
      'tender-fes-highschool': {
        title: 'Construction of a Modern Bioclimatic Public High School in Fez',
        region: 'Fès-Meknès · Fez',
        sectorTitle: 'Education',
        deadlineDate: 'Dec 15, 2026',
        summary:
          '24-classroom bioclimatic public high school with science labs, digital media library, solar canopies, and sports courts for 1,100 students in Fez.',
      },
      'tender-fes-clinic': {
        title: 'Solar Modernization of Rural Health & Maternity Clinic (Taza – Taounate)',
        region: 'Fès-Meknès · Taza / Taounate',
        sectorTitle: 'Health',
        deadlineDate: 'Dec 22, 2026',
        summary:
          'Full upgrade of a rural maternity & emergency unit in Fès-Meknès with 100% solar autonomy, vaccine cold-chain storage, and telemedicine.',
      },
      'tender-fes-water': {
        title: 'Smart Drinking Water & Leak-Detection Network (Meknes – Ifrane)',
        region: 'Fès-Meknès · Meknes / Ifrane',
        sectorTitle: 'Roads & Public Services',
        deadlineDate: 'Jan 08, 2027',
        summary:
          'Replacement of 18 km of drinking-water mains plus IoT acoustic leak sensors across Meknes–Sefrou–Ifrane to cut water losses by 34%.',
      },
    },
    bids: {
      'bid-atlas-megabuild': {
        enterpriseType: 'Large Corporate',
        city: 'Casablanca',
        certifications: 'ISO 9001 · Class 1 Construction',
        summary:
          'Standardized turnkey delivery backed by national construction fleets and sub-contracting partners.',
      },
      'bid-fes-greenbuild': {
        enterpriseType: 'Local SME',
        city: 'Fez',
        certifications: 'HQE Morocco · Committed SME',
        summary:
          'Fez green-building SME using local thermal limestone, rainwater harvesting, and 90% Fès-Meknès artisans.',
      },
      'bid-alomrane-youth': {
        enterpriseType: 'Local SME',
        city: 'Meknes',
        certifications: 'ISO 14001 · Young Engineers Co-op',
        summary:
          'SME founded by ENSAM Meknes graduates offering connected modular classrooms, live camera transparency, and local apprentice quotas.',
      },
      'bid-maghreb-infragroup': {
        enterpriseType: 'Large Corporate',
        city: 'Rabat',
        certifications: 'ISO 9001 · National Medical BTP',
        summary:
          'Large infrastructure group offering standardized medical equipment packages imported via central logistics.',
      },
      'bid-fes-sunmed': {
        enterpriseType: 'Local SME',
        city: 'Fez',
        certifications: 'MASEN Solar Certified · Local SME',
        summary:
          'Regional SME specializing in medical solar autonomy with 72h battery backup, thermal insulation, and 5-year free on-site maintenance.',
      },
      'bid-taza-ecohealth': {
        enterpriseType: 'Local SME',
        city: 'Taza',
        certifications: 'Green Building SME · CNSS Compliant',
        summary:
          'Taza engineering team using local stone, shaded waiting areas, and a 9-month phased build keeping care uninterrupted.',
      },
      'bid-omnium-hydromaroc': {
        enterpriseType: 'Large Corporate',
        city: 'Casablanca',
        certifications: 'ISO 9001 · Hydraulics Class 1',
        summary:
          'National water utility contractor offering proprietary SCADA telemetry and strong financial guarantees.',
      },
      'bid-meknes-aquatech': {
        enterpriseType: 'Local SME',
        city: 'Meknes',
        certifications: 'Hydro Open-Data · Innovative SME',
        summary:
          'Meknes water SME deploying open-data telemetry visible on municipal dashboards, cutting maintenance costs by 40%.',
      },
      'bid-atlas-civil': {
        enterpriseType: 'Local SME',
        city: 'Sefrou',
        certifications: 'ISO 14001 · Regional SME',
        summary:
          'Sefrou civil engineering cooperative specializing in trenchless pipe laying to prevent road disruption for local shops.',
      },
    },
    seedProposals: {
      'prop-1': {
        theme: 'Simplification',
        region: 'National',
        statusLabel: 'Adopted',
        text: 'Automatically pre-fill withholding tax certificates on the online taxpayer portal.',
      },
      'prop-2': {
        theme: 'Transparency',
        region: 'Fès-Meknès',
        statusLabel: 'Under Review',
        text: 'Publish quarterly breakdowns of funded regional school and hospital projects.',
      },
      'prop-3': {
        theme: 'Public Services',
        region: 'Fès-Meknès (Fez)',
        statusLabel: 'Received',
        text: 'Provide a timestamped receipt with real-time tracking for taxpayer claims.',
      },
    },
    proposalStatuses: { Retenue: 'Adopted', Examinée: 'Under Review', Reçue: 'Received' },
    toastPaid:
      'Tax paid! You can now prioritize projects and vote on Fès-Meknès public tenders.',
    toastPriority: (rank, title) => `Priority #${rank} saved for: ${title}`,
  },

  ar: {
    regionName: 'فاس-مكناس',
    countryLabel: 'فاس-مكناس، المغرب',
    taxCategories: {
      'IS — Impôt sur les Sociétés': 'الضريبة على الشركات (IS)',
      "Taxe d'Habitation": 'رسم السكن',
      'Taxe Professionnelle': 'الرسم المهني',
      'Combined Annual Civic Tax': 'المساهمة المدنية السنوية الموحدة',
    },
    cities: {
      Fès: 'فاس',
      Meknès: 'مكناس',
      Taza: 'تازة',
      Ifrane: 'إفران',
      Sefrou: 'صفرو',
      'Moulay Yacoub': 'مولاي يعقوب',
      'El Hajeb': 'الحاجب',
      Boulemane: 'بولمان',
      Taounate: 'تاونات',
    },
    indicators: [
      {
        name: 'نشر النفقات العمومية',
        measure: 'نسبة الميزانية المفصلة عبر الإنترنت وتاريخ آخر نشر',
        objective: '100 %',
        result: '82 %',
        frequency: 'فصلية',
        commitment: 'الشفافية وحسن التدبير',
        updatedAt: 'الفصل 1 · 2025',
        source: 'قانون المالية 2025 / وزارة الاقتصاد والمالية',
      },
      {
        name: 'معدل رضا المواطنين',
        measure: 'نسبة المرتفقين الراضين (استبيان بعد كل إجراء)',
        objective: '75 %',
        result: '64 %',
        frequency: 'شهرية',
        commitment: 'تحسين جودة الخدمات',
        updatedAt: '2025',
        source: 'المديرية العامة للضرائب — مقياس المرتفقين',
      },
      {
        name: 'آجال المعالجة الإدارية',
        measure: 'متوسط أجل الاسترداد والرد على الشكايات',
        objective: '30 يوماً',
        result: '48 يوماً',
        frequency: 'شهرية',
        commitment: 'التبسيط الإداري',
        updatedAt: '2025',
        source: 'المديرية العامة للضرائب — تتبع الجودة',
      },
      {
        name: 'عدد المقترحات المواطنة',
        measure: 'المقترحات المستلمة والمدروسة والمعتمدة',
        objective: '500 مقترح خلال 30 يوماً',
        result: '37 مدروسة',
        frequency: 'فصلية',
        commitment: 'المشاركة المواطنة',
        updatedAt: '2025',
        source: 'منصة ميثاق الملزم',
      },
    ],
    taxRates: [
      {
        impot: 'الضريبة على الشركات (IS)',
        actuel2025: 'أسعار تصاعدية متقاربة (17,5 % إلى 20 % للمقاولات الصغرى؛ 32 % للشركات الكبرى؛ 39,25 % للأبناك)',
        projection2027: 'الهدف الموحد للقانون الإطار 69-19: 20 % (< 100 مليون درهم)، 35 % (≥ 100 مليون)، 40 % (المؤسسات المالية)',
        impact: 'رؤية واضحة لعدة سنوات للاستثمار وتخفيف الضغط الجبائي على المقاولات الصغرى والمتوسطة.',
      },
      {
        impot: 'الضريبة على الدخل (IR)',
        actuel2025: 'رفع سقف الإعفاء إلى 40 000 درهم/سنة (قانون المالية 2025) وخفض السعر الهامشي إلى 37 %',
        projection2027: 'توسيع الاقتطاع من المنبع الآلي والرقمنة الشاملة وإعفاءات للتكوين والانتقال الأخضر',
        impact: 'تحسين القدرة الشرائية للطبقة المتوسطة وتبسيط المساطر للأجراء والمهن المستقلة.',
      },
      {
        impot: 'الضريبة على القيمة المضافة (TVA)',
        actuel2025: 'التقارب نحو سعرين رئيسيين: 20 % (السعر العادي) و10 % (السعر المخفض) مع إعفاءات للمواد الأساسية',
        projection2027: 'تحقيق الحياد الكامل للضريبة (إرجاع رصيد TVA خلال 30 يوماً والفوترة الإلكترونية)',
        impact: 'إنهاء إشكالية السيولة لدى المقاولات المهيكلة.',
      },
    ],
    regimes: [
      {
        name: 'نظام المقاول الذاتي',
        who: 'الأنشطة الفردية (رقم معاملات ≤ 500 000 د.م للخدمات / ≤ 200 000 د.م للتجارة والصناعة التقليدية)',
        rate: '1 % من رقم المعاملات (الخدمات) · 0,5 % (التجارة/الصناعة)',
        example: 'مثال: 120 000 د.م في الاستشارات = 1 200 د.م ضريبة سنوياً (300 د.م فصلياً) + تغطية AMO.',
      },
      {
        name: 'المساهمة المهنية الموحدة (CPU)',
        who: 'التجار والحرفيون ومقدمو خدمات القرب',
        rate: '10 % على أساس جزافي + واجب تكميلي للتغطية الصحية AMO',
        example: 'مثال: ورشة نجارة بفاس (180 000 د.م): ضريبة موحدة فصلية + تأمين صحي وولوج للتمويل.',
      },
      {
        name: 'المهن الحرة والمقاولات الصغرى (RNS)',
        who: 'الأطباء، المهندسون المعماريون، المحامون، مكاتب الدراسات',
        rate: 'النتيجة الصافية المبسطة وفق سلم IR 2025 (إعفاء إلى غاية 40 000 د.م)',
        example: 'مثال: دخل صافٍ سنوي 95 000 د.م ← إعفاء 40 000 د.م الأولى مع أشطر مخفضة.',
      },
    ],
    roadmap: [
      {
        period: '2023 – 2024',
        statusLabel: 'منجز',
        title: 'التقارب التدريجي لـ IS وإصلاح TVA',
        detail: 'بدء التخفيض نحو 20 % للمقاولات الصغرى وتوحيد أسعار الضريبة على القيمة المضافة.',
      },
      {
        period: '2025',
        statusLabel: 'منجز',
        title: 'تخفيف IR وتعميم التصريح الإلكتروني',
        detail: 'رفع الإعفاء إلى 40 000 درهم وخفض السعر الأقصى إلى 37 % وتعميم بوابات SIMPL.',
      },
      {
        period: '2026',
        statusLabel: 'قيد التنفيذ',
        title: 'الفوترة الإلكترونية والميزانية التشاركية الترابية',
        detail: 'تسريع إرجاع TVA (أقل من 30 يوماً)، وإطلاق المرصد الجهوي وتصويت المواطنين على الصفقات.',
      },
      {
        period: 'أفق 2027',
        statusLabel: 'قادم',
        title: 'الهدف النهائي للقانون الإطار 69-19',
        detail: 'استقرار نهائي لأسعار IS و TVA والتكامل بين CNSS والضرائب للحماية الاجتماعية الشاملة.',
      },
    ],
    contratRows: [
      [
        'التصريح',
        'التصريح بالمداخيل بدقة وفي الآجال القانونية',
        'الشفافية',
        'نشر وجهة المداخيل العمومية كل فصل',
        'تاريخ آخر نشر ونسبة الميزانية المفصلة',
      ],
      [
        'الأداء',
        'أداء الضرائب المستحقة في وقتها',
        'حسن التدبير',
        'تدبير المال العام بصرامة وتقديم الحساب',
        'نسبة تنفيذ الميزانية ونتائج الافتحاصات',
      ],
      [
        'الامتثال',
        'احترام الالتزامات الضريبية والإبلاغ عن أي خطأ',
        'تحسين الخدمات',
        'تطوير المرافق العمومية الممولة بالضريبة',
        'آجال الاسترداد ومعدل رضا المرتفقين',
      ],
      [
        '',
        '',
        'التبسيط الإداري',
        'تقليص مدة الإجراءات والوثائق المطلوبة',
        'متوسط وقت التصريح ونسبة المساطر الرقمية',
      ],
    ],
    portals: {
      'SIMPL-IS': {
        code: 'SIMPL-IS',
        title: 'الضريبة على الشركات',
        deadline: 'التصريح السنوي: 31 مارس · الدفعات الفصلية: مارس، يونيو، شتنبر، دجنبر',
        description: 'إيداع الحصائل الجبائية والدفعات المؤقتة والأداء الإلكتروني.',
      },
      'SIMPL-TVA': {
        code: 'SIMPL-TVA',
        title: 'الضريبة على القيمة المضافة',
        deadline: 'شهري (قبل 20) أو فصلي (قبل 20 أبريل، يوليوز، أكتوبر، يناير)',
        description: 'التصريح برقم المعاملات والخصومات وطلبات الإرجاع.',
      },
      'SIMPL-IR': {
        code: 'SIMPL-IR',
        title: 'الضريبة على الدخل',
        deadline: 'المداخيل المهنية والعقارية: 30 أبريل · المقاول الذاتي: فصلي',
        description: 'التصريح السنوي بالدخل الإجمالي والشهادات وطلبات الجدولة.',
      },
      'Marchés Publics': {
        code: 'الصفقات العمومية',
        title: 'بوابة طلبات العروض',
        deadline: 'إيداع إلكتروني مستمر للعروض',
        description: 'الولوج لملفات الصفقات العمومية (حصة 30 % للمقاولات الصغرى والمتوسطة المغربية).',
      },
    },
    tenders: {
      'tender-fes-highschool': {
        title: 'بناء ثانوية عمومية إيكولوجية حديثة بفاس',
        region: 'فاس-مكناس · فاس',
        sectorTitle: 'التعليم',
        deadlineDate: '15 دجنبر 2026',
        summary:
          'ثانوية عمومية تضم 24 قاعة إيكولوجية ومختبرات علمية ومكتبة رقمية ومظلات شمسية وملاعب رياضية لفائدة 1100 تلميذ بفاس.',
      },
      'tender-fes-clinic': {
        title: 'تحديث المركز الصحي ودار الولادة القروية بالطاقة الشمسية (تازة – تاونات)',
        region: 'فاس-مكناس · تازة / تاونات',
        sectorTitle: 'الصحة',
        deadlineDate: '22 دجنبر 2026',
        summary:
          'إعادة تأهيل شاملة لوحدة الولادة والمستعجلات القروية باستقلالية شمسية 100 % وسلسلة تبريد اللقاحات والتطبيب عن بعد.',
      },
      'tender-fes-water': {
        title: 'شبكة ذكية للماء الصالح للشرب ورصد التسربات (مكناس – إفران)',
        region: 'فاس-مكناس · مكناس / إفران',
        sectorTitle: 'الطرق والخدمات العمومية',
        deadlineDate: '08 يناير 2027',
        summary:
          'تجديد 18 كلم من قنوات الماء الصالح للشرب مع مستشعرات صوتية ذكية بحوض مكناس-صفرو-إفران لتقليص ضياع المياه بنسبة 34 %.',
      },
    },
    bids: {
      'bid-atlas-megabuild': {
        enterpriseType: 'شركة كبرى',
        city: 'الدار البيضاء',
        certifications: 'ISO 9001 · الصنف 1 للبناء',
        summary: 'نموذج بناء موحد يعتمد على أساطيل وطنية وشراكات مناولة.',
      },
      'bid-fes-greenbuild': {
        enterpriseType: 'مقاولة محلية صغرى',
        city: 'فاس',
        certifications: 'HQE المغرب · مقاولة ملتزمة',
        summary: 'مقاولة بناء إيكولوجي بفاس تستعمل الحجر الحراري المحلي وتجميع مياه الأمطار و90 % من اليد العاملة المحلية.',
      },
      'bid-alomrane-youth': {
        enterpriseType: 'مقاولة محلية صغرى',
        city: 'مكناس',
        certifications: 'ISO 14001 · تعاونية مهندسين شباب',
        summary: 'مقاولة أسسها خريجو ENSAM مكناس تقترح أقساماً ذكية وتتبعاً شفافاً بالكاميرا وتكوين متدربين محليين.',
      },
      'bid-maghreb-infragroup': {
        enterpriseType: 'شركة كبرى',
        city: 'الرباط',
        certifications: 'ISO 9001 · البناء الطبي الوطني',
        summary: 'مجموعة كبرى توفر تجهيزات استشفائية قياسية مستوردة عبر منصتها المركزية.',
      },
      'bid-fes-sunmed': {
        enterpriseType: 'مقاولة محلية صغرى',
        city: 'فاس',
        certifications: 'معتمد MASEN · مقاولة محلية',
        summary: 'مقاولة جهوية متخصصة في الطاقة الشمسية الطبية مع تخزين بطاريات 72 ساعة وصيانة مجانية لـ 5 سنوات.',
      },
      'bid-taza-ecohealth': {
        enterpriseType: 'مقاولة محلية صغرى',
        city: 'تازة',
        certifications: 'بناء أخضر · مسوى CNSS',
        summary: 'فريق مهندسين من تازة يعتمد الحجر المحلي وتنفيذاً مرحلياً في 9 أشهر دون توقف العلاج.',
      },
      'bid-omnium-hydromaroc': {
        enterpriseType: 'شركة كبرى',
        city: 'الدار البيضاء',
        certifications: 'ISO 9001 · الهيدروليك الصنف 1',
        summary: 'فاعل وطني في شبكات المياه يقترح نظام SCADA وضمانات مالية كبرى.',
      },
      'bid-meknes-aquatech': {
        enterpriseType: 'مقاولة محلية صغرى',
        city: 'مكناس',
        certifications: 'بيانات مفتوحة · مقاولة مبتكرة',
        summary: 'مقاولة بمكناس توفر بيانات قياس مفتوحة للجماعات وتخفض كلفة الصيانة بنسبة 40 %.',
      },
      'bid-atlas-civil': {
        enterpriseType: 'مقاولة محلية صغرى',
        city: 'صفرو',
        certifications: 'ISO 14001 · مقاولة جهوية',
        summary: 'تعاونية هندسة مدنية بصفرو متخصصة في الحفر الدقيق لتفادي إغلاق الطرق أمام التجار والسكان.',
      },
    },
    seedProposals: {
      'prop-1': {
        theme: 'التبسيط',
        region: 'وطني',
        statusLabel: 'معتمدة',
        text: 'الملء التلقائي لشهادات الاقتطاع من المنبع عبر البوابة الإلكترونية.',
      },
      'prop-2': {
        theme: 'الشفافية',
        region: 'فاس-مكناس',
        statusLabel: 'مدروسة',
        text: 'نشر تفاصيل مشاريع المدارس والمستشفيات الممولة بالجهة كل ثلاثة أشهر.',
      },
      'prop-3': {
        theme: 'المرافق العمومية',
        region: 'فاس-مكناس (فاس)',
        statusLabel: 'مستلمة',
        text: 'توفير وصل إيداع مؤرخ مع تتبع فوري لمآل الشكايات.',
      },
    },
    proposalStatuses: { Retenue: 'معتمدة', Examinée: 'مدروسة', Reçue: 'مستلمة' },
    toastPaid: 'تم أداء الضريبة! يمكنك الآن ترتيب مشاريع جهة فاس-مكناس والتصويت على الصفقات العمومية.',
    toastPriority: (rank, title) => `تم تسجيل الأولوية #${rank} للمشروع: ${title}`,
  },
};
