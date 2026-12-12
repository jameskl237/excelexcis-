import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import type { Photo } from '../../data/photos'
import styles from './Section.module.css'

interface SectionProps {
  id?: string
  children: ReactNode
  className?: string
  eyebrow?: string
  title?: string
  subtitle?: string
  variant?: 'default' | 'alt' | 'glass'
  /** Photo d'arrière-plan voilée de bleu marine (remplace le fond clair) */
  photo?: Photo
}

export function Section({ id, children, className, eyebrow, title, subtitle, variant = 'default', photo }: SectionProps) {
  return (
    <section id={id} className={cn(styles.section, photo ? styles.photoSection : styles[variant], className)}>
      {photo && (
        <div
          className={styles.photo}
          style={{ backgroundImage: `url(${photo.src})`, backgroundPosition: photo.position ?? 'center' }}
          aria-hidden="true"
        />
      )}
      <div className={styles.inner}>
        {eyebrow && (
          <p className={cn(styles.eyebrow, 'rv')}>
            <span className={styles.eyebrowDash} />
            {eyebrow}
          </p>
        )}
        {title && <h2 className={cn(styles.title, 'rv')}>{title}</h2>}
        {subtitle && <p className={cn(styles.subtitle, 'rv', 'rv-d1')}>{subtitle}</p>}
        {children}
      </div>
    </section>
  )
}
