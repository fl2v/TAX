import { Locale } from './translations';

export interface PacteCopy {
  brandPrefix: string;
  brandAccent: string;
  nav: {
    accueil: string;
    comprendre: string;
    voir: string;
    participer: string;
    agir: string;
  };
  verifiedCitizen: (count: number) => string;
  mySpace: string;
  receiptsShort: (count: number) => string;
  profileShort: string;
  logout: string;
  footerQuote: string;
  footerSource: string;

  // Doors
  continueWith: string;
  doors: {
    comprendre: [string, string, string];
    voir: [string, string, string];
    participer: [string, string, string];
    agir: [string, string, string];
  };

  // Accueil
  accueil: {
    kicker: string;
    heroTitle: string;
    heroLead: string;
    welcomeUser: string;
    estimatedTax: string;
    statusPaid: string;
    statusPending: string;
    ctaPaid: string;
    ctaPending: string;
    threeFiguresTitle: string;
    threeFiguresSub: string;
    fig1Title: string;
    fig1Q: string;
    fig1Big: string;
    fig1Desc: string;
    fig1Src: string;
    fig2Title: string;
    fig2Q: string;
    fig2Big: string;
    fig2Desc: string;
    fig2Src: string;
    fig3Title: string;
    fig3Q: string;
    fig3Big: string;
    fig3Desc: string;
    fig3Src: string;
    seeDetail: string;
    conceptTitle: string;
    obj1Title: string;
    obj1Desc: string;
    obj2Title: string;
    obj2Desc: string;
    obj3Title: string;
    obj3Desc: string;
    audienceNote: string;
    commitmentsTitle: string;
    commitmentsSub: string;
    expectedTitle: string;
    colExpected: string;
    colIndicator: string;
    colTarget: string;
    expectedRows: [string, string, string][];
    trackingNote: string;
  };

  // Comprendre
  comprendre: {
    title: string;
    subtitle: string;
    videoKicker: string;
    videoTitle: string;
    videoDesc: string;
    ratesTitle: string;
    ratesSub: string;
    colTax: string;
    colRate2025: string;
    colProj2027: string;
    colImpact: string;
    regimesTitle: string;
    regimesMeta: string;
    regimesLink: string;
    roadmapTitle: string;
    faqTitle: string;
    faqItems: [string, string][];
    contractTitle: string;
    contractSub: string;
    colCitizen: string;
    colState: string;
    colPublished: string;
    rightsTitle: string;
    rightsSub: string;
    rightsOpen: string;
    rightsClose: string;
    yourRights: string;
    yourDuties: string;
    rightsList: string[];
    dutiesList: string[];
    correctionNote: string;
  };

  // Voir
  voir: {
    title: string;
    subtitle: string;
    verifiedBtn: string;
    taxCardTitle: string;
    taxCatLabel: string;
    taxAmountLabel: string;
    currencyLabel: string;
    regionLabel: string;
    cityLabel: string;
    paidBannerTitle: string;
    paidBannerDesc: (city: string) => string;
    unpaidBannerPrefix: string;
    unpaidBannerDesc: string;
    payNewBtn: (amt: string) => string;
    payNowBtn: (amt: string) => string;
    obsTitle: string;
    obsFocus: (city: string) => string;
    obsSub: string;
    obsRevTitle: string;
    obsExpTitle: string;
    obsInvest: string;
    obsFunc: string;
    obsSchools: string;
    obsBeds: string;
    obsRoads: string;
    obsSource: string;
    tendersTitle: string;
    tendersSub: string;
    tendersCountBadge: (n: number) => string;
    lockTitle: string;
    lockDesc: string;
    payBtnShort: string;
    declareBtnShort: string;
    prioritySummaryPrefix: string;
    votesCountLabel: (voted: number, total: number) => string;
    priorityBadge: (rank: number, isFirst: boolean) => string;
    moveFirstUnlocked: string;
    moveFirstLocked: string;
    deadlineLabel: (d: string) => string;
    openTenderTag: string;
    budgetLabel: string;
    citizenVotesLabel: string;
    leaderLabel: string;
    applySmeBtn: string;
    applyGuideTitle: (code: string) => string;
    applyGuideBody: string;
    rankHead: string;
    rankOther: string;
    offerLabel: string;
    scoreBreakdown: (tech: number, bonus: string) => string;
    votesShare: (votes: number, pct: string) => string;
    hideDetails: string;
    showDetails: string;
    payToVoteBtn: string;
    voteRecordedBtn: string;
    switchVoteBtn: string;
    castVoteBtn: string;
    delayLabel: string;
    monthsUnit: string;
    ecoLabel: string;
    jobsLabel: string;
    certLabel: string;
    nationalImpactTitle: string;
    nationalImpactQ: string;
    nationalImpactSchools: string;
    nationalImpactBeds: string;
    nationalImpactRoads: string;
    nationalImpactSrc: string;
    dashboardTitle: string;
    dashboardSub: string;
    receiptsBannerText: string;
    openReceiptsBtn: string;
  };

  // Partagez votre idée (formerly Participer)
  participer: {
    title: string;
    subtitle: string;
    receivedLabel: string;
    examinedLabel: string;
    retainedLabel: string;
    retentionTitle: string;
    retentionSub: string;
    goToVoirBtn: string;
    priorityOrderLabel: string;
    firstTag: string;
    tendersVotesLabel: (unlocked: boolean) => string;
    notVoted: string;
    surveyTitle: string;
    surveySub: string;
    surveyPrompt: string;
    surveyCommentLabel: string;
    surveyPlaceholder: string;
    surveySubmit: string;
    surveyErr: string;
    surveyOk: string;
    ideaBoxTitle: string;
    ideaBoxSub: string;
    themeLabel: string;
    themes: string[];
    cityLabel: string;
    ideaLabel: string;
    ideaPlaceholder: string;
    ideaSubmit: string;
    ideaErr: string;
    ideaOk: string;
    consultationsTitle: string;
  };

  // Agir
  agir: {
    title: string;
    subtitle: string;
    simTitle: string;
    simSub: string;
    simCaLabel: string;
    simTypeLabel: string;
    simTypeServices: string;
    simTypeCommerce: string;
    simFullTitle: string;
    simOver3Years: (amt: string) => string;
    simFullPoints: (credit: string) => string[];
    simPartialTitle: string;
    simPartialHeadline: string;
    simPartialPoints: (credit: string) => string[];
    journeyTitle: string;
    journeySteps: [string, string][];
    portalsTitle: string;
    accessPortal: string;
    deadlinesLabel: string;
    readyTitle: string;
    readyDesc: string;
    payNowBtn: string;
    seeTendersBtn: string;
    checklistTitle: string;
    checklistSub: string;
    detailsBtn: string;
    closeBtn: string;
    steps: [string, string, string][];
    checklistFoot: string;
  };

  // Indicators
  indStatus: { ok: string; md: string; bd: string };
  indObjective: string;
  indFrequency: string;
  indCommitment: string;
  indUpdated: string;
  indSource: string;
  indTrend: string;
}

export const PACTE_COPY: Record<Locale, PacteCopy> = {
  fr: {
    brandPrefix: 'Le Pacte',
    brandAccent: 'Contribuable',
    nav: {
      accueil: 'Accueil',
      comprendre: 'Comprendre',
      voir: 'Voir',
      participer: 'Partagez votre idée',
      agir: 'Agir',
    },
    verifiedCitizen: (c) => `Citoyen Vérifié (${c})`,
    mySpace: 'Mon espace',
    receiptsShort: (c) => `Reçus (${c})`,
    profileShort: 'Profil',
    logout: 'Déconnexion',
    footerQuote: '« Je déclare, l’État rend des comptes. »',
    footerSource:
      'Un chiffre, une source, une date · Données officielles Maroc 2025 · Focus Fès-Meknès.',
    continueWith: 'Continuer avec',
    doors: {
      comprendre: ['Comprendre', 'Pourquoi déclarer ?', 'Lire l’essentiel'],
      voir: ['Voir', 'Où va mon argent ?', 'Explorer, payer & voter'],
      participer: ['Partagez votre idée', 'Proposer une amélioration', 'Donner mon avis'],
      agir: ['Agir', 'Déclarer, payer, suivre', 'Faire ma démarche'],
    },
    accueil: {
      kicker: 'Données officielles Maroc 2025 · DGI · PLF 2025 · Éducation · Santé · Équipement',
      heroTitle: 'Je déclare, l’État rend des comptes.',
      heroLead:
        'Le Pacte Contribuable transforme la déclaration en échange : le citoyen remplit ses obligations, l’État tient des engagements précis et vérifiables.',
      welcomeUser: 'Bienvenue',
      estimatedTax: 'Impôt estimé :',
      statusPaid: 'Impôt réglé · Vote vérifié actif (Fès-Meknès)',
      statusPending: 'Réglez votre impôt pour prioriser et voter sur les appels d’offres de Fès-Meknès',
      ctaPaid: 'Prioriser & voter (Fès-Meknès) →',
      ctaPending: 'Payer, prioriser & voter →',
      threeFiguresTitle: 'Les trois chiffres clés',
      threeFiguresSub:
        'Chiffres basés sur les données officielles marocaines 2025 : DGI, PLF 2025, ministères de l’Éducation, de la Santé et de l’Équipement.',
      fig1Title: 'Contribution',
      fig1Q: 'Combien l’État collecte ?',
      fig1Big: '295 Md DH',
      fig1Desc: 'collectés en 2025, soit 21 DH par habitant et par jour',
      fig1Src: 'DGI / PLF 2025, 2025',
      fig2Title: 'Investissement',
      fig2Q: 'Où va l’argent public ?',
      fig2Big: 'Fès-Meknès',
      fig2Desc:
        'Priorisez les appels d’offres à lancer en premier et votez pour les entreprises soumissionnaires.',
      fig2Src: 'Observatoire Fès-Meknès & PLF 2025',
      fig3Title: 'Impact',
      fig3Q: 'Quels résultats pour les citoyens ?',
      fig3Big: '12 400 · 27 000 · 48 000',
      fig3Desc:
        '12 400 établissements scolaires · 27 000 lits hospitaliers · 48 000 km de routes en service en 2025, avec le détail par région',
      fig3Src: 'Ministères de l’Éducation, de la Santé et de l’Équipement, 2025',
      seeDetail: 'Voir le détail →',
      conceptTitle: 'Le concept en trois objectifs',
      obj1Title: '1. Créer un lien de confiance',
      obj1Desc:
        'Relation réciproque, engagements vérifiables grâce à des indicateurs publiés, ton respectueux sans jargon administratif ni culpabilisation.',
      obj2Title: '2. Expliquer l’utilité',
      obj2Desc:
        'La déclaration finance les services publics et garantit l’équité entre citoyens. Durée (10 min), gratuité et aide disponible : on rassure.',
      obj3Title: '3. Montrer l’impact',
      obj3Desc:
        'Des écoles (12 400), des lits d’hôpitaux (27 000), des routes (48 000 km) : l’usage concret des impôts par secteur et par région.',
      audienceNote:
        'Pour tous les contribuables, en particulier les nouveaux déclarants, les jeunes actifs et les personnes méfiantes envers l’administration. Principes directeurs : clarté, preuve, réciprocité, action.',
      commitmentsTitle: 'Engagements réciproques et indicateurs publiés',
      commitmentsSub:
        'Un chiffre, une source, une date. Les résultats sont publiés tels quels, y compris lorsque la cible n’est pas atteinte.',
      expectedTitle: 'Les résultats attendus',
      colExpected: 'Résultat attendu',
      colIndicator: 'Indicateur de réussite',
      colTarget: 'Cible',
      expectedRows: [
        [
          'Sensibiliser à l’importance de la déclaration',
          'Visites du site, portée de la campagne, % de citoyens qui savent à quoi sert l’impôt (enquête avant/après)',
          '+15 %',
        ],
        ['Renforcer la transparence', '% du budget publié, régularité des publications', '100 % en 2025'],
        [
          'Encourager le civisme fiscal',
          'Taux de déclaration dans les délais, % de déclarations en ligne, baisse des retards',
          '+5 points',
        ],
        [
          'Construire une confiance durable',
          'Taux de satisfaction, perception de confiance (enquête annuelle), nombre de propositions citoyennes retenues',
          '70 % sur 3 ans',
        ],
      ],
      trackingNote:
        'Suivi : mesure de départ avant lancement, bilan à 6 mois puis chaque année. Les résultats sont publiés tels quels, y compris lorsque la cible n’est pas atteinte.',
    },
    comprendre: {
      title: 'Comprendre — L’impôt en clair',
      subtitle:
        'Combien dois-je payer et où va la politique fiscale du pays ? Taux actualisés (IS, TVA, IR), projection 2027, régimes simplifiés et contrat de confiance État-Citoyen.',
      videoKicker: 'Vidéo explicative · L’impôt vous protège',
      videoTitle: '« Pourquoi déclarer ? »',
      videoDesc:
        'Découvrez en vidéo comment votre contribution finance nos services publics et protège votre entreprise.',
      ratesTitle: 'Taux et barèmes actualisés (IS, TVA, IR) + Projection 2027',
      ratesSub:
        'Trajectoire issue de la Loi-Cadre n° 69-19 sur la réforme fiscale et des Lois de Finances 2025–2027 (DGI / Ministère de l’Économie et des Finances).',
      colTax: 'Impôt',
      colRate2025: 'Barème actuel (2025)',
      colProj2027: 'Projection 2027',
      colImpact: 'Impact contribuable',
      regimesTitle: 'Régimes simplifiés (entrepreneurs, TPE, professions libérales)',
      regimesMeta: 'Dernière mise à jour : Loi de Finances 2025 · Source : Direction Générale des Impôts',
      regimesLink: 'Consulter le portail officiel DGI (tax.gov.ma) →',
      roadmapTitle: 'Feuille de route de la réforme fiscale',
      faqTitle: 'Questions fréquentes',
      faqItems: [
        [
          'Pourquoi déclarer ?',
          'La déclaration permet de financer les services publics (écoles, hôpitaux, routes) et de garantir l’équité entre citoyens — et vous donne accès au classement des projets et au vote sur les marchés publics.',
        ],
        [
          'Combien de temps, quel coût ?',
          'Environ 10 minutes en ligne, gratuit, avec une aide et un accompagnement disponibles.',
        ],
        [
          'Et si je me trompe ?',
          'Signalez l’erreur en ligne : c’est l’un de vos engagements, et l’administration vous accompagne pour régulariser votre situation.',
        ],
        [
          'Et si je ne peux pas payer à temps ?',
          'Un citoyen en difficulté peut demander un délai de paiement ou un accompagnement, ce qui renforce la confiance plutôt que la sanction seule.',
        ],
      ],
      contractTitle: 'Le contrat de confiance État-Citoyen',
      contractSub:
        'Chaque devoir du citoyen est mis en face d’un engagement de l’État, avec son indicateur publié.',
      colCitizen: 'Ce que le citoyen fait',
      colState: 'Ce que l’État promet',
      colPublished: 'Indicateur publié',
      rightsTitle: 'Fiche « droits et devoirs du contribuable »',
      rightsSub: 'Règles de réciprocité, preuve, honnêteté et droit à l’accompagnement.',
      rightsOpen: 'Consulter la fiche',
      rightsClose: 'Fermer la fiche',
      yourRights: 'Vos droits',
      yourDuties: 'Vos devoirs',
      rightsList: [
        'Information claire et gratuite sur la destination de l’impôt.',
        'Droit à l’erreur signalée de bonne foi et accompagnement.',
        'Réponse aux réclamations sous 30 jours (objectif officiel).',
        'Demande de délai de paiement en cas de difficulté avérée.',
      ],
      dutiesList: [
        'Déclarer ses revenus de façon exacte et dans les délais légaux.',
        'Régler ses impôts à l’échéance prévue.',
        'Signaler toute erreur constatée dans ses déclarations.',
        'Conserver les justificatifs pendant la durée légale.',
      ],
      correctionNote:
        'Un engagement non tenu est affiché tel quel dans le tableau de bord, accompagné du plan de correction.',
    },
    voir: {
      title: 'Voir — L’impôt en action (Fès-Meknès)',
      subtitle:
        'Réglez votre impôt pour débloquer votre droit de vote vérifié, classez les projets d’appels d’offres à lancer en premier à Fès-Meknès et votez pour les soumissionnaires.',
      verifiedBtn: 'Citoyen Vérifié · Mes Reçus PDF',
      taxCardTitle: 'Mon impôt & paiement — Fès-Meknès',
      taxCatLabel: 'Catégorie d’impôt',
      taxAmountLabel: 'Impôts à payer / payés (an)',
      currencyLabel: 'Monnaie',
      regionLabel: 'Région',
      cityLabel: 'Ville / Province',
      paidBannerTitle: 'Impôt réglé · Vote vérifié activé',
      paidBannerDesc: (city) =>
        `Vous pouvez prioriser les projets de Fès-Meknès et voter pour les soumissionnaires (${city}).`,
      unpaidBannerPrefix: 'Étape requise pour voter :',
      unpaidBannerDesc:
        'Réglez votre impôt pour débloquer la priorisation des projets et le vote aux appels d’offres.',
      payNewBtn: (amt) => `Payer une nouvelle déclaration (${amt})`,
      payNowBtn: (amt) => `Payer mon impôt (${amt})`,
      obsTitle: 'Observatoire territorial — Fès-Meknès',
      obsFocus: (city) => `Focus territorial · ${city}`,
      obsSub:
        'Recettes fiscales collectées (IS, TVA, IR) vs dépenses publiques affectées à la région Fès-Meknès en 2025.',
      obsRevTitle: 'Recettes collectées en Fès-Meknès',
      obsExpTitle: 'Dépenses publiques en Fès-Meknès',
      obsInvest: 'Investissement',
      obsFunc: 'Fonctionnement',
      obsSchools: 'établissements scolaires',
      obsBeds: 'lits hospitaliers',
      obsRoads: 'de routes bitumées',
      obsSource:
        'Source : PLF 2025 · DGI · Ministères de l’Éducation, de la Santé et de l’Équipement (Région Fès-Meknès).',
      tendersTitle: 'Appels d’Offres publics — Fès-Meknès',
      tendersSub:
        'Classez les projets selon celui que vous voulez financer en premier (#1), puis votez pour l’entreprise soumissionnaire (85 pts Tech + 15 pts Vote Citoyen).',
      tendersCountBadge: (n) => `Région Fès-Meknès (${n} marchés ouverts)`,
      lockTitle:
        'Pour pouvoir : prioriser les projets de Fès-Meknès en premier et voter pour les soumissionnaires',
      lockDesc:
        'Réglez votre impôt ci-dessus pour classer quel appel d’offres doit démarrer en premier (#1) et voter pour les entreprises candidates.',
      payBtnShort: 'Payer votre impôt',
      declareBtnShort: 'Déclarer votre activité',
      prioritySummaryPrefix: 'Ordre de priorité Fès-Meknès :',
      votesCountLabel: (v, t) => `${v} / ${t} marchés votés`,
      priorityBadge: (rank, isFirst) =>
        `Priorité #${rank}${isFirst ? ' — À lancer en premier' : ''}`,
      moveFirstUnlocked: 'Passer en #1 (En premier)',
      moveFirstLocked: 'Payer pour passer en #1',
      deadlineLabel: (d) => `Clôture : ${d}`,
      openTenderTag: 'Appel d’offre ouvert',
      budgetLabel: 'Budget :',
      citizenVotesLabel: 'Votes citoyens :',
      leaderLabel: 'En tête :',
      applySmeBtn: 'Je candidate (PME)',
      applyGuideTitle: (c) => `Soumissionner à cet appel d’offres (${c}) :`,
      applyGuideBody:
        'Les entreprises de Fès-Meknès en règle fiscalement (attestation DGI à jour) et affiliées CNSS peuvent déposer leur offre électronique sur marchespublics.gov.ma (30 % des marchés réservés aux PME marocaines).',
      rankHead: 'En tête',
      rankOther: 'Classé',
      offerLabel: 'Offre :',
      scoreBreakdown: (tech, bonus) => `Tech ${tech}/85 + Citoyen +${bonus}/15`,
      votesShare: (votes, pct) => `${votes} votes (${pct} %)`,
      hideDetails: 'Masquer',
      showDetails: 'Détails offre',
      payToVoteBtn: 'Payer l’impôt pour voter',
      voteRecordedBtn: 'Vote vérifié enregistré',
      switchVoteBtn: 'Changer mon vote',
      castVoteBtn: 'Voter (Vote vérifié)',
      delayLabel: 'Délai :',
      monthsUnit: 'mois',
      ecoLabel: 'Note éco :',
      jobsLabel: 'Emplois locaux :',
      certLabel: 'Certifications :',
      nationalImpactTitle: 'Impact national 2025',
      nationalImpactQ: 'Quels résultats pour les citoyens ?',
      nationalImpactSchools: 'établissements scolaires',
      nationalImpactBeds: 'lits hospitaliers',
      nationalImpactRoads: 'de routes en service en 2025',
      nationalImpactSrc: 'Source : Ministères de l’Éducation, de la Santé et de l’Équipement, 2025',
      dashboardTitle: 'Tableau de bord — Les indicateurs de suivi',
      dashboardSub:
        'Un chiffre, une source, une date. Un résultat sous l’objectif est affiché tel quel avec sa tendance sur 12 mois.',
      receiptsBannerText:
        'Consultez vos reçus officiels et votre classement civique dans Mon espace.',
      openReceiptsBtn: 'Ouvrir mes reçus PDF →',
    },
    participer: {
      title: 'Partagez votre idée — Espace participatif (Fès-Meknès)',
      subtitle:
        'Donner mon avis et proposer des améliorations pour Fès-Meknès. Objectif officiel : 500 propositions examinées sous 30 jours, avec publication des suites données.',
      receivedLabel: 'reçues',
      examinedLabel: 'examinées',
      retainedLabel: 'retenues',
      retentionTitle: '« Vous avez voté, voici ce qui a été retenu »',
      retentionSub:
        'Suivi de votre ordre de priorité des projets et de vos votes sur les appels d’offres de Fès-Meknès.',
      goToVoirBtn: 'Prioriser / voter sur Voir →',
      priorityOrderLabel: 'Votre ordre de priorité (Appels d’offres Fès-Meknès)',
      firstTag: 'En 1er',
      tendersVotesLabel: (unlocked) =>
        `Vos votes sur les appels d’offres (${unlocked ? 'Vérifié' : 'En attente de paiement'})`,
      notVoted: 'Non voté',
      surveyTitle: 'Questionnaire de satisfaction',
      surveySub: 'Objectif 2025 : 75 % d’usagers satisfaits.',
      surveyPrompt: 'Votre dernière démarche était…',
      surveyCommentLabel: 'Un commentaire ?',
      surveyPlaceholder: 'Partagez votre expérience de déclaration ou de suivi…',
      surveySubmit: 'Envoyer mon avis',
      surveyErr: 'Choisissez une note entre 1 et 5.',
      surveyOk: 'Merci pour votre retour.',
      ideaBoxTitle: 'Boîte à idées',
      ideaBoxSub: 'Proposez une amélioration concrète sur les démarches ou votre territoire.',
      themeLabel: 'Thème',
      themes: ['Simplification', 'Services publics', 'Transparence', 'Autre'],
      cityLabel: 'Ville (Fès-Meknès)',
      ideaLabel: 'Votre idée',
      ideaPlaceholder: 'Décrivez votre proposition en quelques phrases…',
      ideaSubmit: 'Proposer',
      ideaErr: 'Veuillez décrire votre proposition (au moins 5 caractères).',
      ideaOk: 'Merci, votre proposition est enregistrée.',
      consultationsTitle: 'Consultations ouvertes et suites données',
    },
    agir: {
      title: 'Agir — L’impôt vous protège',
      subtitle:
        'Qu’est-ce que j’y gagne, par où commencer et comment agir ? Simulez les avantages de la déclaration intégrale sur 3 ans, accédez aux portails SIMPL et suivez vos démarches.',
      simTitle: 'Simulateur d’attractivité sur 3 ans',
      simSub:
        'Comparatif concret entre déclaration intégrale (formelle) et déclaration partielle (informelle ou sous-déclarée).',
      simCaLabel: 'Chiffre d’affaires annuel estimé (DH)',
      simTypeLabel: 'Nature d’activité (Auto-Entrepreneur / TPE)',
      simTypeServices: 'Prestations de services / Libéral (1 %)',
      simTypeCommerce: 'Commerce / Artisanat / Industrie (0,5 %)',
      simFullTitle: 'Déclaration intégrale (Recommandé)',
      simOver3Years: (amt) => `${amt} sur 3 ans`,
      simFullPoints: (credit) => [
        `Accès au crédit bancaire : capacité éligible jusqu’à ${credit} (bilans certifiés)`,
        'Marchés publics : éligible aux appels d’offres & quota 30 % PME',
        'Protection sociale : couverture maladie AMO & retraite CNSS active',
        'Droit civique : vote vérifié sur les projets & marchés de Fès-Meknès',
      ],
      simPartialTitle: 'Déclaration partielle / informelle',
      simPartialHeadline: 'Risque de redressement + majorations',
      simPartialPoints: (credit) => [
        `Accès au crédit limité : plafond réduit à ${credit} (taux élevés)`,
        'Exclu des marchés publics : pas d’attestation de régularité fiscale',
        'Protection sociale absente : reste à charge santé & retraite non couverte',
        'Pas de droit de vote citoyen sur les budgets et appels d’offres',
      ],
      journeyTitle: 'Accompagnement vers le formel : parcours en 4 étapes',
      journeySteps: [
        ['1. Choisir son statut', 'Auto-entrepreneur (10 min en ligne), CPU ou SARL/TPE selon votre CA.'],
        ['2. Obtenir son ICE & IF', 'Identifiant Commun de l’Entreprise gratuit et immatriculation fiscale.'],
        ['3. Activer AMO & SIMPL', 'Couverture santé immédiate et accès au portail de télédéclaration.'],
        ['4. Accéder aux marchés', 'Attestation fiscale en 1 clic pour soumissionner aux appels d’offres.'],
      ],
      portalsTitle: 'Passage à l’action — Portails officiels & échéances',
      accessPortal: 'Accéder',
      deadlinesLabel: 'Échéances :',
      readyTitle: 'Prêt à régler votre impôt et débloquer les votes ?',
      readyDesc: 'Paiement immédiat par CMI, Fatourati ou Virement TGR avec reçu PDF officiel.',
      payNowBtn: 'Payer maintenant',
      seeTendersBtn: 'Voir les appels d’offres (Fès-Meknès)',
      checklistTitle: 'Ma liste de démarches',
      checklistSub: 'Vos coches sont conservées sur cet appareil.',
      detailsBtn: 'Détails',
      closeBtn: 'Fermer',
      steps: [
        [
          'Réunir mes justificatifs',
          'Avant de commencer : attestations de revenus, CIN et relevés',
          'Préparez votre identifiant fiscal, votre attestation de salaire ou bilan et vos justificatifs de déduction.',
        ],
        [
          'Déclarer en ligne',
          'Gratuit, environ 10 minutes sur le portail fiscal',
          'Connectez-vous à votre espace contribuable (Simpl-IR / Simpl-IS / Simpl-TVA) pour soumettre votre déclaration.',
        ],
        [
          'Payer à l’échéance légale',
          'En ligne, par prélèvement ou au guichet bancaire',
          'Réglez votre impôt avant la date limite annuelle (ex. 30 avril pour l’IR annuel) pour éviter toute majoration.',
        ],
        [
          'Suivre mon dossier',
          'Avancement du traitement et suivi des remboursements',
          'Consultez l’état d’avancement de votre dossier : l’objectif officiel de traitement est de 30 jours maximum.',
        ],
        [
          'Faire une réclamation',
          'Engagement de réponse sous 30 jours',
          'Déposez une réclamation motivée en joignant vos pièces ; un suivi est assuré dans le tableau de bord.',
        ],
        [
          'Demander un délai ou une aide',
          'Accompagnement personnalisé en cas de difficulté passagère',
          'Sollicitez un échéancier de paiement ou l’assistance d’un conseiller fiscal dès que vous anticipez une difficulté.',
        ],
      ],
      checklistFoot:
        'Les délais de traitement et la satisfaction mesurés à l’issue de vos démarches alimentent le tableau de bord public.',
    },
    indStatus: { ok: 'Objectif atteint', md: 'En progrès', bd: 'Non atteint' },
    indObjective: 'Objectif :',
    indFrequency: 'Fréquence :',
    indCommitment: 'Engagement :',
    indUpdated: 'Mis à jour :',
    indSource: 'Source :',
    indTrend: 'tendance 12 mois',
  },

  en: {
    brandPrefix: 'The Taxpayer',
    brandAccent: 'Pact',
    nav: {
      accueil: 'Home',
      comprendre: 'Understand',
      voir: 'See',
      participer: 'Share your idea',
      agir: 'Act',
    },
    verifiedCitizen: (c) => `Verified Citizen (${c})`,
    mySpace: 'My Space',
    receiptsShort: (c) => `Receipts (${c})`,
    profileShort: 'Profile',
    logout: 'Sign out',
    footerQuote: '“I file my taxes, the State stays accountable.”',
    footerSource:
      'One figure, one source, one date · Official Morocco 2025 Data · Fès-Meknès Focus.',
    continueWith: 'Continue with',
    doors: {
      comprendre: ['Understand', 'Why file taxes?', 'Read the essentials'],
      voir: ['See', 'Where does my tax go?', 'Explore, pay & vote'],
      participer: ['Share your idea', 'Suggest an improvement', 'Give feedback'],
      agir: ['Act', 'File, pay, track', 'Start my steps'],
    },
    accueil: {
      kicker: 'Official Morocco 2025 Data · DGI · Finance Bill 2025 · Education · Health · Infrastructure',
      heroTitle: 'I file my taxes, the State stays accountable.',
      heroLead:
        'The Taxpayer Pact turns tax filing into a transparent contract: citizens fulfill their civic duty, and the State delivers clear, verifiable commitments.',
      welcomeUser: 'Welcome',
      estimatedTax: 'Estimated tax:',
      statusPaid: 'Tax paid · Verified voting active (Fès-Meknès)',
      statusPending: 'Pay your tax to prioritize projects and vote on Fès-Meknès public tenders',
      ctaPaid: 'Prioritize & vote (Fès-Meknès) →',
      ctaPending: 'Pay, prioritize & vote →',
      threeFiguresTitle: 'Three Key Figures',
      threeFiguresSub:
        'Figures based on official Moroccan 2025 data: DGI, PLF 2025, and the Ministries of Education, Health, and Equipment.',
      fig1Title: 'Contribution',
      fig1Q: 'How much does the State collect?',
      fig1Big: '295 Bn DH',
      fig1Desc: 'collected in 2025, or 21 DH per resident per day',
      fig1Src: 'DGI / PLF 2025, 2025',
      fig2Title: 'Investment',
      fig2Q: 'Where does public money go?',
      fig2Big: 'Fès-Meknès',
      fig2Desc:
        'Prioritize which public tenders should launch first and vote for competing contractors.',
      fig2Src: 'Fès-Meknès Observatory & PLF 2025',
      fig3Title: 'Impact',
      fig3Q: 'What results for citizens?',
      fig3Big: '12,400 · 27,000 · 48,000',
      fig3Desc:
        '12,400 public schools · 27,000 hospital beds · 48,000 km of paved roads in service in 2025',
      fig3Src: 'Ministries of Education, Health & Equipment, 2025',
      seeDetail: 'See details →',
      conceptTitle: 'Three Core Objectives',
      obj1Title: '1. Build Trust',
      obj1Desc:
        'A two-way relationship with verifiable commitments via published indicators and clear, jargon-free language.',
      obj2Title: '2. Explain Purpose',
      obj2Desc:
        'Filing funds public services and ensures fairness across citizens. Online in 10 minutes, free, with support available.',
      obj3Title: '3. Show Real Impact',
      obj3Desc:
        'Schools (12,400), hospital beds (27,000), roads (48,000 km): concrete results by sector and region.',
      audienceNote:
        'Built for all taxpayers, especially first-time filers, young professionals, and citizens seeking transparency. Guiding principles: clarity, proof, reciprocity, action.',
      commitmentsTitle: 'Mutual Commitments & Published Indicators',
      commitmentsSub:
        'One figure, one source, one date. Results are published openly, even when targets are not yet met.',
      expectedTitle: 'Expected Outcomes',
      colExpected: 'Expected Outcome',
      colIndicator: 'Success Indicator',
      colTarget: 'Target',
      expectedRows: [
        [
          'Raise awareness of tax filing',
          'Site visits, campaign reach, % of citizens who know where taxes go',
          '+15%',
        ],
        ['Strengthen transparency', '% of budget published, publication regularity', '100% in 2025'],
        [
          'Encourage civic tax compliance',
          'On-time filing rate, % of online filings, reduction in delays',
          '+5 pts',
        ],
        [
          'Build lasting public trust',
          'User satisfaction rate, annual trust survey, citizen proposals adopted',
          '70% over 3 yrs',
        ],
      ],
      trackingNote:
        'Monitoring: baseline before launch, 6-month review, and annual reports published transparently.',
    },
    comprendre: {
      title: 'Understand — Taxes Made Clear',
      subtitle:
        'How much do I owe and where is Morocco’s tax reform heading? Updated 2025 rates (IS, VAT, IR), 2027 projections, simplified regimes, and the State-Citizen trust contract.',
      videoKicker: 'Short Video · Tax Protects You',
      videoTitle: '“Why file your taxes?”',
      videoDesc:
        'Watch how your tax contribution funds public services and strengthens your business.',
      ratesTitle: 'Updated Rates & Brackets (IS, VAT, IR) + 2027 Projection',
      ratesSub:
        'Aligned with Framework Law 69-19 on tax reform and Finance Laws 2025–2027 (DGI / Ministry of Economy & Finance).',
      colTax: 'Tax',
      colRate2025: 'Current Rate (2025)',
      colProj2027: '2027 Projection',
      colImpact: 'Taxpayer Impact',
      regimesTitle: 'Simplified Regimes (Entrepreneurs, SMEs, Freelancers)',
      regimesMeta: 'Last updated: Finance Law 2025 · Source: General Tax Directorate (DGI)',
      regimesLink: 'Visit official DGI portal (tax.gov.ma) →',
      roadmapTitle: 'Tax Reform Roadmap',
      faqTitle: 'Frequently Asked Questions',
      faqItems: [
        [
          'Why file?',
          'Filing funds schools, hospitals, and roads, ensures fairness, and unlocks your right to prioritize regional projects and vote on public tenders.',
        ],
        ['How long and what cost?', 'About 10 minutes online, completely free, with guided support.'],
        [
          'What if I make a mistake?',
          'Report errors online in good faith; the administration supports you in regularizing your filing.',
        ],
        [
          'What if I cannot pay on time?',
          'Taxpayers facing temporary hardship can request an installment plan or assistance.',
        ],
      ],
      contractTitle: 'The State–Citizen Trust Contract',
      contractSub:
        'Every citizen duty is paired with an explicit State commitment and a published indicator.',
      colCitizen: 'What the citizen does',
      colState: 'What the State commits to',
      colPublished: 'Published indicator',
      rightsTitle: 'Taxpayer Rights & Duties Sheet',
      rightsSub: 'Rules of reciprocity, proof, fairness, and right to assistance.',
      rightsOpen: 'View sheet',
      rightsClose: 'Close sheet',
      yourRights: 'Your Rights',
      yourDuties: 'Your Duties',
      rightsList: [
        'Clear, free information on how tax revenue is used.',
        'Right to correct good-faith mistakes with guidance.',
        'Response to claims within 30 days (official target).',
        'Ability to request payment installments during financial hardship.',
      ],
      dutiesList: [
        'Report income accurately and within legal deadlines.',
        'Pay taxes due by the scheduled deadline.',
        'Report any detected error in prior filings.',
        'Retain supporting records for the legal period.',
      ],
      correctionNote:
        'Any unmet commitment is displayed transparently in the dashboard alongside its action plan.',
    },
    voir: {
      title: 'See — Taxes in Action (Fès-Meknès)',
      subtitle:
        'Pay your tax to unlock verified voting, rank which Fès-Meknès tender projects should launch first, and vote for competing contractors.',
      verifiedBtn: 'Verified Citizen · My PDF Receipts',
      taxCardTitle: 'My Tax & Payment — Fès-Meknès',
      taxCatLabel: 'Tax Category',
      taxAmountLabel: 'Tax due / paid (year)',
      currencyLabel: 'Currency',
      regionLabel: 'Region',
      cityLabel: 'City / Province',
      paidBannerTitle: 'Tax Paid · Verified Voting Active',
      paidBannerDesc: (city) =>
        `You can prioritize Fès-Meknès projects and vote for competing contractors (${city}).`,
      unpaidBannerPrefix: 'Required to vote:',
      unpaidBannerDesc:
        'Pay your tax to unlock project prioritization and verified voting on public tenders.',
      payNewBtn: (amt) => `Pay another declaration (${amt})`,
      payNowBtn: (amt) => `Pay my tax (${amt})`,
      obsTitle: 'Territorial Observatory — Fès-Meknès',
      obsFocus: (city) => `Territorial focus · ${city}`,
      obsSub:
        'Tax revenue collected (IS, VAT, IR) vs public expenditure allocated to Fès-Meknès in 2025.',
      obsRevTitle: 'Revenue collected in Fès-Meknès',
      obsExpTitle: 'Public spending in Fès-Meknès',
      obsInvest: 'Capital Investment',
      obsFunc: 'Operations',
      obsSchools: 'public schools',
      obsBeds: 'hospital beds',
      obsRoads: 'of paved roads',
      obsSource:
        'Source: PLF 2025 · DGI · Ministries of Education, Health & Equipment (Fès-Meknès).',
      tendersTitle: 'Public Tenders — Fès-Meknès',
      tendersSub:
        'Rank which project you want funded first (#1), then vote for the competing contractor (85 pts Technical + 15 pts Citizen Vote).',
      tendersCountBadge: (n) => `Fès-Meknès Region (${n} open tenders)`,
      lockTitle: 'To prioritize Fès-Meknès projects first and vote on contractors',
      lockDesc:
        'Pay your tax above to rank which tender should start first (#1) and cast verified votes for bidders.',
      payBtnShort: 'Pay your tax',
      declareBtnShort: 'Register your activity',
      prioritySummaryPrefix: 'Fès-Meknès priority order:',
      votesCountLabel: (v, t) => `${v} / ${t} tenders voted`,
      priorityBadge: (rank, isFirst) => `Priority #${rank}${isFirst ? ' — Launch First' : ''}`,
      moveFirstUnlocked: 'Move to #1 (First)',
      moveFirstLocked: 'Pay to move to #1',
      deadlineLabel: (d) => `Closes: ${d}`,
      openTenderTag: 'Open Public Tender',
      budgetLabel: 'Budget:',
      citizenVotesLabel: 'Citizen votes:',
      leaderLabel: 'Leading:',
      applySmeBtn: 'Apply as SME',
      applyGuideTitle: (c) => `Bid on this public tender (${c}):`,
      applyGuideBody:
        'Tax-compliant Fès-Meknès enterprises (valid DGI & CNSS certificates) can submit electronic bids via marchespublics.gov.ma (30% quota reserved for Moroccan SMEs).',
      rankHead: 'Leading',
      rankOther: 'Ranked',
      offerLabel: 'Bid:',
      scoreBreakdown: (tech, bonus) => `Tech ${tech}/85 + Citizen +${bonus}/15`,
      votesShare: (votes, pct) => `${votes} votes (${pct}%)`,
      hideDetails: 'Hide',
      showDetails: 'Bid details',
      payToVoteBtn: 'Pay tax to vote',
      voteRecordedBtn: 'Verified vote recorded',
      switchVoteBtn: 'Switch vote',
      castVoteBtn: 'Cast verified vote',
      delayLabel: 'Timeline:',
      monthsUnit: 'months',
      ecoLabel: 'Eco rating:',
      jobsLabel: 'Local jobs:',
      certLabel: 'Certifications:',
      nationalImpactTitle: 'National Impact 2025',
      nationalImpactQ: 'What results for citizens?',
      nationalImpactSchools: 'public schools',
      nationalImpactBeds: 'hospital beds',
      nationalImpactRoads: 'of roads in service in 2025',
      nationalImpactSrc: 'Source: Ministries of Education, Health & Equipment, 2025',
      dashboardTitle: 'Accountability Dashboard — Key Indicators',
      dashboardSub:
        'One figure, one source, one date. Results below target are displayed openly with 12-month trends.',
      receiptsBannerText: 'View your official receipts and civic rank in My Space.',
      openReceiptsBtn: 'Open my PDF receipts →',
    },
    participer: {
      title: 'Share your idea — Participatory Hub (Fès-Meknès)',
      subtitle:
        'Give feedback and propose improvements for Fès-Meknès. Official target: 500 proposals reviewed within 30 days with published follow-up.',
      receivedLabel: 'received',
      examinedLabel: 'reviewed',
      retainedLabel: 'adopted',
      retentionTitle: '“You voted — here is what was retained”',
      retentionSub:
        'Track your Fès-Meknès project priority order and verified public tender votes.',
      goToVoirBtn: 'Prioritize / vote in See →',
      priorityOrderLabel: 'Your priority order (Fès-Meknès Tenders)',
      firstTag: '1st',
      tendersVotesLabel: (unlocked) =>
        `Your tender votes (${unlocked ? 'Verified' : 'Awaiting payment'})`,
      notVoted: 'Not voted',
      surveyTitle: 'Satisfaction Survey',
      surveySub: '2025 target: 75% satisfied users.',
      surveyPrompt: 'Your latest tax experience was…',
      surveyCommentLabel: 'Any comment?',
      surveyPlaceholder: 'Share your filing or tracking experience…',
      surveySubmit: 'Submit rating',
      surveyErr: 'Please choose a rating between 1 and 5.',
      surveyOk: 'Thank you for your feedback.',
      ideaBoxTitle: 'Idea Box',
      ideaBoxSub: 'Propose a concrete improvement for public services or your city.',
      themeLabel: 'Topic',
      themes: ['Simplification', 'Public Services', 'Transparency', 'Other'],
      cityLabel: 'City (Fès-Meknès)',
      ideaLabel: 'Your idea',
      ideaPlaceholder: 'Describe your proposal in a few sentences…',
      ideaSubmit: 'Submit idea',
      ideaErr: 'Please describe your proposal (at least 5 characters).',
      ideaOk: 'Thank you, your proposal has been recorded.',
      consultationsTitle: 'Open Consultations & Follow-ups',
    },
    agir: {
      title: 'Act — Taxes Protect You',
      subtitle:
        'What do I gain, where do I start, and how do I act? Simulate 3-year compliance benefits, access official SIMPL portals, and track your checklist.',
      simTitle: '3-Year Attractiveness Simulator',
      simSub:
        'Side-by-side comparison between full compliance (formal) and partial/informal filing.',
      simCaLabel: 'Estimated annual revenue (DH)',
      simTypeLabel: 'Activity type (Auto-Entrepreneur / SME)',
      simTypeServices: 'Services / Liberal profession (1%)',
      simTypeCommerce: 'Retail / Craft / Industry (0.5%)',
      simFullTitle: 'Full Declaration (Recommended)',
      simOver3Years: (amt) => `${amt} over 3 years`,
      simFullPoints: (credit) => [
        `Bank credit access: eligible capacity up to ${credit} (certified statements)`,
        'Public procurement: eligible for tenders & 30% SME quota',
        'Social protection: active AMO health coverage & CNSS pension',
        'Civic voting: verified vote on Fès-Meknès projects & tenders',
      ],
      simPartialTitle: 'Partial / Informal Filing',
      simPartialHeadline: 'Audit risk + late penalties',
      simPartialPoints: (credit) => [
        `Limited credit access: capped around ${credit} (higher rates)`,
        'Excluded from public tenders: missing tax compliance certificate',
        'No social coverage: out-of-pocket healthcare & no pension',
        'No verified civic vote on public budgets and tenders',
      ],
      journeyTitle: 'Formalization Journey: 4 Simple Steps',
      journeySteps: [
        ['1. Pick your status', 'Auto-entrepreneur (10 min online), CPU, or SARL/SME based on turnover.'],
        ['2. Get ICE & Tax ID', 'Free Common Enterprise Identifier (ICE) and fiscal registration.'],
        ['3. Activate AMO & SIMPL', 'Immediate health coverage and online filing portal access.'],
        ['4. Bid on tenders', '1-click tax clearance certificate to apply for public contracts.'],
      ],
      portalsTitle: 'Take Action — Official Portals & Deadlines',
      accessPortal: 'Open',
      deadlinesLabel: 'Deadlines:',
      readyTitle: 'Ready to pay your tax and unlock voting?',
      readyDesc: 'Instant payment via CMI, Fatourati, or Bank Transfer with official PDF receipt.',
      payNowBtn: 'Pay now',
      seeTendersBtn: 'See Fès-Meknès tenders',
      checklistTitle: 'My Action Checklist',
      checklistSub: 'Your progress is saved locally on this device.',
      detailsBtn: 'Details',
      closeBtn: 'Close',
      steps: [
        [
          'Gather supporting documents',
          'Before starting: income statements, ID card (CIN), and bank records',
          'Prepare your tax ID, salary or balance statements, and deduction receipts.',
        ],
        [
          'File online',
          'Free, about 10 minutes on the official tax portal',
          'Log into SIMPL-IR / SIMPL-IS / SIMPL-TVA to submit your return.',
        ],
        [
          'Pay by the legal deadline',
          'Online, direct debit, or bank counter',
          'Settle your tax before the deadline (e.g., April 30 for annual IR) to avoid penalties.',
        ],
        [
          'Track my file',
          'Processing status and refund tracking',
          'Check your dossier progress: official target turnaround is 30 days max.',
        ],
        [
          'Submit a claim',
          '30-day response commitment',
          'File a documented claim with attachments; tracked in the public dashboard.',
        ],
        [
          'Request a payment plan or help',
          'Tailored support during temporary hardship',
          'Request installment scheduling or advisor assistance early if needed.',
        ],
      ],
      checklistFoot:
        'Processing times and satisfaction ratings from your steps feed directly into the public dashboard.',
    },
    indStatus: { ok: 'Target Met', md: 'In Progress', bd: 'Below Target' },
    indObjective: 'Target:',
    indFrequency: 'Frequency:',
    indCommitment: 'Commitment:',
    indUpdated: 'Updated:',
    indSource: 'Source:',
    indTrend: '12-month trend',
  },

  ar: {
    brandPrefix: 'ميثاق',
    brandAccent: 'الملزم',
    nav: {
      accueil: 'الرئيسية',
      comprendre: 'فهم',
      voir: 'رؤية',
      participer: 'شارك فكرتك',
      agir: 'تحرك',
    },
    verifiedCitizen: (c) => `مواطن موثّق (${c})`,
    mySpace: 'فضائي',
    receiptsShort: (c) => `الوصولات (${c})`,
    profileShort: 'الملف',
    logout: 'تسجيل الخروج',
    footerQuote: '« أُصرّح بضرائبي، والدولة تقدّم الحساب. »',
    footerSource: 'رقم واحد، مصدر واحد، تاريخ واحد · المعطيات الرسمية المغرب 2025 · فاس-مكناس.',
    continueWith: 'المتابعة عبر',
    doors: {
      comprendre: ['فهم', 'لماذا أصرّح بالضريبة؟', 'قراءة الأساسيات'],
      voir: ['رؤية', 'أين تذهب أموالي؟', 'استكشاف، دفع وتصويت'],
      participer: ['شارك فكرتك', 'اقتراح تحسينات', 'إبداء الرأي'],
      agir: ['تحرك', 'تصريح، أداء، تتبع', 'البدء بالإجراءات'],
    },
    accueil: {
      kicker: 'المعطيات الرسمية المغرب 2025 · المديرية العامة للضرائب · قانون المالية 2025',
      heroTitle: 'أُصرّح بضرائبي، والدولة تقدّم الحساب.',
      heroLead:
        'يحوّل ميثاق الملزم التصريح الضريبي إلى عقد ثقة متبادل: المواطن يؤدي واجبه، والدولة تلتزم بمؤشرات دقيقة وقابلة للتحقق.',
      welcomeUser: 'مرحباً',
      estimatedTax: 'الضريبة المقدرة:',
      statusPaid: 'تم أداء الضريبة · التصويت الموثّق مفعّل (فاس-مكناس)',
      statusPending: 'أدِّ ضريبتك لترتيب الأولويات والتصويت على صفقات جهة فاس-مكناس',
      ctaPaid: 'ترتيب الأولويات والتصويت ←',
      ctaPending: 'أداء الضريبة، الترتيب والتصويت ←',
      threeFiguresTitle: 'الأرقام الثلاثة الرئيسية',
      threeFiguresSub:
        'أرقام مستندة إلى البيانات الرسمية المغربية 2025: المديرية العامة للضرائب وقانون المالية 2025 ووزارات التربية والصحة والتجهيز.',
      fig1Title: 'المساهمة',
      fig1Q: 'كم تحصّل الدولة؟',
      fig1Big: '295 مليار درهم',
      fig1Desc: 'مُحصّلة سنة 2025، أي 21 درهماً لكل مواطن يومياً',
      fig1Src: 'المديرية العامة للضرائب / قانون المالية 2025',
      fig2Title: 'الاستثمار',
      fig2Q: 'أين يُوجّه المال العام؟',
      fig2Big: 'فاس-مكناس',
      fig2Desc: 'رتّب الصفقات العمومية حسب الأولوية وصوّت للشركات المتنافسة.',
      fig2Src: 'مرصد فاس-مكناس وقانون المالية 2025',
      fig3Title: 'الأثر',
      fig3Q: 'ما النتائج الملموسة للمواطنين؟',
      fig3Big: '12 400 · 27 000 · 48 000',
      fig3Desc: '12 400 مؤسسة تعليمية · 27 000 سرير استشفائي · 48 000 كلم من الطرق المعبدة سنة 2025',
      fig3Src: 'وزارات التربية الوطنية والصحة والتجهيز، 2025',
      seeDetail: 'عرض التفاصيل ←',
      conceptTitle: 'المفهوم في ثلاثة أهداف',
      obj1Title: '1. بناء علاقة ثقة',
      obj1Desc: 'التزامات متبادلة قابلة للقياس عبر مؤشرات منشورة ولغة واضحة بعيدة عن التعقيد الإداري.',
      obj2Title: '2. شرح الجدوى',
      obj2Desc: 'التصريح يموّل المرافق العمومية ويضمن العدالة الضريبية. 10 دقائق مجاناً عبر الإنترنت مع مواكبة متاحة.',
      obj3Title: '3. إظهار الأثر الملموس',
      obj3Desc: 'مدارس (12 400)، أسرة مستشفيات (27 000)، طرق (48 000 كلم): أثر الضرائب في كل قطاع وجهة.',
      audienceNote:
        'موجه لجميع الملزمين، خاصة المصرحين الجدد والشباب النشطين. المبادئ التوجيهية: الوضوح، الدليل، المعاملة بالمثل، والعمل.',
      commitmentsTitle: 'الالتزامات المتبادلة والمؤشرات المنشورة',
      commitmentsSub:
        'رقم واحد، مصدر واحد، تاريخ واحد. تُنشر النتائج كما هي، حتى عندما لا يتحقق الهدف بعد.',
      expectedTitle: 'النتائج المنتظرة',
      colExpected: 'النتيجة المنتظرة',
      colIndicator: 'مؤشر النجاح',
      colTarget: 'الهدف',
      expectedRows: [
        ['التوعية بأهمية التصريح الضريبي', 'زيارات الموقع ونسبة المواطنين المدركين لوجهة الضرائب', '+15 %'],
        ['تعزيز الشفافية', 'نسبة الميزانية المنشورة وانتظام النشر', '100 % في 2025'],
        ['تشجيع المواطنة الضريبية', 'نسبة التصريح في الآجال والتصريحات الإلكترونية', '+5 نقاط'],
        ['بناء ثقة مستدامة', 'نسبة الرضا وعدد المقترحات المواطنة المعتمدة', '70 % خلال 3 سنوات'],
      ],
      trackingNote: 'التتبع: قياس مرجعي قبل الإطلاق، ثم تقييم نصف سنوي وسنوي بنشر شفاف للنتائج.',
    },
    comprendre: {
      title: 'فهم — الضريبة بوضوح',
      subtitle:
        'كم عليّ أن أدفع وإلى أين تتجه السياسة الضريبية؟ الأسعار المحيّنة (IS, TVA, IR)، أفق 2027، الأنظمة المبسطة وعقد الثقة.',
      videoKicker: 'فيديو توعوي · الضريبة تحميك',
      videoTitle: '« لماذا أصرّح بضرائبي؟ »',
      videoDesc: 'شاهد في هذا الفيديو كيف تساهم ضريبتك في تمويل الخدمات العمومية وحماية مقاولتك.',
      ratesTitle: 'الأسعار والسلالم المحيّنة (IS, TVA, IR) + توقعات 2027',
      ratesSub: 'وفق القانون الإطار رقم 69-19 للإصلاح الجبائي وقوانين المالية 2025–2027.',
      colTax: 'الضريبة',
      colRate2025: 'السعر الحالي (2025)',
      colProj2027: 'أفق 2027',
      colImpact: 'الأثر على الملزم',
      regimesTitle: 'الأنظمة الجبائية المبسطة (المقاول الذاتي، المهن الحرة)',
      regimesMeta: 'آخر تحديث: قانون المالية 2025 · المصدر: المديرية العامة للضرائب',
      regimesLink: 'زيارة البوابة الرسمية للمديرية العامة للضرائب (tax.gov.ma) ←',
      roadmapTitle: 'خارطة طريق الإصلاح الجبائي',
      faqTitle: 'الأسئلة الشائعة',
      faqItems: [
        [
          'لماذا أصرّح؟',
          'التصريح يموّل المدارس والمستشفيات والطرق ويضمن العدالة، كما يتيح لك ترتيب المشاريع والتصويت على الصفقات العمومية.',
        ],
        ['كم يستغرق وما التكلفة؟', 'حوالي 10 دقائق عبر الإنترنت، مجاناً، مع مساعدة ومواكبة متوفرة.'],
        [
          'ماذا لو أخطأت في التصريح؟',
          'أبلغ عن الخطأ عبر البوابة الإلكترونية؛ الإدارة تواكبك لتصحيح وضعيتك بحسن نية.',
        ],
        [
          'ماذا لو تعذر عليّ الأداء في الموعد؟',
          'يمكن طلب جدولة للأداء أو مواكبة خاصة عند وجود صعوبة مبررة.',
        ],
      ],
      contractTitle: 'عقد الثقة بين الدولة والمواطن',
      contractSub: 'كل واجب على المواطن يقابله التزام صريح من الدولة مع مؤشر منشور.',
      colCitizen: 'ما يقوم به المواطن',
      colState: 'ما تلتزم به الدولة',
      colPublished: 'المؤشر المنشور',
      rightsTitle: 'بطاقة « حقوق وواجبات الملزم »',
      rightsSub: 'قواعد المعاملة بالمثل، الشفافية والحق في المواكبة.',
      rightsOpen: 'الاطلاع على البطاقة',
      rightsClose: 'إغلاق البطاقة',
      yourRights: 'حقوقك',
      yourDuties: 'واجباتك',
      rightsList: [
        'معلومة واضحة ومجانية حول وجهة المال العام.',
        'الحق في تصحيح الأخطاء المصرح بها بحسن نية.',
        'الرد على الشكايات خلال 30 يوماً (الهدف الرسمي).',
        'طلب جدولة الأداء في حالة الصعوبة المبررة.',
      ],
      dutiesList: [
        'التصريح بالمداخيل بدقة وفي الآجال القانونية.',
        'أداء الضرائب المستحقة في آجالها.',
        'الإبلاغ عن أي خطأ ملاحظ في التصريحات.',
        'الاحتفاظ بالوثائق التبريرية طوال المدة القانونية.',
      ],
      correctionNote: 'كل التزام غير محقق يُعرض بشفافية في لوحة القيادة مرفقاً بخطة التصحيح.',
    },
    voir: {
      title: 'رؤية — الضريبة على أرض الواقع (فاس-مكناس)',
      subtitle:
        'أدِّ ضريبتك لتفعيل حق التصويت الموثّق، رتّب مشاريع الصفقات العمومية التي تريد إنجازها أولاً بجهة فاس-مكناس وصوّت للمقاولات المتنافسة.',
      verifiedBtn: 'مواطن موثّق · وصولاتي PDF',
      taxCardTitle: 'ضريبتي والأداء — فاس-مكناس',
      taxCatLabel: 'نوع الضريبة',
      taxAmountLabel: 'مبلغ الضريبة السنوي',
      currencyLabel: 'العملة',
      regionLabel: 'الجهة',
      cityLabel: 'المدينة / الإقليم',
      paidBannerTitle: 'تم أداء الضريبة · التصويت الموثّق مفعّل',
      paidBannerDesc: (city) =>
        `يمكنك الآن ترتيب أولويات مشاريع فاس-مكناس والتصويت على المقاولات المتنافسة (${city}).`,
      unpaidBannerPrefix: 'خطوة مطلوبة للتصويت:',
      unpaidBannerDesc: 'أدِّ ضريبتك لتفعيل ترتيب المشاريع والتصويت على الصفقات العمومية.',
      payNewBtn: (amt) => `أداء تصريح جديد (${amt})`,
      payNowBtn: (amt) => `أداء ضريبتي (${amt})`,
      obsTitle: 'المرصد الترابي — جهة فاس-مكناس',
      obsFocus: (city) => `التركيز الترابي · ${city}`,
      obsSub: 'المداخيل الجبائية المحصلة (IS, TVA, IR) مقابل النفقات العمومية بجهة فاس-مكناس 2025.',
      obsRevTitle: 'المداخيل المحصلة بفاس-مكناس',
      obsExpTitle: 'النفقات العمومية بفاس-مكناس',
      obsInvest: 'الاستثمار العمومي',
      obsFunc: 'التسيير',
      obsSchools: 'مؤسسة تعليمية',
      obsBeds: 'سرير استشفائي',
      obsRoads: 'من الطرق المعبدة',
      obsSource: 'المصدر: قانون المالية 2025 · المديرية العامة للضرائب · فاس-مكناس.',
      tendersTitle: 'الصفقات العمومية — فاس-مكناس',
      tendersSub:
        'رتّب المشاريع حسب المشروع الذي تريد تنفيذه أولاً (#1)، ثم صوّت للمقاولة المتنافسة (85 نقطة تقنية + 15 نقطة تصويت المواطنين).',
      tendersCountBadge: (n) => `جهة فاس-مكناس (${n} صفقات مفتوحة)`,
      lockTitle: 'للتمكن من: ترتيب مشاريع فاس-مكناس أولاً والتصويت للمتنافسين',
      lockDesc: 'أدِّ ضريبتك أعلاه لترتيب الصفقة التي يجب أن تنطلق أولاً (#1) والتصويت للشركات المرشحة.',
      payBtnShort: 'أداء الضريبة',
      declareBtnShort: 'التصريح بالنشاط',
      prioritySummaryPrefix: 'ترتيب الأولويات بفاس-مكناس:',
      votesCountLabel: (v, t) => `${v} / ${t} صفقات مصوّت عليها`,
      priorityBadge: (rank, isFirst) => `الأولوية #${rank}${isFirst ? ' — يُنفّذ أولاً' : ''}`,
      moveFirstUnlocked: 'تقديم للأولوية #1',
      moveFirstLocked: 'أدِّ الضريبة للترتيب #1',
      deadlineLabel: (d) => `آخر أجل: ${d}`,
      openTenderTag: 'صفقة عمومية مفتوحة',
      budgetLabel: 'الميزانية:',
      citizenVotesLabel: 'أصوات المواطنين:',
      leaderLabel: 'المتصدر:',
      applySmeBtn: 'ترشح كمقاولة صغرى',
      applyGuideTitle: (c) => `تقديم عرض لهذه الصفقة (${c}):`,
      applyGuideBody:
        'يمكن لمقاولات فاس-مكناس المستوفية لوضعيتها الجبائية والضمان الاجتماعي إيداع عروضها عبر marchespublics.gov.ma (حصة 30% مخصصة للمقاولات الصغرى والمتوسطة).',
      rankHead: 'المتصدر',
      rankOther: 'مصنّف',
      offerLabel: 'العرض:',
      scoreBreakdown: (tech, bonus) => `تقني ${tech}/85 + المواطن +${bonus}/15`,
      votesShare: (votes, pct) => `${votes} صوت (${pct} %)`,
      hideDetails: 'إخفاء',
      showDetails: 'تفاصيل العرض',
      payToVoteBtn: 'أدِّ الضريبة للتصويت',
      voteRecordedBtn: 'تم تسجيل صوتك الموثّق',
      switchVoteBtn: 'تغيير التصويت',
      castVoteBtn: 'تصويت موثّق',
      delayLabel: 'المدة:',
      monthsUnit: 'أشهر',
      ecoLabel: 'التصنيف البيئي:',
      jobsLabel: 'فرص شغل محلية:',
      certLabel: 'الشهادات:',
      nationalImpactTitle: 'الأثر الوطني 2025',
      nationalImpactQ: 'ما النتائج المحققة للمواطنين؟',
      nationalImpactSchools: 'مؤسسة تعليمية',
      nationalImpactBeds: 'سرير استشفائي',
      nationalImpactRoads: 'من الطرق في الخدمة سنة 2025',
      nationalImpactSrc: 'المصدر: وزارات التربية الوطنية والصحة والتجهيز، 2025',
      dashboardTitle: 'لوحة القيادة — مؤشرات التتبع',
      dashboardSub: 'رقم واحد، مصدر واحد، تاريخ واحد. تُنشر النتائج بوضوح مع منحنى 12 شهراً.',
      receiptsBannerText: 'اطلع على وصولاتك الرسمية وترتيبك المدني في فضائي.',
      openReceiptsBtn: 'فتح وصولات PDF ←',
    },
    participer: {
      title: 'شارك فكرتك — الفضاء التشاركي (فاس-مكناس)',
      subtitle:
        'أبدِ رأيك واقترح تحسينات لجهة فاس-مكناس. الهدف الرسمي: دراسة 500 مقترح خلال 30 يوماً ونشر المآلات.',
      receivedLabel: 'مستلمة',
      examinedLabel: 'مدروسة',
      retainedLabel: 'معتمدة',
      retentionTitle: '« لقد صوّتم، إليكم ما تم اعتماده »',
      retentionSub: 'تتبع ترتيب أولويات المشاريع وأصواتكم في صفقات فاس-مكناس.',
      goToVoirBtn: 'الترتيب والتصويت في رؤية ←',
      priorityOrderLabel: 'ترتيب أولوياتكم (صفقات فاس-مكناس)',
      firstTag: 'أولاً',
      tendersVotesLabel: (unlocked) =>
        `أصواتكم في الصفقات (${unlocked ? 'موثّق' : 'في انتظار الأداء'})`,
      notVoted: 'لم يُصوّت',
      surveyTitle: 'استبيان الرضا',
      surveySub: 'هدف 2025: 75 % من المرتفقين راضون.',
      surveyPrompt: 'كيف كانت تجربتك الأخيرة؟',
      surveyCommentLabel: 'تعليق إضافي؟',
      surveyPlaceholder: 'شاركنا تجربتك في التصريح أو التتبع…',
      surveySubmit: 'إرسال تقييمي',
      surveyErr: 'يرجى اختيار تقييم من 1 إلى 5.',
      surveyOk: 'شكراً على مساهمتك.',
      ideaBoxTitle: 'صندوق الأفكار',
      ideaBoxSub: 'اقترح تحسيناً ملموساً للإجراءات أو لمدينتك.',
      themeLabel: 'الموضوع',
      themes: ['التبسيط', 'المرافق العمومية', 'الشفافية', 'آخر'],
      cityLabel: 'المدينة (فاس-مكناس)',
      ideaLabel: 'فكرتك',
      ideaPlaceholder: 'صف مقترحك في بضع جمل…',
      ideaSubmit: 'اقتراح',
      ideaErr: 'يرجى وصف مقترحك (5 أحرف على الأقل).',
      ideaOk: 'شكراً، تم تسجيل مقترحك.',
      consultationsTitle: 'الاستشارات المفتوحة والمآلات',
    },
    agir: {
      title: 'تحرك — الضريبة تحميك',
      subtitle:
        'ماذا أستفيد، من أين أبدأ وكيف أتحرك؟ حاكِ مزايا التصريح الكامل خلال 3 سنوات، وولوج بوابات SIMPL وقائمة خطواتك.',
      simTitle: 'محاكي الجاذبية على مدى 3 سنوات',
      simSub: 'مقارنة ملموسة بين التصريح الكامل (المهيكل) والتصريح الجزئي.',
      simCaLabel: 'رقم المعاملات السنوي المقدر (درهم)',
      simTypeLabel: 'طبيعة النشاط (المقاول الذاتي / مقاولة صغرى)',
      simTypeServices: 'خدمات / مهن حرة (1 %)',
      simTypeCommerce: 'تجارة / صناعة تقليدية (0,5 %)',
      simFullTitle: 'التصريح الكامل (موصى به)',
      simOver3Years: (amt) => `${amt} خلال 3 سنوات`,
      simFullPoints: (credit) => [
        `الولوج للقرض البنكي: قدرة تمويل تصل إلى ${credit}`,
        'الصفقات العمومية: مؤهل للمناقصات وحصة 30 % للمقاولات الصغرى',
        'الحماية الاجتماعية: تغطية صحية AMO وتقاعد CNSS',
        'التصويت المدني: تصويت موثّق على مشاريع وصفقات فاس-مكناس',
      ],
      simPartialTitle: 'تصريح جزئي / غير مهيكل',
      simPartialHeadline: 'مخاطر المراجعة الضريبية والغرامات',
      simPartialPoints: (credit) => [
        `ولوج محدود للتمويل: سقف منخفض حوالي ${credit}`,
        'إقصاء من الصفقات العمومية لعدم توفر شهادة الوضعية الجبائية',
        'غياب الحماية الاجتماعية والتغطية الصحية',
        'حرمان من التصويت المدني الموثّق على الميزانيات',
      ],
      journeyTitle: 'المواكبة نحو القطاع المهيكل: 4 مراحل',
      journeySteps: [
        ['1. اختيار الإطار القانوني', 'مقاول ذاتي (10 دقائق) أو المساهمة المهنية الموحدة CPU أو شركة.'],
        ['2. الحصول على ICE و IF', 'التعريف الموحد للمقاولة والتعريف الجبائي مجاناً.'],
        ['3. تفعيل AMO و SIMPL', 'تغطية صحية فورية وولوج بوابة التصريح الإلكتروني.'],
        ['4. الولوج للصفقات', 'شهادة الوضعية الجبائية بنقرة واحدة للمشاركة في الصفقات.'],
      ],
      portalsTitle: 'الانتقال للتنفيذ — البوابات الرسمية والآجال',
      accessPortal: 'دخول',
      deadlinesLabel: 'الآجال:',
      readyTitle: 'مستعد لأداء ضريبتك وتفعيل التصويت؟',
      readyDesc: 'أداء فوري عبر البطاقة البنكية أو فواتيري أو التحويل البنكي مع وصل PDF رسمي.',
      payNowBtn: 'الأداء الآن',
      seeTendersBtn: 'عرض صفقات فاس-مكناس',
      checklistTitle: 'قائمة إجراءاتي',
      checklistSub: 'يتم حفظ اختياراتك محلياً على هذا الجهاز.',
      detailsBtn: 'التفاصيل',
      closeBtn: 'إغلاق',
      steps: [
        ['تجميع الوثائق', 'شهادات الدخل والبطاقة الوطنية والكشوفات', 'حضّر معرفك الجبائي وكشوف الدخل ومبررات الخصم.'],
        ['التصريح عبر الإنترنت', 'مجاني خلال 10 دقائق على البوابة الضريبية', 'ادخل إلى فضاء SIMPL لإرسال تصريحك.'],
        ['الأداء في الأجل القانوني', 'إلكترونياً أو عبر البنك', 'سدد الضريبة قبل الأجل لتجنب أي زيادات.'],
        ['تتبع الملف', 'مراقبة التقدم والاسترداد', 'الهدف الرسمي للمعالجة لا يتجاوز 30 يوماً.'],
        ['تقديم شكاية', 'التزام بالرد خلال 30 يوماً', 'أودع شكاية مبررة مع الوثائق المرفقة.'],
        ['طلب مهلة أو مساعدة', 'مواكبة عند الصعوبات المؤقتة', 'اطلب جدولة أداء مبكراً عند الحاجة.'],
      ],
      checklistFoot: 'تُغذّي آجال المعالجة وتقييمات المرتفقين لوحة القيادة العمومية.',
    },
    indStatus: { ok: 'تم تحقيق الهدف', md: 'في تحسن', bd: 'دون الهدف' },
    indObjective: 'الهدف:',
    indFrequency: 'الوتيرة:',
    indCommitment: 'الالتزام:',
    indUpdated: 'التحديث:',
    indSource: 'المصدر:',
    indTrend: 'منحنى 12 شهراً',
  },
};
