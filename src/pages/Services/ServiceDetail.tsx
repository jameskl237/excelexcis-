import { Helmet } from 'react-helmet-async'
import { Link, Navigate, useParams } from 'react-router-dom'
import { getServiceBySlug, services } from '../../data/services'
import { Button } from '../../components/Button/Button'
import { polePhotos } from '../../data/photos'
import { PoleIcon } from '../../components/PoleIcon'
import { ProductGrid } from '../../components/ProductGrid/ProductGrid'
import { CtaBand } from '../../components/CtaBand/CtaBand'
import { Seo, SITE_URL } from '../../components/Seo'
import { seoFor } from '../../data/seo'
import styles from './ServiceDetail.module.css'

export function ServiceDetail() {
  const { slug = '' } = useParams()
  const service = getServiceBySlug(slug)
  if (!service) return <Navigate to="/services" replace />

  const index = services.findIndex((s) => s.slug === service.slug)
  const next = services[(index + 1) % services.length]

  return (
    <>
      <Seo {...seoFor(`/services/${service.slug}`)} />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: service.title,
              description: service.summary,
              serviceType: service.title,
              provider: { '@type': 'ProfessionalService', '@id': `${SITE_URL}/#organization`, name: 'Excelcis Group', url: `${SITE_URL}/` },
              areaServed: ['Cameroun', 'Afrique', 'International'],
              url: `${SITE_URL}/services/${service.slug}`,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
                { '@type': 'ListItem', position: 3, name: service.title, item: `${SITE_URL}/services/${service.slug}` },
              ],
            },
          ],
        })}</script>
      </Helmet>

      <section className={styles.hero}>
        {polePhotos[service.slug] && (
          <div
            className={styles.heroPhoto}
            style={{
              backgroundImage: `url(${polePhotos[service.slug].src})`,
              backgroundPosition: polePhotos[service.slug].position ?? 'center',
            }}
            aria-hidden="true"
          />
        )}
        <div className={styles.inner}>
          <Link to="/services" className={styles.back}>← Tous nos services</Link>
          <div className={styles.heading}>
            <span className={styles.icon}><PoleIcon name={service.icon} /></span>
            <span className={styles.number}>Pôle {service.number} / 06</span>
          </div>
          <h1 className={`${styles.title} rv`}>{service.title}</h1>
          <p className={`${styles.short} rv rv-d1`}>{service.short}</p>
          <p className={`${styles.intro} rv rv-d1`}>{service.intro}</p>
          <div className={`${styles.actions} rv rv-d2`}>
            <Button as="link" to={`/contact?service=${service.slug}#formulaire`} variant="primary" size="lg">
              Demander un devis
            </Button>
            <Button as="link" to="/contact?service=diagnostic#formulaire" variant="outline" size="lg">
              Demander un diagnostic
            </Button>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.inner}>
          <div className={styles.blocks}>
            {service.blocks.map((b, i) => (
              <div key={b.title} className={styles.block} data-reveal style={{ transitionDelay: `${i * 0.07}s` }}>
                <h2 className={styles.blockTitle}>{b.title}</h2>
                <ul className={styles.list}>
                  {b.items.map((it) => (
                    <li key={it}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className={styles.outcome} data-reveal>
            <h2 className={styles.outcomeTitle}>{service.outcomeTitle}</h2>
            <p className={styles.outcomeText}>{service.outcome}</p>
          </div>

          {service.slug === 'formation' && (
            <Link to="/academie" className={styles.academie} data-reveal>
              <span className={styles.academieTag}>Académie Excelcis Group · formation en ligne</span>
              <strong>Le Bureau Augmenté : l'IA au service de la journée de bureau</strong>
              <span>10 leçons en document, des séances avec un formateur, la première leçon offerte, et un pack entreprise en présentiel pour vos équipes.</span>
              <span className={styles.academieGo}>Découvrir l'Académie →</span>
            </Link>
          )}

          {service.products && service.products.length > 0 && (
            <div className={styles.products}>
              <h2 className={styles.productsTitle} data-reveal>Solutions associées</h2>
              <ProductGrid only={service.products} />
            </div>
          )}

          <Link to={`/services/${next.slug}`} className={styles.next} data-reveal>
            <span className={styles.nextLabel}>Pôle suivant</span>
            <span className={styles.nextTitle}>{next.title} →</span>
          </Link>
        </div>
      </section>

      <CtaBand service={service.slug} />
    </>
  )
}
