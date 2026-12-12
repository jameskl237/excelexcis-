import { Helmet } from 'react-helmet-async'
import styles from './Faq.module.css'

export interface FaqItem {
  q: string
  a: string
}

// Réponses fondées sur l'offre de services officielle
export const faqItems: FaqItem[] = [
  {
    q: "Qu'est-ce qu'une « IA locale » ?",
    a: "Une intelligence artificielle installée sur un serveur dans votre entreprise, et non sur un service en ligne public. Elle s'appuie sur une base de connaissances construite à partir de vos procédures, règles et documents, pour retrouver l'information, expliquer les étapes d'un travail et automatiser les tâches définies avec vous.",
  },
  {
    q: 'Nos données sortent-elles de l’entreprise ?',
    a: "L'environnement IA est installé sur un serveur local dimensionné pour vous. Nous organisons les accès, les droits de chaque service et les sauvegardes ; les actions sensibles suivent les validations et habilitations définies avec vous.",
  },
  {
    q: 'Par où commencer ?',
    a: "Par un diagnostic : nous analysons vos processus, vos usages numériques et la circulation de l'information, puis nous vous remettons une feuille de route priorisée. Vous décidez ensuite des chantiers à lancer.",
  },
  {
    q: 'Comment se passe un projet avec vous ?',
    a: "Chaque proposition précise le périmètre, les responsabilités, les délais, les livrables et les conditions financières. Le projet suit des étapes avec réception, puis nous pouvons assurer le suivi, la maintenance et l'évolution des outils.",
  },
  {
    q: 'Intervenez-vous en dehors de Yaoundé ?',
    a: 'Oui : au Cameroun, en Afrique et à l’international, sur site et à distance.',
  },
  {
    q: 'Vos formations sont-elles sur mesure ?',
    a: "Oui. Elles se déroulent en intra ou en interentreprises, en présentiel, à distance ou en hybride, avec diagnostic, cas pratiques, évaluation et suivi. Nous construisons aussi des programmes pour des secteurs précis (institutions pétrolières, administrations sportives, services administratifs).",
  },
]

/** Questions fréquentes (accordéon accessible) + données structurées pour Google. */
export function Faq({ items = faqItems }: { items?: FaqItem[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  }
  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <div className={styles.list}>
        {items.map((it, i) => (
          <details key={it.q} className={styles.item} data-reveal style={{ transitionDelay: `${i * 0.05}s` }}>
            <summary className={styles.q}>
              {it.q}
              <span className={styles.plus} aria-hidden="true" />
            </summary>
            <p className={styles.a}>{it.a}</p>
          </details>
        ))}
      </div>
    </>
  )
}
