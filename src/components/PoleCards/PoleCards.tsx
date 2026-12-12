import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import { PoleIcon } from '../PoleIcon'
import styles from './PoleCards.module.css'

/** Les 6 pôles, chacun menant à sa page détaillée. */
export function PoleCards() {
  return (
    <div className={styles.grid}>
      {services.map((s, i) => (
        <div key={s.slug} data-reveal style={{ transitionDelay: `${i * 0.07}s` }} className={s.highlight ? styles.wide : undefined}>
          <Link to={`/services/${s.slug}`} className={`${styles.card} ${s.highlight ? styles.highlight : ''}`}>
            <div className={styles.top}>
              <span className={styles.icon}><PoleIcon name={s.icon} /></span>
              <span className={styles.number}>{s.number}</span>
            </div>
            {s.highlight && <span className={styles.flag}>Notre offre de digitalisation</span>}
            <h3 className={styles.title}>{s.title}</h3>
            <p className={styles.short}>{s.short}</p>
            <p className={styles.summary}>{s.summary}</p>
            {s.highlight && s.blocks.length > 1 && (
              <dl className={styles.uses}>
                {s.blocks.slice(1).map((b) => (
                  <div key={b.title} className={styles.use}>
                    <dt>{b.title}</dt>
                    <dd>{b.items.join(' · ')}</dd>
                  </div>
                ))}
              </dl>
            )}
            <span className={styles.more}>
              En savoir plus
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </span>
          </Link>
        </div>
      ))}
    </div>
  )
}
