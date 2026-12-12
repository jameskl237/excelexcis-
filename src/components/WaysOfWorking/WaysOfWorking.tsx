import { waysOfWorking, sectors } from '../../data/company'
import styles from './WaysOfWorking.module.css'

/** « Quatre façons de travailler ensemble » + secteurs accompagnés. */
export function WaysOfWorking() {
  return (
    <>
      <div className={styles.steps}>
        {waysOfWorking.map((w, i) => (
          <div key={w.title} className={styles.step} data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
            <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
            <h3 className={styles.title}>{w.title}</h3>
            <p className={styles.text}>{w.text}</p>
          </div>
        ))}
      </div>
      <p className={styles.note} data-reveal>
        Chaque proposition précise le périmètre, les responsabilités, les délais, les livrables et les conditions
        financières.
      </p>
      <div className={styles.sectors} data-reveal>
        <span className={styles.sectorsLabel}>Nous accompagnons</span>
        {sectors.map((s) => (
          <span key={s} className={styles.sector}>{s}</span>
        ))}
      </div>
    </>
  )
}
