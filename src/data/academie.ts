// Académie Excelcis Group : formations en ligne (document, vidéo) et en présentiel.
// Textes repris de la page « Le Bureau Augmenté » fournie par l'équipe (décembre 2026).

const WA = '237693427913'
export const waLink = (text: string) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`

export const paiement = {
  orange: { label: 'Orange Money', number: '+237 693 427 913', raw: '+237693427913' },
  mtn: { label: 'MTN MoMo', number: '+237 674 727 100', raw: '+237674727100' },
  whatsapp: '+237 693 427 913',
}

export const academieFacts = [
  { value: '120+', label: 'professionnels formés en 2026' },
  { value: '10', label: 'leçons en ligne, la première offerte' },
  { value: '3', label: 'villes en présentiel : Yaoundé, Douala, Kribi' },
]

export interface AcademieCourse {
  number: string
  status: 'disponible' | 'bientot'
  title: string
  text: string
  meta: string
  href?: string // page de la formation
  notify?: string // message WhatsApp « être prévenu(e) »
}

export const courses: AcademieCourse[] = [
  {
    number: '01',
    status: 'disponible',
    title: 'Le Bureau Augmenté',
    text: "Courriers, e-mails, comptes rendus, synthèses, Excel et PowerPoint : travailler deux fois plus vite avec les outils de l'intelligence artificielle.",
    meta: '10 leçons · document · vidéo · leçon 1 offerte',
    href: '/academie/le-bureau-augmente',
  },
  {
    number: '02',
    status: 'bientot',
    title: 'Secrétariat efficace',
    text: 'Classer, archiver et retrouver tout document en 30 secondes : plan de classement, registres, règles de nommage, archivage courant.',
    meta: '15 leçons',
    notify: 'Bonjour, je souhaite être prévenu(e) du lancement de la formation Secrétariat efficace.',
  },
  {
    number: '03',
    status: 'bientot',
    title: 'Bureau zéro papier',
    text: 'Numériser et dématérialiser son service : circuits du courrier, numérisation, gestion électronique des documents.',
    meta: '15 leçons',
    notify: 'Bonjour, je souhaite être prévenu(e) du lancement de la formation Bureau zéro papier.',
  },
  {
    number: '04',
    status: 'bientot',
    title: 'Hygiène numérique et cybersécurité',
    text: 'Protéger ses comptes, ses fichiers et les données de sa structure : mots de passe, sauvegardes, arnaques en ligne, bonnes pratiques.',
    meta: '15 leçons',
    notify: 'Bonjour, je souhaite être prévenu(e) du lancement de la formation Hygiène numérique et cybersécurité.',
  },
]

export const formats = [
  { title: 'Document', text: 'Les leçons en Word et PDF, avec situations de travail, exercices, modèles et test final.' },
  { title: 'Vidéo', text: 'Chaque leçon expliquée en vidéo courte de 3 à 4 minutes, avec démonstrations animées.' },
  { title: 'Présentiel', text: 'Pour les entreprises : dans vos locaux, ou à Yaoundé, Douala ou Kribi, avec attestation pour chaque participant.' },
]

/** Message unique pour être prévenu(e) des prochaines formations */
export const notifyAll =
  "Bonjour, je souhaite être prévenu(e) du lancement des prochaines formations de l'Académie Excelcis Group (Secrétariat efficace, Bureau zéro papier, Hygiène numérique et cybersécurité)."

export const packEntreprise = {
  text: 'Pack entreprise : 10 employés formés aux 15 leçons en 5 jours, en présentiel dans vos locaux ou à Yaoundé, Douala ou Kribi. Support de formation et attestation remis à chaque participant. Hébergement du personnel non compris.',
  wa: "Bonjour, notre entreprise souhaite former une équipe avec l'Académie Excelcis Group.",
}

/* ---------- Le Bureau Augmenté ---------- */

export const bureau = {
  title: 'Le Bureau Augmenté',
  price: 35000,
  freeVideo: '/academie-media/lecon01.mp4',
  freePoster: '/academie-media/lecon01.jpg?v=2',
  facts: [
    { value: '120+', label: 'professionnels formés en 2026' },
    { value: '10', label: 'leçons en accès individuel' },
    { value: '0', label: 'connaissance technique requise' },
  ],
  before: {
    prompt: 'Fais une lettre de relance.',
    points: ['Texte vague et générique', 'À réécrire presque entièrement', '30 minutes perdues'],
  },
  after: {
    prompt:
      'Tu es assistant comptable. Rédige une relance courtoise mais ferme à BETA SARL pour la facture n° 2026-118 de 1 250 000 FCFA, échue depuis 45 jours. Paiement demandé sous 10 jours.',
    points: ['Lettre prête à signer', 'Simple relecture', '3 minutes'],
  },
  steps: [
    { title: 'Les bases', lessons: [['01', 'Comprendre l’IA sans jargon'], ['02', 'Bien formuler sa demande']] },
    { title: 'Rédiger plus vite', lessons: [['03', 'Courriers, notes, comptes rendus'], ['04', 'Répondre aux e-mails'], ['05', 'Résumer un long document']] },
    { title: 'Produire des supports', lessons: [['06', 'Présentations PowerPoint'], ['07', 'Tableaux et formules Excel'], ['08', 'Transcrire réunions et vocaux', 'Entreprise'], ['09', 'Anglais professionnel', 'Entreprise']] },
    { title: 'S’organiser', lessons: [['10', 'Agenda et priorités', 'Entreprise'], ['11', 'Classer et retrouver ses documents', 'Entreprise']] },
    { title: 'Travailler en sécurité', lessons: [['12', 'Visuels et affiches', 'Entreprise'], ['13', 'Vérifier ce que dit l’IA'], ['14', 'Protéger les données']] },
    { title: 'Passer à l’action', lessons: [['15', 'Mon plan pour gagner 2 heures par jour']] },
  ] as { title: string; lessons: string[][] }[],
  bonus: ['15 demandes prêtes à copier', 'Test final et corrigé', '5 modèles prêts à l’emploi', 'Glossaire', 'Word et PDF'],
  audiences: [
    { title: 'Secrétaires et assistants', text: 'Courrier, agenda, comptes rendus, classement : les tâches du quotidien, en deux fois moins de temps.' },
    { title: 'Cadres et chefs de service', text: 'Synthèses pour la hiérarchie, présentations, notes : des documents clairs, prêts plus tôt.' },
    { title: 'Comptables, RH, chargés d’études', text: 'Tableaux, rapports, e-mails et traduction, avec une méthode de vérification fiable.' },
  ],
  videoPoints: [
    'Une vidéo courte de 3 à 4 minutes par leçon',
    'Démonstrations animées, étape par étape',
    'Accessible sur téléphone et ordinateur, à revoir autant de fois que nécessaire',
    'Le support Word et PDF inclus pour garder l’essentiel sous la main',
  ],
  formules: [
    {
      flag: 'Recommandé', name: 'Accès individuel', price: '35 000', unit: 'FCFA',
      items: ['10 leçons complètes en Word et PDF', '10 demandes prêtes à copier', 'Test final et corrigé', '5 modèles prêts à l’emploi'],
      cta: 'Je m’inscris maintenant',
      wa: 'Bonjour, je souhaite m’inscrire à la formation Le Bureau Augmenté (accès individuel, 35 000 FCFA).',
      main: true,
    },
    {
      flag: 'Vidéo', name: 'Formule vidéo', price: '50 000', unit: 'FCFA',
      items: ['10 leçons en vidéo', '10 leçons complètes en Word et PDF', '10 demandes prêtes à copier', 'Test final, corrigé et 5 modèles'],
      cta: 'Je m’inscris',
      wa: 'Bonjour, je souhaite m’inscrire à la formule vidéo Le Bureau Augmenté (50 000 FCFA).',
    },
    {
      flag: 'Service', name: 'Pack équipe', price: '300 000', unit: 'FCFA',
      items: ['10 accès individuels (10 leçons)', 'Une séance de questions-réponses en direct', 'Idéal pour un service ou une PME'],
      cta: 'Choisir le pack équipe',
      wa: 'Bonjour, je souhaite le pack équipe de la formation Le Bureau Augmenté (300 000 FCFA).',
    },
    {
      flag: 'Entreprise', name: 'Pack entreprise', price: '4 500 000', unit: 'FCFA / 5 jours',
      items: ['10 employés formés aux 15 leçons en 5 jours', 'En présentiel dans vos locaux, ou à Yaoundé, Douala ou Kribi', 'Ateliers pratiques sur les documents de l’entreprise', 'Support de formation et attestation pour chaque participant'],
      note: 'Hébergement du personnel non compris.',
      cta: 'Demander le pack entreprise',
      wa: 'Bonjour, notre entreprise souhaite le pack entreprise Le Bureau Augmenté (4 500 000 FCFA pour 5 jours).',
    },
  ] as { flag: string; name: string; price: string; unit: string; items: string[]; note?: string; cta: string; wa: string; main?: boolean }[],
  equipe: {
    title: 'Votre entreprise peut prendre la formation en charge',
    text: 'Vous formez un service ou toute une structure ? Deux formules sont pensées pour les équipes :',
    offers: [
      { name: 'Pack équipe', price: '300 000 FCFA', detail: '10 accès individuels, soit 30 000 FCFA par personne, et une séance de questions-réponses en direct.' },
      { name: 'Pack entreprise', price: '4 500 000 FCFA', detail: '10 employés formés aux 15 leçons en 5 jours, en présentiel, sur les documents de votre structure, avec attestation.' },
    ],
    wa: "Bonjour, je souhaite une proposition pour former une équipe avec la formation Le Bureau Augmenté.",
  },
  faq: [
    { q: 'Je ne suis pas à l’aise avec l’informatique. Est-ce pour moi ?', a: 'Oui. La formation part de zéro, sans jargon. Un téléphone ou un ordinateur et une connexion internet suffisent.' },
    { q: 'Faut-il payer un abonnement à un outil d’IA ?', a: 'Non. Tous les exercices se font avec les versions gratuites des principaux assistants. Vous déciderez ensuite si une version payante vous est utile.' },
    { q: 'L’IA ne fait-elle pas d’erreurs ?', a: 'Si. C’est pourquoi une leçon entière vous apprend à vérifier ses réponses, et une autre à protéger les informations confidentielles de votre structure.' },
    { q: 'Combien de temps faut-il pour suivre la formation ?', a: 'Une ou deux leçons par jour suffisent : en deux à trois semaines, vous avez terminé et appliqué la méthode sur vos propres dossiers.' },
    { q: 'Mon entreprise peut-elle payer pour toute une équipe ?', a: 'Oui. Le pack entreprise, à 4 500 000 FCFA pour 5 jours, forme 10 employés aux 15 leçons, en présentiel dans vos locaux ou à Yaoundé, Douala ou Kribi (hébergement du personnel non compris). Chaque participant reçoit son support de formation et une attestation.' },
  ],
}
