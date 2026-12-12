import { Link } from 'react-router-dom'
import { Logo } from '../Logo/Logo'
import { services } from '../../data/services'
import { products } from '../../data/products'
import { company } from '../../data/company'
import styles from './Footer.module.css'

const navColumns = [
  {
    title: 'Services',
    links: services.map((s) => ({ label: s.title, to: `/services/${s.slug}` })),
  },
  {
    title: 'Entreprise',
    links: [
      { label: 'À propos', to: '/about' },
      { label: 'Nos solutions', to: '/services#solutions' },
      { label: 'Nos formations', to: '/formations' },
      { label: 'Réalisations', to: '/memories' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <Link to="/" className={styles.logo} aria-label="Excelcis Group — accueil">
              <Logo size="lg" />
            </Link>
            <p className={styles.motto}>Organiser. Digitaliser. Progresser.</p>
            <p className={styles.tagline}>
              IA locale, conseil, logiciels, archives, communication digitale et formation pour les
              entreprises et les institutions.
            </p>
          </div>

          {navColumns.map((col) => (
            <nav key={col.title} className={styles.navCol}>
              <h3 className={styles.colTitle}>{col.title}</h3>
              <ul className={styles.list}>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className={styles.link}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className={styles.navCol}>
            <h3 className={styles.colTitle}>Contact</h3>
            <ul className={styles.list}>
              <li>
                <a href={`mailto:${company.email}`} className={styles.link}>{company.email}</a>
              </li>
              {company.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className={styles.link}>{p.label}</a>
                </li>
              ))}
              <li className={styles.plain}>{company.city}</li>
            </ul>
            <h3 className={styles.colTitle} style={{ marginTop: 24 }}>Nos solutions</h3>
            <ul className={styles.list}>
              {products.filter((p) => p.url).map((p) => (
                <li key={p.slug}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className={styles.link}>{p.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} Excelcis Group. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
