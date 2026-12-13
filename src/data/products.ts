// Solutions développées ou proposées par Excelcis Group.
import archifLogo from '../assets/products/archif.svg'
import maketuLogo from '../assets/products/maketushop.png'
import procuraLogo from '../assets/products/procura.png'
import mirhostyLogo from '../assets/products/mirhosty.svg'
import presseLogo from '../assets/products/revue-de-presse.svg'

export interface Product {
  slug: string
  name: string
  tagline: string
  description: string
  features: string[]
  url?: string // site public ; sinon démonstration sur demande
  domain?: string
  icon: 'archive' | 'shop' | 'chart' | 'newspaper' | 'car' | 'cloud' | 'cat'
  /** Logo officiel du logiciel (sinon : icône générique) */
  logo?: string
  /** Couleur de marque : filet supérieur de la carte */
  color: string
}

export const products: Product[] = [
  {
    slug: 'archif',
    name: 'ARCHIF',
    tagline: 'Archivage électronique open source',
    description:
      "La solution d'archivage électronique open source conçue au Cameroun pour les besoins africains, de la réception du courrier à la conservation définitive.",
    features: ['Gestion de courrier', 'Recherche avancée', 'Dépôt à long terme'],
    url: 'https://archivefacile.com',
    domain: 'archivefacile.com',
    icon: 'archive',
    logo: archifLogo,
    color: '#2563eb',
  },
  {
    slug: 'maketushop',
    name: 'MaketuShop',
    tagline: 'Place de marché en ligne',
    description:
      'Boutiques, produits et prestataires de services près de chez vous : les commerçants ouvrent leur boutique en ligne et vendent partout au Cameroun.',
    features: ['Boutiques en ligne', 'Produits et services', 'Paiement en FCFA'],
    url: 'https://maketushop.com',
    domain: 'maketushop.com',
    icon: 'shop',
    logo: maketuLogo,
    color: '#ff3590',
  },
  {
    slug: 'procura',
    name: 'Procura',
    tagline: "Gestion d'entreprise",
    description:
      "Facturation, stocks, clients, achats et comptabilité dans un seul outil, avec un assistant IA intégré.",
    features: ['Factures et devis', 'Stocks et achats', 'Assistant IA'],
    url: 'https://procura.mirlab.cloud',
    domain: 'procura.mirlab.cloud',
    icon: 'chart',
    logo: procuraLogo,
    color: '#1b69b0',
  },
  {
    slug: 'mirhosty',
    name: 'MIRHOSTY',
    tagline: 'Hébergement web',
    description:
      "Le service d'hébergement d'Excelcis Group : vos sites et applications sur nos serveurs, avec certificat SSL, sauvegardes et supervision, en formules simples.",
    features: ['Sites et applications', 'SSL et sauvegardes', 'Dès 2 000 FCFA / mois'],
    url: 'https://mirhosty.com',
    domain: 'mirhosty.com',
    icon: 'cat',
    logo: mirhostyLogo,
    color: '#d4a84b',
  },
  {
    slug: 'revue-de-presse',
    name: 'Revue de presse',
    tagline: 'Veille et diffusion ciblée',
    description:
      "Collecte, classement et diffusion des articles qui concernent votre organisation, pour que l'information utile arrive aux bonnes personnes.",
    features: ['Veille thématique', 'Revue quotidienne', 'Diffusion ciblée'],
    icon: 'newspaper',
    logo: presseLogo,
    color: '#4f46e5',
  },
  {
    slug: 'parc-automobile',
    name: 'Parc automobile',
    tagline: 'Gestion de flotte',
    description:
      "Suivi des véhicules, des affectations, de l'entretien et des dépenses de votre parc automobile.",
    features: ['Véhicules et affectations', 'Entretien et échéances', 'Suivi des coûts'],
    icon: 'car',
    color: '#0b1f3f',
  },
]

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}
