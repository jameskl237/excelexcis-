import { Helmet } from 'react-helmet-async'

export const SITE_URL = 'https://excelcisgroup.com'
export const DEFAULT_OG = `${SITE_URL}/og-image.jpg?v=2`

interface SeoProps {
  title: string
  description: string
  path: string // ex. « /services/ia-locale »
  image?: string // chemin public, ex. « /og/ia-locale.jpg »
  noindex?: boolean
}

/** Titre, description, adresse canonique et aperçu de partage (Open Graph / X) d'une page. */
export function Seo({ title, description, path, image, noindex }: SeoProps) {
  const url = `${SITE_URL}${path}`
  const img = image ? `${SITE_URL}${image}` : DEFAULT_OG
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {/* Page introuvable : pas d'adresse canonique, sinon Google la confond avec l'accueil */}
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={img} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />
    </Helmet>
  )
}
