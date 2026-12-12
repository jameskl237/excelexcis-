// Équipe : pas de photos (choix de confidentialité), une pastille aux initiales.
// `proof` = une ligne vérifiable ; à compléter avec un projet ou une formation réelle.

export interface Member {
  id: string
  name: string
  initials: string
  role: string
  proof: string
  pole: 'Technologie' | 'Archives' | 'Processus'
  linkedin?: string // seulement si le profil est à jour et mentionne Excelcis Group
}

export const team: Member[] = [
  {
    id: 'david',
    name: 'Njandjeu Lahakio David Andreas',
    initials: 'DN',
    role: 'Ingénieur Full Stack — logiciels sur mesure et IA locale',
    proof: '3+ ans : applications métier, portail africain des durées de conservation (ICA)',
    pole: 'Technologie',
  },
  {
    id: 'marlyne',
    name: 'Samo Ndabidjang Marlyne Majolie',
    initials: 'MS',
    role: 'Archiviste assermentée — responsable archivage',
    proof: "16 ans d'expérience en archivage",
    pole: 'Archives',
  },
  {
    id: 'james',
    name: 'Djiele James Kamga',
    initials: 'JD',
    role: 'Ingénieur de travaux informatique — backend et architecture',
    proof: 'Architecture des applications et des plateformes web',
    pole: 'Technologie',
  },
  {
    id: 'cyrielle',
    name: 'Cyrielle Obe',
    initials: 'CO',
    role: 'Archiviste documentaliste',
    proof: 'Classement, description et valorisation des fonds documentaires',
    pole: 'Archives',
  },
  {
    id: 'ryan',
    name: 'Ryan Defo',
    initials: 'RD',
    role: 'Ingénieur de travaux informatique — frontend et DevOps',
    proof: 'Interfaces web, mise en ligne et exploitation des serveurs',
    pole: 'Technologie',
  },
  {
    id: 'iris',
    name: 'Djimgou Iris Danielle',
    initials: 'ID',
    role: 'Ingénieure en pétrochimie — analyse et optimisation des processus métier',
    proof: 'Secteurs énergie et industrie',
    pole: 'Processus',
  },
]
