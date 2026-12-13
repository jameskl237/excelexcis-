import { Section } from '../../../../components/Section/Section'
import { ProductGrid } from '../../../../components/ProductGrid/ProductGrid'

export function Products() {
  return (
    <Section
      id="solutions"
      eyebrow="Nos solutions"
      title="Des solutions logicielles éprouvées"
      subtitle="Vente en ligne, gestion d'entreprise, hébergement web, veille, gestion de flotte : présentation des fonctionnalités et démonstration selon votre besoin."
    >
      <ProductGrid exclude={['archif']} />
    </Section>
  )
}
