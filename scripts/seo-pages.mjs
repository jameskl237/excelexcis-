// Après « vite build » : écrit dans le HTML de chaque page son titre, sa description,
// son adresse canonique et son aperçu de partage (Open Graph / X).
// WhatsApp, Facebook et LinkedIn n'exécutent pas le JavaScript : sans cela, ils ne
// verraient que les balises de la page d'accueil.
// Usage : node scripts/seo-pages.mjs [dossier de sortie, par défaut dist]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { pagesSeo } from '../src/data/seo.ts'

const SITE = 'https://excelcisgroup.com'
const out = process.argv[2] ?? 'dist'
const base = readFileSync(join(out, 'index.html'), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Balises remplacées page par page (data-static : retirées au démarrage, Helmet prend le relais)
const managed = [
  /\s*<meta name="description"[^>]*>/g,
  /\s*<link rel="canonical"[^>]*>/g,
  /\s*<meta property="og:(url|title|description|image)"[^>]*>/g,
  /\s*<meta name="twitter:(title|description|image)"[^>]*>/g,
]

for (const page of pagesSeo) {
  const url = `${SITE}${page.path}`
  const img = `${SITE}${page.image ?? '/og-image.jpg?v=2'}`
  let html = base
  for (const re of managed) html = html.replace(re, '')
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`)
  const tags = [
    `<meta name="description" content="${esc(page.description)}" data-static />`,
    `<link rel="canonical" href="${url}" data-static />`,
    `<meta property="og:url" content="${url}" data-static />`,
    `<meta property="og:title" content="${esc(page.title)}" data-static />`,
    `<meta property="og:description" content="${esc(page.description)}" data-static />`,
    `<meta property="og:image" content="${img}" data-static />`,
    `<meta name="twitter:title" content="${esc(page.title)}" data-static />`,
    `<meta name="twitter:description" content="${esc(page.description)}" data-static />`,
    `<meta name="twitter:image" content="${img}" data-static />`,
  ].join('\n    ')
  html = html.replace('</head>', `    ${tags}\n  </head>`)
  const dir = page.path === '/' ? out : join(out, page.path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html)
  console.log(`✓ ${page.path}`)
}
