import { Button } from '../Button/Button'
import { company } from '../../data/company'
import { photos } from '../../data/photos'
import type { Photo } from '../../data/photos'
import styles from './CtaBand.module.css'

interface CtaBandProps {
  title?: string
  text?: string
  service?: string
  photo?: Photo
}

/** Bandeau d'appel à l'action « Parlons de votre projet ». */
export function CtaBand({
  title = 'Parlons de votre projet',
  text = 'Un diagnostic, un projet, une formation : décrivez-nous votre situation, nous revenons vers vous avec une proposition claire.',
  service,
  photo = photos.csphGroupe,
}: CtaBandProps) {
  return (
    <section className={styles.band}>
      <div className={styles.inner} data-reveal>
        <div
          className={styles.photo}
          style={{ backgroundImage: `url(${photo.src})`, backgroundPosition: photo.position ?? 'center' }}
          aria-hidden="true"
        />
        <div>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.text}>{text}</p>
        </div>
        <div className={styles.actions}>
          <Button as="link" to={service ? `/contact?service=${service}#formulaire` : '/contact#formulaire'} variant="primary" size="lg">
            Demander un devis
          </Button>
          <Button as="a" href={`tel:${company.phones[0].tel}`} variant="outline" size="lg">
            {company.phones[0].label}
          </Button>
        </div>
      </div>
    </section>
  )
}
