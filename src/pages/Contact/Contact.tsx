import { Seo } from '../../components/Seo'
import { seoFor } from '../../data/seo'
import { Section } from '../../components/Section/Section'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { photos } from '../../data/photos'
import { ProjectForm } from '../../components/ProjectForm/ProjectForm'
import { ContactInfo } from '../../components/ContactInfo/ContactInfo'
import styles from './Contact.module.css'

export function Contact() {
  return (
    <>
      <Seo {...seoFor('/contact')} />
      <PageHeader
        crumb="Contact"
        photo={photos.csphSalle}
        title="Parlons de votre projet"
        lead="Diagnostic, réalisation, accompagnement ou formation : décrivez votre besoin, nous revenons vers vous avec une proposition claire."
      />
      <Section>
        <div id="formulaire" className={styles.columns}>
          <div className={styles.form} data-reveal>
            <ProjectForm />
          </div>
          <div data-reveal style={{ transitionDelay: '0.15s' }}>
            <ContactInfo />
          </div>
        </div>
      </Section>
    </>
  )
}
