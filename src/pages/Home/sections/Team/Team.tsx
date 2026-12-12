import { Section } from '../../../../components/Section/Section'
import { Card } from '../../../../components/Card/Card'
import { team } from '../../../../data/team'
import styles from './Team.module.css'

const poleClass: Record<string, string> = {
  Technologie: '',
  Archives: styles.archives,
  Processus: styles.process,
}

export function Team() {
  return (
    <Section
      id="team"
      eyebrow="L'équipe"
      title="Des profils complémentaires"
      subtitle="Ingénieurs, archivistes assermentées et spécialistes des processus réunis autour d'une même exigence"
    >
      <div className={styles.grid}>
        {team.map((m, i) => (
          <div key={m.id} data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
            <Card variant="glass" className={styles.memberCard}>
              <div className={`${styles.monogram} ${poleClass[m.pole]}`} aria-hidden="true">
                <span>{m.initials}</span>
              </div>
              <span className={`${styles.pole} ${poleClass[m.pole]}`}>{m.pole}</span>
              <h3 className={styles.name}>{m.name}</h3>
              <p className={styles.role}>{m.role}</p>
              <p className={styles.proof}>{m.proof}</p>
              {m.linkedin && (
                <a className={styles.linkedin} href={m.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              )}
            </Card>
          </div>
        ))}
      </div>
    </Section>
  )
}
