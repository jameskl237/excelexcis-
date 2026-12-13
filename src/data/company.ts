// Coordonnées, références et modes d'intervention d'Excelcis Group.

export const company = {
  name: 'Excelcis Group',
  email: 'onlineexcelcisgroup@gmail.com',
  phones: [
    { label: '+237 6 93 42 79 13', tel: '+237693427913' }, // numéro principal (aussi WhatsApp)
    { label: '+237 6 74 72 71 00', tel: '+237674727100' },
    { label: '+237 6 20 28 79 35', tel: '+237620287935' },
  ],
  // Numéro WhatsApp (format international sans « + ») : numéro commercial de l'offre de services
  whatsapp: '237693427913',
  city: 'Yaoundé, Cameroun',
  zone: 'Cameroun · Afrique · International — sur site et à distance',
}

// Références citées dans l'offre de services officielle.
export const references: string[] = [
  'FEICOM',
  'CPAC',
  'Conseil économique et social',
  'Sénat',
  'Conseil constitutionnel',
  'CDEC',
  'CSPH',
  'PAK',
  'SIC',
  'CAMRAIL',
  'PAD',
  'MINEFOP',
  'FODER',
  'SOPECAM',
  'SONARA',
  'CNPBM',
]

export const sectors: string[] = [
  'PME',
  'Institutions',
  'ONG',
  'Éducation',
  'Santé',
  'Industrie',
  'Organisations sportives',
]

export interface WayOfWorking {
  title: string
  text: string
}

export const waysOfWorking: WayOfWorking[] = [
  { title: 'Diagnostic', text: 'Comprendre les difficultés et définir une feuille de route.' },
  { title: 'Projet de réalisation', text: 'Déployer une solution avec étapes, livrables et réception.' },
  { title: 'Accompagnement', text: 'Assurer le suivi, la maintenance et l’évolution des outils.' },
  { title: 'Formation', text: 'Développer les compétences et l’autonomie des équipes.' },
]
