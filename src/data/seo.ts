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

export const pagesSeo: PageSeo[] = [
  {
    path: '/',
    title: 'Excelcis Group — Organiser. Digitaliser. Progresser.',
    description:
      'Excelcis Group (Yaoundé) : IA locale au service de vos processus métiers, conseil et audits, logiciels et sites web, archives et gestion documentaire, communication digitale et formation.',
  },
  {
    path: '/services',
    title: 'Nos services — Excelcis Group',
    description:
      'Six pôles : IA locale et processus métiers, conseil et audits, logiciels et sites web, archives et gestion documentaire, documentation et communication digitale, formation.',
  },
  ...services.map((s) => ({
    path: `/services/${s.slug}`,
    title: `${s.title} — Excelcis Group`,
    description: s.summary,
    image: `/og/${s.slug}.jpg?v=2`,
  })),
  {
    path: '/formations',
    title: 'Formations professionnelles — Excelcis Group',
    description:
      'Séminaires et formations sur mesure : archives, outils documentaires, IA, bureautique, communication digitale et organisation professionnelle. Intra, inter, présentiel ou à distance.',
    image: '/og/formation.jpg?v=2',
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
    image: '/og/bureau-augmente.jpg?v=1',
  },
  {
    path: '/memories',
    title: 'Nos réalisations — Excelcis Group',
    description: 'Formations et projets menés auprès d’institutions publiques et d’entreprises, en images.',
  },
  {
    path: '/about',
    title: 'À propos — Excelcis Group',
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
