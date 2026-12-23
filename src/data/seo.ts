// Référencement de chaque page : utilisé par les pages (Helmet) ET par
// scripts/seo-pages.mjs, qui écrit ces balises en dur dans le HTML de chaque page
// après la compilation (WhatsApp, Facebook, LinkedIn n'exécutent pas le JavaScript).
import { services } from './services.ts'

export interface PageSeo {
  path: string
  title: string
  description: string
  image?: string
}

// Titres des pôles dans Google : plus précis que le titre affiché, avec le lieu
const poleTitles: Record<string, string> = {
  'ia-locale': 'IA locale pour entreprises au Cameroun — Excelcis Group',
  'conseil-audit': 'Audit et conseil en transformation digitale — Excelcis Group',
  'logiciels-sites-web': 'Logiciels et sites web à Yaoundé — Excelcis Group',
  'archives-gestion-documentaire': 'Archivage, GED et numérisation au Cameroun — Excelcis Group',
  'documentation-communication': 'Bibliothèques, PMB et communication digitale — Excelcis Group',
  formation: 'Formation professionnelle à Yaoundé : IA, GED — Excelcis Group',
}

export const pagesSeo: PageSeo[] = [
  {
    path: '/',
    title: 'Excelcis Group — IA, logiciels et archivage au Cameroun',
    description:
      'Excelcis Group (Yaoundé) : IA locale au service de vos processus métiers, conseil et audits, logiciels et sites web, archives et gestion documentaire, communication digitale et formation.',
  },
  {
    path: '/services',
    title: 'Services : IA, logiciels, archives, formation — Excelcis Group',
    description:
      'Six pôles : IA locale et processus métiers, conseil et audits, logiciels et sites web, archives et gestion documentaire, documentation et communication digitale, formation.',
  },
  ...services.map((s) => ({
    path: `/services/${s.slug}`,
    title: poleTitles[s.slug] ?? `${s.title} — Excelcis Group`,
    description: s.summary,
    image: `/og/${s.slug}.jpg?v=3`,
  })),
  {
    path: '/formations',
    title: 'Formations IA, archives et bureautique — Excelcis Group',
    description:
      'Séminaires et formations sur mesure : archives, outils documentaires, IA, bureautique, communication digitale et organisation professionnelle. Intra, inter, présentiel ou à distance.',
    image: '/og/formation.jpg?v=3',
  },
  {
    path: '/academie',
    title: 'Académie Excelcis Group — formations en ligne et en présentiel',
    description:
      "Formations pratiques aux métiers du bureau moderne, en document, avec formateur et en présentiel : IA au bureau, secrétariat, zéro papier, cybersécurité. Yaoundé, Douala, Kribi.",
    image: '/og/academie.jpg?v=1',
  },
  {
    path: '/academie/le-bureau-augmente',
    title: 'Le Bureau Augmenté — formation IA au bureau | Excelcis Group',
    description:
      "Courriers, e-mails, comptes rendus, Excel, PowerPoint : gagnez deux heures par jour grâce à l'IA. 10 leçons en document dès 35 000 FCFA, formule avec formateur, leçon 1 offerte.",
    image: '/og/bureau-augmente.jpg?v=2',
  },
  {
    path: '/memories',
    title: 'Réalisations : formations et projets — Excelcis Group',
    description: 'Formations IA, archivage électronique, PMB, Alfresco et zéro papier : nos interventions auprès d’institutions et d’entreprises du Cameroun, en images.',
  },
  {
    path: '/about',
    title: 'À propos : notre équipe à Yaoundé — Excelcis Group',
    description:
      'Excelcis Group, entreprise basée à Yaoundé : ingénieurs, archivistes assermentées et spécialistes des processus au service des entreprises et des institutions.',
  },
  {
    path: '/contact',
    title: 'Contact — Parlons de votre projet | Excelcis Group',
    description:
      'Diagnostic, IA locale, logiciels, archives, communication digitale ou formation : décrivez votre besoin par e-mail ou WhatsApp. Excelcis Group, Yaoundé.',
  },
]

export function seoFor(path: string): PageSeo {
  return pagesSeo.find((p) => p.path === path) ?? pagesSeo[0]
}
