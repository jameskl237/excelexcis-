import { Section } from '../../../../components/Section/Section'
import { photos } from '../../../../data/photos'
import styles from './WhyUs.module.css'

// Atouts tirés de l'offre de services officielle
const reasons = [
  {
    title: 'Vos données restent chez vous',
    text: "L'IA est installée sur un serveur local dans votre entreprise. Chaque service n'accède qu'aux informations autorisées, et les actions sensibles suivent vos validations.",
    icon: <><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
  },
  {
    title: 'Des résultats mesurés',
    text: 'Nous mesurons les gains par processus (délais, ressaisies, erreurs) avant d’élargir le déploiement. Chaque proposition précise périmètre, délais et livrables.',
    icon: <><polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" /></>,
  },
  {
    title: 'Des archivistes assermentées',
    text: 'Nos archivistes, dont notre archiviste principale forte de 16 ans d’expérience, traitent vos fonds physiques et numériques dans les règles.',
    icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 12 11 14 15 10" /></>,
  },
  {
    title: 'Sur site et à distance',
    text: 'Basés à Yaoundé, nous intervenons au Cameroun, en Afrique et à l’international, auprès des PME, institutions, ONG et organisations sportives.',
    icon: <><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>,
  },
]

export function WhyUs() {
  return (
    <Section
      id="pourquoi"
      eyebrow="Pourquoi Excelcis"
      title="Un partenaire qui s'engage sur le concret"
      subtitle="Pas de solution toute faite : nous partons de vos processus, de vos documents et de vos équipes."
    >
      <div className={styles.layout}>
        <div className={styles.grid}>
          {reasons.map((r, i) => (
            <div key={r.title} className={styles.item} data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
              <span className={styles.icon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{r.icon}</svg>
              </span>
              <h3 className={styles.title}>{r.title}</h3>
              <p className={styles.text}>{r.text}</p>
            </div>
          ))}
        </div>

        <figure className={styles.figure} data-reveal>
          <img
            src={photos.cdecIntervenant.src}
            alt="Notre formateur avec un participant au séminaire « Administration zéro papier » de la CDEC"
            loading="lazy"
            width={960}
            height={1280}
          />
          <figcaption className={styles.caption}>
            <span>Sur le terrain</span>
            Séminaire « Administration zéro papier » avec la CDEC, septembre 2026
          </figcaption>
        </figure>
      </div>
    </Section>
  )
}
