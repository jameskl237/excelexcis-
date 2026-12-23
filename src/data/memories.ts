import { formationReports } from './formationReports'
import type { FormationReport } from './formationReports'

/** Informations courtes pour une réalisation sans compte rendu détaillé. */
export interface FormationMeta {
  title: string
  client: string
  /** AAAA-MM-JJ, pour le tri ; absente si la date n'est pas confirmée */
  date?: string
  periode?: string
  partenaire?: string
  intro?: string
  /** Toujours affichée en premier (réalisation mise en avant) */
  pinned?: boolean
}

export interface Formation {
  slug: string
  title: string
  images: string[]
  clickable: boolean
  report?: FormationReport
  meta?: FormationMeta
}

const folderMeta: Record<string, FormationMeta> = {
  // Date et lieu à compléter
  'initiation-a-l-archivage-conseil-constitutionnel': {
    title: "Initiation à l'archivage avec le Conseil Constitutionnel",
    client: 'Conseil Constitutionnel',
    partenaire: 'cabinet Green Light',
    intro:
      "Séminaire de formation « Initiation à l'archivage » avec le Conseil Constitutionnel, aux côtés du cabinet Green Light, spécialiste de la gouvernance documentaire. Séance de travail en salle, puis remise des attestations aux participants.",
  },
  'seminaire-administration-zero-papier-cdec-2026': {
    title: 'Séminaire « Administration zéro papier » avec la CDEC',
    client: 'CDEC',
    date: '2026-09-01',
    periode: 'Septembre 2026',
    partenaire: 'cabinet Green Light',
    intro:
      "Séminaire de formation « Administration zéro papier » au profit du personnel de la CDEC : organisation des documents, outils de dématérialisation et circuits de validation, avec un guide pratique de l'archivage remis à chaque participant. Les formateurs d'Excelcis Group sont intervenus aux côtés du cabinet Green Light, spécialiste de la gouvernance documentaire.",
    pinned: true,
  },
  'formation-ged-et-archivage-electronique-sonara-2026': {
    title: 'GED et archivage électronique (SAE) avec la SONARA',
    client: 'SONARA',
    date: '2026-11-01',
    periode: 'Novembre 2026',
    partenaire: 'cabinet Green Light',
    intro:
      "Formation des équipes de la SONARA à la gestion électronique des documents et à l'archivage électronique, pour passer du papier au document numérique fiable. Numériser, ce n'est pas seulement scanner : résolution, format PDF/A, reconnaissance de texte (OCR), classement et conservation.",
  },
  'archives-et-bibliotheque-numeriques-cnpbm-2025': {
    title: 'CNPBM : archives et bibliothèque passent au numérique',
    client: 'CNPBM',
    date: '2025-02-01',
    periode: 'Février – mai 2025',
    partenaire: 'cabinet Green Light',
    intro:
      "Pour la Commission nationale pour la promotion du bilinguisme et du multiculturalisme : Alfresco pour gérer les archives et PMB pour la bibliothèque, installés et paramétrés par notre équipe, avec une chaîne de numérisation, la saisie des ouvrages et la documentation. Trois jours de formation à la gestion des archives ont ensuite été animés pour les agents.",
  },
  'mediatheque-du-feicom-pmb-2025': {
    title: 'Médiathèque du FEICOM : déploiement de PMB et formation des agents',
    client: 'FEICOM',
    date: '2025-02-01',
    periode: 'Février 2025',
    partenaire: 'cabinet Green Light',
    intro:
      "Déploiement du logiciel documentaire PMB pour le réseau des médiathèques du FEICOM : paramétrage du module d'administration, mise en ligne du catalogue, puis formation des agents à son utilisation.",
  },
}

const STATIC_ENTRIES = new Set(['Formateurs et Hotesses'])

const modules = import.meta.glob<string>('../memories/**/*.{jpeg,jpg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

function slugify(title: string): string {
  return title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function groupByFolder(): Formation[] {
  const map = new Map<string, string[]>()

  for (const path of Object.keys(modules)) {
    const parts = path.split('/')
    const folderIndex = parts.findIndex((p) => p === 'memories')
    const folder = parts[folderIndex + 1]
    if (!folder) continue
    const list = map.get(folder) ?? []
    list.push(modules[path])
    map.set(folder, list)
  }

  return [...map.entries()]
    .map(([folder, images]) => {
      const folderTitle = folder.trim()
      const slug = slugify(folderTitle)
      const report = formationReports[slug]
      const meta = folderMeta[slug]
      return {
        title: report?.title ?? meta?.title ?? folderTitle,
        slug,
        images: [...images].sort((a, b) => a.localeCompare(b, 'fr', { numeric: true })),
        clickable: !STATIC_ENTRIES.has(folderTitle),
        report,
        meta,
      }
    })
    .sort((a, b) => {
      // Réalisation épinglée d'abord, puis les plus récentes (compte rendu ou fiche courte)
      if (a.meta?.pinned !== b.meta?.pinned) return a.meta?.pinned ? -1 : 1
      const da = a.report?.date ?? a.meta?.date
      const db = b.report?.date ?? b.meta?.date
      if (da && db) return db.localeCompare(da)
      if (da) return -1
      if (db) return 1
      return a.title.localeCompare(b.title, 'fr')
    })
}

export const formations: Formation[] = groupByFolder()

export function getFormationBySlug(slug: string): Formation | undefined {
  return formations.find((f) => f.slug === slug)
}
