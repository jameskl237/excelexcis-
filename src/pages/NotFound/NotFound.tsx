import { Seo } from '../../components/Seo'
import { Link } from 'react-router-dom'
import { Button } from '../../components/Button/Button'
import { services } from '../../data/services'
import styles from './NotFound.module.css'

export function NotFound() {
  return (
    <>
      <Seo title="Page introuvable — Excelcis Group" description="Cette page n'existe pas ou plus." path="/" noindex />
      <section className={styles.wrap}>
        <p className={styles.code}>404</p>
        <h1 className={styles.title}>Cette page n'existe pas (ou plus)</h1>
        <p className={styles.text}>Le lien est peut-être ancien. Voici où trouver ce que vous cherchez :</p>
        <div className={styles.actions}>
          <Button as="link" to="/" variant="primary" size="lg">Retour à l'accueil</Button>
          <Button as="link" to="/contact" variant="outline" size="lg">Nous contacter</Button>
        </div>
        <ul className={styles.links}>
          {services.map((s) => (
            <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>
          ))}
        </ul>
      </section>
    </>
  )
}
