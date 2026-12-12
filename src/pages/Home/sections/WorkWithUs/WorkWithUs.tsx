import { Section } from '../../../../components/Section/Section'
import { WaysOfWorking } from '../../../../components/WaysOfWorking/WaysOfWorking'
import { photos } from '../../../../data/photos'

export function WorkWithUs() {
  return (
    <Section
      id="travailler-ensemble"
      eyebrow="Construire votre projet"
      title="Quatre façons de travailler ensemble"
      subtitle="Au Cameroun, en Afrique et à l'international, sur site et à distance."
      photo={photos.cesTravaux}
    >
      <WaysOfWorking />
    </Section>
  )
}
