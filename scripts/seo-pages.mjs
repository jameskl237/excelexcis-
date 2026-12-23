// Après « vite build » : écrit chaque page en HTML complet, avec son texte, son titre, sa description,
// son adresse canonique et son aperçu de partage (Open Graph / X), puis le plan du site et la page 404.
// WhatsApp, LinkedIn, Bing et les IA lisent peu ou pas le JavaScript : sans cela, ils voient une page vide.
// Usage : node scripts/seo-pages.mjs [dossier de sortie, par défaut dist]
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const SITE = 'https://excelcisgroup.com'
const out = process.argv[2] ?? 'dist'
const ssr = 'dist-ssr'
const { render, pagesSeo, memoriesSeo } = await import(pathToFileURL(join(process.cwd(), ssr, 'entry-server.js')).href)
const base = readFileSync(join(out, 'index.html'), 'utf8')
const today = new Date().toISOString().slice(0, 10)

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Balises remplacées page par page (data-static : retirées au démarrage, Helmet prend le relais)
const managed = [
  /\s*<meta name="description"[^>]*>/g,
  /\s*<link rel="canonical"[^>]*>/g,
  /\s*<meta property="og:(url|title|description|image)"[^>]*>/g,
  /\s*<meta name="twitter:(title|description|image)"[^>]*>/g,
]

// Avec JavaScript, le texte pré-rendu reste caché jusqu'à l'affichage de React (pas de clignotement).
// Sans JavaScript, il est visible, y compris les blocs animés au défilement.
const guard = `<script>document.documentElement.classList.add('js')</script>
    <style>.js [data-prerendered]{visibility:hidden}</style>
    <noscript><style>.rv,[data-reveal],[data-reveal-left],[data-reveal-right]{opacity:1!important;transform:none!important}</style></noscript>`

/** Texte de la page, sans les balises d'en-tête que React place au début (déjà écrites dans le <head>). */
async function bodyOf(path) {
  const html = await render(path)
  const start = html.indexOf('<div')
  if (start < 0) throw new Error(`Pré-rendu vide : ${path}`)
  const ld = html.slice(0, start).match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) ?? []
  return ld.join('') + html.slice(start)
}

function compose(page, body, { noindex = false } = {}) {
  const url = `${SITE}${page.path}`
  const img = `${SITE}${page.image ?? '/og-image.jpg?v=2'}`
  let html = base
  for (const re of managed) html = html.replace(re, '')
  // Dimensions 1200 × 630 : vraies pour les images d'aperçu, pas pour les photos des réalisations
  if (page.image && !page.image.startsWith('/og/')) html = html.replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, '')
  html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(page.title)}</title>`)
  const tags = noindex
    ? ['<meta name="robots" content="noindex" data-static />']
    : [
        `<meta name="description" content="${esc(page.description)}" data-static />`,
        `<link rel="canonical" href="${url}" data-static />`,
        `<meta property="og:url" content="${url}" data-static />`,
        `<meta property="og:title" content="${esc(page.title)}" data-static />`,
        `<meta property="og:description" content="${esc(page.description)}" data-static />`,
        `<meta property="og:image" content="${img}" data-static />`,
        `<meta name="twitter:title" content="${esc(page.title)}" data-static />`,
        `<meta name="twitter:description" content="${esc(page.description)}" data-static />`,
        `<meta name="twitter:image" content="${img}" data-static />`,
      ]
  html = html.replace('</head>', () => `    ${tags.join('\n    ')}\n    ${guard}\n  </head>`)
  // Le message « sans JavaScript » n'a plus d'utilité : la page entière est déjà là
  html = html.replace(/\s*<noscript>\s*<p[\s\S]*?<\/noscript>/, '')
  return html.replace('<div id="root"></div>', () => `<div id="root" data-prerendered>${body}</div>`)
}

const pages = [...pagesSeo, ...memoriesSeo]
for (const page of pages) {
  const html = compose(page, await bodyOf(page.path))
  const dir = page.path === '/' ? out : join(out, page.path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html)
  console.log(`✓ ${page.path}`)
}

writeFileSync(
  join(out, '404.html'),
  compose({ path: '/404', title: 'Page introuvable — Excelcis Group' }, await bodyOf('/404'), { noindex: true }),
)

// Plan du site : toutes les pages, sauf les réalisations qui n'ont que des photos
const urls = [...pagesSeo, ...memoriesSeo.filter((m) => m.rich)]
  .map((p) => {
    const image = p.image && !p.image.startsWith('/og/') ? `<image:image><image:loc>${SITE}${encodeURI(p.image)}</image:loc></image:image>` : ''
    return `  <url><loc>${SITE}${p.path}</loc><lastmod>${today}</lastmod>${image}</url>`
  })
  .join('\n')
writeFileSync(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`,
)

// Résumé du site pour les assistants IA
writeFileSync(
  join(out, 'llms.txt'),
  `# Excelcis Group\n\n> ${pagesSeo[0].description}\n\nExcelcis Group est une entreprise basée à Yaoundé, au Cameroun. Elle intervient au Cameroun, en Afrique et à l'international, sur site et à distance.\n\n## Pages\n\n` +
    [...pagesSeo, ...memoriesSeo.filter((m) => m.rich)].map((p) => `- [${p.title.replace(/ [—|] Excelcis Group$/, '')}](${SITE}${p.path}): ${p.description}`).join('\n') +
    '\n',
)
rmSync(ssr, { recursive: true, force: true })
console.log(`✓ sitemap.xml, llms.txt et 404.html (${pages.length} pages)`)
