import { Link } from 'react-router-dom'
import { Seo } from '../../components/Seo'
import { seoFor } from '../../data/seo'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { Section } from '../../components/Section/Section'
import { Button } from '../../components/Button/Button'
import { photos } from '../../data/photos'
import { academieFacts, courses, formats, packEntreprise, waLink } from '../../data/academie'
import styles from './Academie.module.css'

/** Académie Excelcis Group : catalogue des formations en ligne et en présentiel. */
export function Academie() {
  return (
    <>
      <Seo {...seoFor('/academie')} />
      <PageHeader
        crumb="Académie"
        title="Apprenez les métiers du bureau moderne"
        lead="Des formations pratiques en document, en vidéo et en présentiel, conçues par un cabinet spécialisé en gouvernance documentaire, archivage, dématérialisation et outils d'IA."
        photo={photos.csphAteliers}
      >
        <Button as="a" href="#catalogue" variant="primary" size="lg" className={styles.btnWhite}>Voir les formations</Button>
        <Button as="a" href={waLink(packEntreprise.wa)} target="_blank" rel="noopener noreferrer" variant="outline" size="lg" className={styles.btnGhost}>
          Former mon équipe
        </Button>
      </PageHeader>

      <div className={styles.facts}>
        <div className={styles.factsInner}>
          {academieFacts.map((f) => (
            <div key={f.label} className={styles.fact}>
              <strong>{f.value}</strong>
              <span>{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      <Section
        id="catalogue"
        eyebrow="Catalogue"
        title="Nos formations"
        subtitle="Chaque thématique a sa page, avec son programme, ses formules et l'inscription en trois étapes par Mobile Money."
      >
        <div className={styles.courses}>
          {courses.map((c) => (
            <article key={c.number} className={`${styles.course} ${c.status === 'disponible' ? styles.courseOn : ''}`} data-reveal>
              <div className={styles.courseTop}>
                <span className={styles.courseNum}>{c.number}</span>
                <span className={c.status === 'disponible' ? styles.tagOn : styles.tag}>
                  {c.status === 'disponible' ? 'Disponible' : 'Bientôt'}
                </span>
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <p className={styles.courseMeta}>{c.meta}</p>
              {c.href ? (
                <Link to={c.href} className={styles.courseCta}>Découvrir la formation →</Link>
              ) : (
                <a href={waLink(c.notify ?? '')} target="_blank" rel="noopener noreferrer" className={styles.courseCta}>Être prévenu(e) →</a>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Formats" title="Apprenez comme vous préférez" variant="alt">
        <div className={styles.formats}>
          {formats.map((f, i) => (
            <div key={f.title} className={styles.format} data-reveal>
              <span className={styles.formatNum}>{String(i + 1).padStart(2, '0')}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className={styles.band}>
        <div className={styles.bandInner}>
          <div>
            <h2>Former toute une équipe ?</h2>
            <p>{packEntreprise.text}</p>
          </div>
          <Button as="a" href={waLink(packEntreprise.wa)} target="_blank" rel="noopener noreferrer" variant="primary" size="lg" className={styles.btnWhite}>
            Demander une proposition
          </Button>
        </div>
      </section>
    </>
  )
}
