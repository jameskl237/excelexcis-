import { Section } from '../../../../components/Section/Section'
import { PoleCards } from '../../../../components/PoleCards/PoleCards'

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Nos expertises"
      title="Six pôles, un même objectif : votre performance"
      subtitle="La digitalisation au cœur de votre organisation : une IA locale reliée à vos métiers, complétée par le conseil, les logiciels, les archives, la communication et la formation."
      variant="alt"
    >
      <PoleCards />
    </Section>
  )
}
