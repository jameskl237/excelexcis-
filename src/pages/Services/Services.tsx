import { Seo } from '../../components/Seo'
import { seoFor } from '../../data/seo'
import { Section } from '../../components/Section/Section'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { photos } from '../../data/photos'
import { PoleCards } from '../../components/PoleCards/PoleCards'
import { ProductGrid } from '../../components/ProductGrid/ProductGrid'
import { WaysOfWorking } from '../../components/WaysOfWorking/WaysOfWorking'
import { CtaBand } from '../../components/CtaBand/CtaBand'
import { Faq } from '../../components/Faq/Faq'

export function Services() {
  return (
    <>
      <Seo {...seoFor('/services')} />

      <PageHeader
        crumb="Services"
        photo={photos.csphAteliers}
        title="Six pôles d'expertise, un même objectif : votre performance"
        lead="Conseil, technologie, information et formation : six pôles complémentaires pour accompagner les entreprises et les institutions, du diagnostic au déploiement."
      />

      <Section eyebrow="Nos pôles" title="Du diagnostic au déploiement">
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

      <Section eyebrow="Questions fréquentes" title="Réponses à vos questions" variant="alt">
        <Faq />
      </Section>

      <CtaBand />
    </>
  )
}
