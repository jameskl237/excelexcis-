import { Seo } from '../../components/Seo'
import { seoFor } from '../../data/seo'
import { Section } from '../../components/Section/Section'
import { PoleCards } from '../../components/PoleCards/PoleCards'
import { ProductGrid } from '../../components/ProductGrid/ProductGrid'
import { WaysOfWorking } from '../../components/WaysOfWorking/WaysOfWorking'
import { CtaBand } from '../../components/CtaBand/CtaBand'
import { Faq } from '../../components/Faq/Faq'

export function Services() {
  return (
    <>
      <Seo {...seoFor('/services')} />

      <Section
        eyebrow="Conseil · Technologie · Information · Formation"
        title="Nos services"
        subtitle="Organiser. Digitaliser. Progresser. Six pôles complémentaires pour accompagner les entreprises et les institutions, du diagnostic au déploiement."
      >
        <PoleCards />
      </Section>

      <Section
        id="solutions"
        eyebrow="Nos solutions"
        title="Des outils prêts à l'emploi"
        subtitle="Développées par nos équipes ou déployées chez nos clients, avec présentation et démonstration selon votre besoin."
        variant="alt"
      >
        <ProductGrid />
      </Section>

      <Section eyebrow="Travailler ensemble" title="Quatre façons de travailler ensemble">
        <WaysOfWorking />
      </Section>

      <Section eyebrow="Questions fréquentes" title="Vous vous demandez peut-être…" variant="alt">
        <Faq />
      </Section>

      <CtaBand />
    </>
  )
}
