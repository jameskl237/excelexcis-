import cesLogo from '../../../../assets/images/institutions/ces.png'
import csphLogo from '../../../../assets/images/institutions/csph.png'
import { references } from '../../../../data/company'
import { Link } from 'react-router-dom'
import { CountUp } from '../../../../components/CountUp/CountUp'
import styles from './Trust.module.css'

interface Institution {
  name: string
  detail: string
  logo?: string
  wordmark?: string
}

const institutions: Institution[] = [
  {
    name: 'Conseil Constitutionnel',
    detail: "Initiation à l'archivage",
    wordmark: 'Conseil\nConstitutionnel',
  },
  {
    name: 'Conseil Économique et Social',
    detail: 'Cadres & techniciens',
    logo: cesLogo,
  },
  {
    name: 'CSPH',
    detail: 'Performance organisationnelle & IA',
    logo: csphLogo,
  },
]

const featured = new Set(['Conseil constitutionnel', 'Conseil économique et social', 'CSPH'])
const otherReferences = references.filter((r) => !featured.has(r))

// La case « Nos réalisations » complète la dernière ligne du mur (6, 4, 3 ou 2 colonnes selon l'écran)
const fill = (cols: number) => cols - (otherReferences.length % cols)
const fillVars = { '--r6': fill(6), '--r4': fill(4), '--r3': fill(3), '--r2': fill(2) } as React.CSSProperties

const stats = [
  { value: '16 ans', label: "d'expérience en archivage pour notre archiviste principale" },
  { value: '120+', label: 'professionnels formés en 2026' },
  { value: '6', label: "pôles d'expertise" },
]

export function Trust() {
  return (
    <section className={styles.trust}>
      <div className={styles.inner}>
        <p className={styles.label} data-reveal>Ils nous font confiance</p>

        <div className={styles.institutions}>
          {institutions.map((inst, i) => (
            <div
              key={inst.name}
              className={styles.institution}
              data-reveal
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className={styles.chip}>
                {inst.logo ? (
                  <img src={inst.logo} alt={inst.name} className={styles.logo} loading="lazy" />
                ) : (
                  <span className={styles.wordmark}>{inst.wordmark}</span>
                )}
              </div>
              <span className={styles.instDetail}>{inst.detail}</span>
            </div>
          ))}
        </div>

        <ul className={styles.refs} data-reveal aria-label="Autres références">
          {otherReferences.map((r) => (
            <li key={r} className={styles.ref}>{r}</li>
          ))}
          <li className={`${styles.ref} ${styles.refMore}`} style={fillVars}>
            <Link to="/memories">Nos réalisations →</Link>
          </li>
        </ul>

        <div className={styles.stats}>
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={styles.stat}
              data-reveal
              style={{ transitionDelay: `${0.24 + i * 0.08}s` }}
            >
              <span className={styles.statValue}><CountUp value={s.value} /></span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
