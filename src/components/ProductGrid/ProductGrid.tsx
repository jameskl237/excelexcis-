import { Link } from 'react-router-dom'
import { products, type Product } from '../../data/products'
import { PoleIcon } from '../PoleIcon'
import styles from './ProductGrid.module.css'

function ProductCard({ p }: { p: Product }) {
  // Filet supérieur aux couleurs du logiciel
  const brand = { '--brand': p.color } as React.CSSProperties
  const inner = (
    <>
      <div className={styles.head}>
        {p.logo ? (
          <img className={styles.logo} src={p.logo} alt={`Logo ${p.name}`} width={46} height={46} loading="lazy" />
        ) : (
          <span className={styles.icon}><PoleIcon name={p.icon} /></span>
        )}
        <div>
          <h3 className={styles.name}>{p.name}</h3>
          <p className={styles.tagline}>{p.tagline}</p>
        </div>
      </div>
      <p className={styles.desc}>{p.description}</p>
      <ul className={styles.features}>
        {p.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <span className={styles.cta}>
        {p.url ? p.domain : 'Démonstration sur demande'}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {p.url
            ? <><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></>
            : <><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></>}
        </svg>
      </span>
    </>
  )
  return p.url ? (
    <a className={styles.card} style={brand} href={p.url} target="_blank" rel="noopener noreferrer">{inner}</a>
  ) : (
    <Link className={styles.card} style={brand} to={`/contact?service=${p.slug}#formulaire`}>{inner}</Link>
  )
}

/** Solutions Excelcis ; `only` limite à certaines (pages des pôles). */
export function ProductGrid({ only, exclude }: { only?: string[]; exclude?: string[] }) {
  const list = products.filter((p) => (!only || only.includes(p.slug)) && !exclude?.includes(p.slug))
  return (
    <div className={styles.grid}>
      {list.map((p, i) => (
        <div key={p.slug} data-reveal style={{ transitionDelay: `${i * 0.07}s` }}>
          <ProductCard p={p} />
        </div>
      ))}
    </div>
  )
}
