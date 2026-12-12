import { Seo } from '../../components/Seo'
import { seoFor } from '../../data/seo'
import { Hero } from './sections/Hero/Hero'
import { Trust } from './sections/Trust/Trust'
import { Services } from './sections/Services/Services'
import { Archif } from './sections/Archif/Archif'
import { Products } from './sections/Products/Products'
import { Portfolio } from './sections/Portfolio/Portfolio'
import { WorkWithUs } from './sections/WorkWithUs/WorkWithUs'
import { Team } from './sections/Team/Team'
import { Contact } from './sections/Contact/Contact'
import { WhyUs } from './sections/WhyUs/WhyUs'
import { Section } from '../../components/Section/Section'
import { Faq } from '../../components/Faq/Faq'

export function Home() {
  return (
    <>
      <Seo {...seoFor('/')} />
      <Hero />
      <Trust />
      <Services />
      <WhyUs />
      <Archif />
      <Products />
      <Portfolio />
      <WorkWithUs />
      <Team />
      <Section id="faq" eyebrow="Questions fréquentes" title="Vous vous demandez peut-être…" variant="alt">
        <Faq />
      </Section>
      <Contact />
    </>
  )
}
