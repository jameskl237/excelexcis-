// Référencement des réalisations (une page par formation ou projet).
import { formations } from './memories'
import type { PageSeo } from './seo'

const cut = (s: string, max = 155) => {
  if (s.length <= max) return s
  const t = s.slice(0, max)
  return `${t.slice(0, t.lastIndexOf(' ')).replace(/[\s,;:.–—-]+$/, '')}…`
}

/** Titres courts, avec les mots que les gens cherchent. */
const titles: Record<string, string> = {
  'initiation-a-l-archivage-conseil-constitutionnel': "Initiation à l'archivage, Conseil Constitutionnel",
  'seminaire-administration-zero-papier-cdec-2026': 'Séminaire « Administration zéro papier » à la CDEC',
  'formation-ged-et-archivage-electronique-sonara-2026': 'Formation GED et archivage électronique, SONARA',
  'archives-et-bibliotheque-numeriques-cnpbm-2025': 'Alfresco, PMB et numérisation au CNPBM',
  'mediatheque-du-feicom-pmb-2025': 'PMB à la médiathèque du FEICOM',
  'seminaire-de-formation-sur-optimisation-de-la-performance-organisationnelle-avec-les-outils-de-l-ia-avec-la-csph':
    'Formation IA pour assistantes à la CSPH, Kribi',
  'performance-individuelle-et-collective-ces-mbalmayo-2026': 'Formation performance des cadres, CES Mbalmayo',
}

export interface MemorySeo extends PageSeo {
  /** Page avec un vrai texte (compte rendu ou présentation) : listée dans le plan du site */
  rich: boolean
}

export const memoriesSeo: MemorySeo[] = formations
  .filter((f) => f.clickable)
  .map((f) => ({
    path: `/memories/${f.slug}`,
    title: `${titles[f.slug] ?? f.title} — Excelcis Group`,
    description: cut(
      f.report
        ? `${f.report.periode}, ${f.report.lieu}. ${f.report.objectifGeneral}`
        : f.meta?.intro
          ? [f.meta.periode, f.meta.intro].filter(Boolean).join('. ')
          : `Retour en images : ${f.title}.`,
    ),
    image: f.images[0],
    rich: Boolean(f.report || f.meta?.intro),
  }))

export function memorySeoFor(slug: string): MemorySeo | undefined {
  return memoriesSeo.find((m) => m.path === `/memories/${slug}`)
}
