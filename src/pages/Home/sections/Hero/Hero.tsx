import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Button } from '../../../../components/Button/Button'
import { services } from '../../../../data/services'
import { formations } from '../../../../data/memories'
import styles from './Hero.module.css'

// Photos de nos interventions en arrière-plan (diaporama)
const slides = formations.flatMap((f) => f.images).slice(0, 10)

export function Hero() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (slides.length < 2) return
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), 4500)
    return () => clearInterval(id)
  }, [])

  return (
    <section className={styles.hero}>
      {slides[0] && (
        <Helmet>
          <link rel="preload" as="image" href={slides[0]} />
        </Helmet>
      )}
      <div className={styles.bg} aria-hidden="true">
        {slides.map((src, i) => {
          // Seules la photo affichée, la précédente (fondu) et la suivante sont chargées
          const n = slides.length
          const near = i === active || i === (active + 1) % n || i === (active - 1 + n) % n
          return (
            <div
              key={src}
              className={`${styles.slide} ${i === active ? styles.slideActive : ''}`}
              style={near ? { backgroundImage: `url(${src})` } : undefined}
            />
          )
        })}
        <div className={styles.scrim} />
        <div className={styles.grid} />
      </div>

      <div className={styles.inner}>
        <div className={styles.badge}>Conseil · Technologie · Information · Formation</div>

        <h1 className={`${styles.title} rv`}>
          Organiser. <span className={styles.brand}>Digitaliser.</span> Progresser.
        </h1>

        <p className={`${styles.description} rv rv-d1`}>
          Excelcis Group déploie dans votre entreprise une <strong>IA locale</strong> reliée à vos procédures,
          documents et outils métiers. Conseil, logiciels, archives, communication et formation complètent
          cet accompagnement.
        </p>

        <div className={`${styles.actions} rv rv-d2`}>
          <Button as="link" to="/contact?service=diagnostic" variant="primary" size="lg">
            Demander un diagnostic
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          </Button>
          <Button as="link" to="/services" variant="secondary" size="lg" className={styles.secondaryBtn}>
            Découvrir nos services
          </Button>
        </div>

        <nav className={`${styles.poles} rv rv-d2`} aria-label="Nos pôles">
          {services.map((s) => (
            <Link key={s.slug} to={`/services/${s.slug}`} className={styles.pole}>
              <span className={styles.poleNum}>{s.number}</span>
              {s.title}
            </Link>
          ))}
        </nav>
      </div>

      <div className={styles.cue}>
        <span>Découvrir</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
      </div>
    </section>
  )
}
