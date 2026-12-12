import { Link } from 'react-router-dom'
import { Seo } from '../../components/Seo'
import { seoFor } from '../../data/seo'
import { Section } from '../../components/Section/Section'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { photos } from '../../data/photos'
import { Card } from '../../components/Card/Card'
import { formations } from '../../data/memories'
import type { Formation } from '../../data/memories'
import styles from './Memories.module.css'

function FormationCard({ formation, index }: { formation: Formation; index: number }) {
  const cover = formation.images[0]

  const body = (
    <>
      <div className={styles.imageWrap}>
        {cover ? (
          <img className={styles.image} src={cover} alt={formation.title} loading="lazy" />
        ) : (
          <div className={styles.placeholder} />
        )}
      </div>
      <h3 className={styles.cardTitle}>{formation.title}</h3>
    </>
  )

  return (
    <div data-reveal style={{ transitionDelay: `${index * 0.08}s` }}>
      {formation.clickable ? (
        <Card variant="glass" className={styles.imageCard}>
          <Link to={`/memories/${formation.slug}`} className={styles.link}>
            {body}
          </Link>
        </Card>
      ) : (
        <Card variant="glass" className={styles.imageCard}>
          {body}
        </Card>
      )}
    </div>
  )
}

export function Memories() {
  return (
    <>
      <Seo {...seoFor('/memories')} />
      <PageHeader
        crumb="Réalisations"
        photo={photos.cesCadresGroupe}
        title="Nos réalisations"
        lead="Nos séminaires et interventions passés, en images."
      />
      <Section>
        <div className={styles.grid}>
          {formations.map((formation, i) => (
            <FormationCard key={formation.slug} formation={formation} index={i} />
          ))}
        </div>
      </Section>
    </>
  )
}
