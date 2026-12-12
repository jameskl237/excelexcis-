import { company } from '../../data/company'
import styles from './ContactInfo.module.css'

/** Bloc « Nos coordonnées » (accueil et page Contact). */
export function ContactInfo() {
  return (
    <div className={styles.info}>
      <h3 className={styles.title}>Nos coordonnées</h3>
      <a className={styles.line} href={`mailto:${company.email}`}>{company.email}</a>
      {company.phones.map((p) => (
        <a key={p.tel} className={styles.line} href={`tel:${p.tel}`}>{p.label}</a>
      ))}
      <p className={styles.line}>{company.city}</p>
      <p className={styles.zone}>{company.zone}</p>
    </div>
  )
}
