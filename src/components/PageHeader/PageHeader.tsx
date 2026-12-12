import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Photo } from '../../data/photos'
import styles from './PageHeader.module.css'

interface PageHeaderProps {
  /** Libellé du fil d'Ariane (après « Accueil ») */
  crumb: string
  title: string
  lead?: string
  /** Photo d'arrière-plan, voilée de bleu marine */
  photo?: Photo
  children?: ReactNode
}

/** Bandeau de titre des pages intérieures : bleu marine, titre h1, fil d'Ariane. */
export function PageHeader({ crumb, title, lead, photo, children }: PageHeaderProps) {
  return (
    <header className={`${styles.header} ${photo ? styles.withPhoto : ''}`}>
      {photo && (
        <div
          className={styles.photo}
          style={{ backgroundImage: `url(${photo.src})`, backgroundPosition: photo.position ?? 'center' }}
          aria-hidden="true"
        />
      )}
      <div className={styles.inner}>
        <nav className={styles.crumbs} aria-label="Fil d'Ariane">
          <Link to="/">Accueil</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        <h1 className={`${styles.title} rv`}>{title}</h1>
        {lead && <p className={`${styles.lead} rv rv-d1`}>{lead}</p>}
        {children && <div className={`${styles.actions} rv rv-d2`}>{children}</div>}
      </div>
    </header>
  )
}
