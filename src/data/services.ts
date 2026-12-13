// Les 6 pôles d'Excelcis Group (repris de l'offre de services officielle).
// Une seule source de données pour l'accueil, la page Services et les pages détaillées.

export type ServiceIcon = 'brain' | 'search' | 'code' | 'archive' | 'megaphone' | 'cap'

export interface ServiceBlock {
  title: string
  items: string[]
}

export interface ServicePole {
  slug: string
  number: string
  title: string
  short: string
  summary: string
  icon: ServiceIcon
  intro: string
  blocks: ServiceBlock[]
  outcomeTitle: string
  outcome: string
  products?: string[] // slugs de src/data/products.ts
  highlight?: boolean
}

export const services: ServicePole[] = [
  {
    slug: 'ia-locale',
    number: '01',
    title: 'IA locale et processus métiers',
    short: 'Capitaliser le savoir et automatiser les activités.',
    summary:
      "Une IA installée dans votre entreprise, reliée à vos procédures, documents et outils : elle retrouve l'information, guide vos équipes et automatise les tâches définies avec vous.",
    icon: 'brain',
    highlight: true,
    intro:
      "Nous structurons vos procédures, règles, documents et savoir-faire dans une base de connaissances tenue à jour. Votre IA, installée sur un serveur local, s'y appuie pour retrouver l'information, expliquer les étapes d'un travail et assister chaque service selon ses droits d'accès.",
    blocks: [
      {
        title: "De l'audit au déploiement",
        items: [
          'Cartographier les processus, les responsabilités et les points de blocage dans chaque service.',
          "Installer et configurer l'IA sur un serveur local dimensionné ; organiser les accès et les sauvegardes.",
          'Intégrer les connaissances validées et connecter les logiciels, la GED, les bases de données et les circuits de travail.',
          'Tester les usages, former les équipes, maintenir le système et actualiser la mémoire métier.',
        ],
      },
      {
        title: 'Administration et RH',
        items: ['Dossiers et procédures', 'Intégration des nouveaux collaborateurs', 'Demandes internes'],
      },
      {
        title: 'Finance et opérations',
        items: ['Contrôles et achats', 'Suivi des stocks', 'Validations et relances'],
      },
      {
        title: 'Commercial et direction',
        items: ['Suivi client', 'Synthèses et indicateurs', 'Aide à la décision'],
      },
    ],
    outcomeTitle: 'Un dispositif qui évolue avec votre entreprise',
    outcome:
      "Livrables : cartographie des processus, environnement IA local configuré, base de connaissances, connexions métiers, procédures d'exploitation et formation. Nous mesurons les gains par processus — délais, ressaisies, erreurs — puis élargissons le déploiement. Les actions sensibles suivent les validations et habilitations définies avec vous.",
    products: ['procura'],
  },
  {
    slug: 'conseil-audit',
    number: '02',
    title: 'Conseil et audits',
    short: 'Cartographier les besoins et guider vos choix.',
    summary:
      'Une analyse de votre fonctionnement pour définir les bons projets numériques, les prioriser et réussir leur mise en œuvre.',
    icon: 'search',
    intro:
      'Avant d’investir, il faut savoir où sont les pertes de temps et ce qui apportera vraiment des résultats. Nous analysons votre organisation et vous remettons des décisions appuyées sur des livrables concrets.',
    blocks: [
      {
        title: "Diagnostiquer l'organisation",
        items: [
          "Auditer les processus métiers, les usages numériques et la circulation de l'information.",
          'Identifier les tâches répétitives, les doubles saisies, les délais et les ruptures entre services.',
          'Évaluer la qualité des données, les pratiques documentaires et les besoins des utilisateurs.',
        ],
      },
      {
        title: 'Construire la stratégie',
        items: [
          'Définir une stratégie de transformation digitale alignée sur vos priorités.',
          "Évaluer les usages pertinents de l'IA et les possibilités d'automatisation.",
          'Prioriser les chantiers selon leur utilité, leur faisabilité, les ressources et les résultats attendus.',
        ],
      },
      {
        title: 'Préparer les projets',
        items: [
          'Formaliser les besoins, les parcours utilisateurs et les règles de gestion.',
          'Rédiger les cahiers des charges et accompagner le choix des solutions.',
          'Définir le périmètre, les étapes, les responsabilités, le budget prévisionnel et les critères de réception.',
        ],
      },
      {
        title: 'Accompagner le changement',
        items: [
          'Associer les équipes métiers, préparer les nouveaux modes de travail et les procédures.',
          'Piloter les ateliers, les tests et la prise en main des outils.',
          "Suivre l'adoption et les indicateurs de performance ; ajuster après déploiement.",
        ],
      },
    ],
    outcomeTitle: 'Des décisions appuyées sur des livrables concrets',
    outcome:
      'Diagnostic, cartographie des processus, feuille de route, cahier des charges, plan de déploiement et tableau de suivi des résultats.',
  },
  {
    slug: 'logiciels-sites-web',
    number: '03',
    title: 'Logiciels et sites web',
    short: 'Connecter les outils et exploiter les données.',
    summary:
      'Sites, applications web et mobiles, ERP, CRM et intégrations : des outils adaptés à vos activités, à vos utilisateurs et à vos contraintes.',
    icon: 'code',
    intro:
      'Nous concevons, connectons et maintenons les outils numériques dont votre organisation a besoin — du site vitrine à l’application métier, en passant par la reprise et l’exploitation de vos données.',
    blocks: [
      {
        title: 'Sites web et applications',
        items: [
          'Sites vitrines et institutionnels, catalogues en ligne et commerce électronique.',
          'Applications web et mobiles, intranets, extranets et portails clients.',
          'Demandes en ligne, réservations, suivi de dossiers et services numériques sur mesure.',
        ],
      },
      {
        title: 'Gestion et intégration',
        items: [
          'ERP et CRM ; gestion des ventes, achats, stocks, dossiers et interventions.',
          'Circuits de validation, suivi des demandes, relances et notifications.',
          'Connexion des logiciels, migration des données et automatisation des échanges pour limiter les ressaisies.',
        ],
      },
      {
        title: 'Données et intelligence artificielle',
        items: [
          'Nettoyer, consolider et structurer les données ; produire des tableaux de bord et rapports.',
          'Assistants métiers, chatbots, extraction documentaire et aide à la synthèse.',
          "Sur étude : analyse prédictive, traitement d'images et Big Data, avec prototype et évaluation.",
        ],
      },
      {
        title: 'Mise en service et maintenance',
        items: [
          'Paramétrage, tests, reprise des données et accompagnement au démarrage.',
          'Documentation, formation des utilisateurs et transfert aux administrateurs.',
          'Maintenance corrective et évolutive, assistance et suivi selon les engagements définis.',
          'Hébergement des sites et applications avec MIRHOSTY, notre service d’hébergement : SSL, sauvegardes et supervision.',
        ],
      },
    ],
    outcomeTitle: 'Des solutions à découvrir',
    outcome:
      'Procura pour la gestion d’entreprise, MaketuShop pour la vente en ligne, Revue de presse et Parc automobile : présentation des fonctionnalités et démonstration selon votre besoin. MIRHOSTY héberge vos sites et applications.',
    products: ['procura', 'maketushop', 'mirhosty', 'revue-de-presse', 'parc-automobile'],
  },
  {
    slug: 'archives-gestion-documentaire',
    number: '04',
    title: 'Archives et gestion documentaire',
    short: 'Classer, conserver et retrouver les ressources.',
    summary:
      'Audit, tri, numérisation, GED, gestion du courrier et archivage électronique, par des archivistes assermentées.',
    icon: 'archive',
    intro:
      'Retrouver vos documents, maîtriser leur circulation et organiser leur conservation dans le temps : nos archivistes assermentées, dont notre archiviste principale forte de 16 ans d’expérience, traitent vos fonds physiques et numériques.',
    blocks: [
      {
        title: 'Audit et gouvernance',
        items: [
          'Audit archivistique et documentaire ; diagnostic des fonds, des locaux et des pratiques.',
          "Plans de classement, politiques et chartes d'archivage.",
          'Règles de conservation, procédures de versement, consultation et élimination autorisée.',
        ],
      },
      {
        title: 'Traitement et numérisation',
        items: [
          'Inventaire, tri, classement, description, conditionnement et réorganisation des fonds.',
          'Numérisation, reconnaissance de caractères, indexation et contrôle qualité.',
          'Traitement du vrac numérique, dédoublonnage et organisation des espaces partagés.',
        ],
      },
      {
        title: "GED, GEC et documents d'activité",
        items: [
          'GED : centraliser, rechercher, partager et gérer les versions des documents.',
          'GEC : enregistrer, affecter, suivre et traiter le courrier entrant et sortant.',
          'Relier les dossiers aux processus métiers et aux règles de gestion.',
        ],
      },
      {
        title: 'Archivage électronique et suivi',
        items: [
          "Préparer et déployer un système d'archivage électronique (SAE) adapté aux exigences de conservation.",
          "Organiser les métadonnées, les droits d'accès, la traçabilité et la reprise des données.",
          "Créer ou réorganiser un service d'archives ; former les équipes et accompagner l'exploitation.",
        ],
      },
    ],
    outcomeTitle: 'Du fonds documentaire au système opérationnel',
    outcome:
      'Inventaires, répertoires, procédures, fonds réorganisés, documents numérisés et solutions paramétrées : des livrables adaptés au volume et aux usages.',
    products: ['archif'],
  },
  {
    slug: 'documentation-communication',
    number: '05',
    title: 'Documentation et communication digitale',
    short: 'Développer votre visibilité et la relation client.',
    summary:
      'Bibliothèques et centres de documentation, veille et revues de presse, stratégie de contenus, réseaux sociaux et parcours client.',
    icon: 'megaphone',
    intro:
      'Valoriser vos ressources et construire une présence digitale reliée à vos objectifs : chaque réalisation répond à un public et à un usage précis.',
    blocks: [
      {
        title: 'Bibliothèques et centres de documentation',
        items: [
          'Audit, création et réorganisation des services et des collections.',
          'Inventaire, catalogage, indexation et classement ; suivi des acquisitions et des prêts.',
          'Informatisation avec un système intégré de gestion de bibliothèque (PMB) ; accompagnement des équipes.',
        ],
      },
      {
        title: 'Ressources et veille',
        items: [
          "Portails documentaires et bibliothèques numériques ; organisation de l'accès aux ressources.",
          "Veille thématique, revues de presse et diffusion ciblée de l'information.",
          'Valorisation des fonds et partage des connaissances pour les collaborateurs et les usagers.',
        ],
      },
      {
        title: 'Stratégie et contenus digitaux',
        items: [
          'Audit de présence en ligne, stratégie de communication et calendrier éditorial.',
          'Réseaux sociaux, supports graphiques, présentations, flyers et contenus vidéo.',
        ],
      },
      {
        title: 'Parcours client et suivi',
        items: [
          'Parcours de prise de contact, demande de devis et réservation.',
          'Suivi des prospects, automatisation des communications et mesure des résultats.',
        ],
      },
    ],
    outcomeTitle: 'Des ressources accessibles et des actions suivies',
    outcome:
      'Portail documentaire, dispositif de veille, stratégie de contenus et supports de communication : chaque réalisation répond à un public et à un usage précis.',
    products: ['revue-de-presse'],
  },
  {
    slug: 'formation',
    number: '06',
    title: 'Formation',
    short: 'Transmettre des compétences applicables.',
    summary:
      'Des programmes construits autour des situations de travail et des outils de vos équipes : archives, outils documentaires, IA, bureautique, communication.',
    icon: 'cap',
    intro:
      'Apprendre. Pratiquer. Progresser. Nos formations partent de vos situations de travail et de vos outils, avec diagnostic, cas pratiques, évaluation et suivi.',
    blocks: [
      {
        title: 'Information et archives',
        items: [
          "Gouvernance de l'information, risques informationnels, audit documentaire, politiques et chartes d'archivage.",
          "Gestion d'un service d'archives, classement et réorganisation des fonds, numérisation et vrac numérique.",
          'GED, GEC, SAE et archivage hybride : Alfresco, SharePoint, Maarch, Constellio.',
          "Bibliothèques et documentation : catalogage, indexation, portails documentaires, PMB.",
        ],
      },
      {
        title: 'IA et transformation des métiers',
        items: [
          'IA responsable et assistants métiers.',
          'Rédaction et synthèse assistées, performance administrative.',
          'Automatisation et digitalisation des processus.',
        ],
      },
      {
        title: 'Bureautique, données et communication',
        items: [
          'Word, Excel et PowerPoint ; outils collaboratifs.',
          'Préparation et analyse des données, tableaux de bord et reporting.',
          'Stratégie de contenus, réseaux sociaux, flyers, montage vidéo, sites vitrines avec l’IA.',
        ],
      },
      {
        title: 'Organisation professionnelle',
        items: [
          'Performance individuelle et collective.',
          'Accueil et courrier, gestion des conflits.',
          'Coordination entre métiers et hygiène numérique.',
        ],
      },
    ],
    outcomeTitle: 'Des formats adaptés à chaque public',
    outcome:
      'Intra ou interentreprises, en présentiel, à distance ou en hybride. Programmes sur mesure pour les institutions pétrolières, les administrations sportives et les services administratifs. Vacances utiles : Scratch, Arduino, bureautique et création de contenus.',
  },
]

export function getServiceBySlug(slug: string): ServicePole | undefined {
  return services.find((s) => s.slug === slug)
}
