import { formationReports } from './formationReports'
import type { FormationReport } from './formationReports'

/** Informations courtes pour une réalisation sans compte rendu détaillé. */
export interface FormationMeta {
  title: string
  client: string
  date: string // AAAA-MM-JJ, pour le tri
  periode: string
  partenaire?: string
  intro?: string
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
  'seminaire-administration-zero-papier-cdec-2026': {
    title: 'Séminaire « Administration zéro papier » avec la CDEC',
    client: 'CDEC',
    date: '2026-12-09',
    periode: 'Décembre 2026',
    partenaire: 'cabinet Green Light',
    intro:
      "Séminaire de formation « Administration zéro papier » au profit du personnel de la CDEC. Les formateurs d'Excelcis Group sont intervenus aux côtés du cabinet Green Light, spécialiste de la gouvernance documentaire.",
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
      // Les plus récentes d'abord (compte rendu ou fiche courte), puis les autres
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
