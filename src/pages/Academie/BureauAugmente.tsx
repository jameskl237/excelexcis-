import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '../../components/Seo'
import { seoFor } from '../../data/seo'
import { PageHeader } from '../../components/PageHeader/PageHeader'
import { Section } from '../../components/Section/Section'
import { Button } from '../../components/Button/Button'
import { Faq } from '../../components/Faq/Faq'
import { photos } from '../../data/photos'
import { bureau, paiement, waLink } from '../../data/academie'
import { PoleIcon } from '../../components/PoleIcon'
import styles from './BureauAugmente.module.css'

const WA_INSCRIPTION = 'Bonjour, je souhaite m’inscrire à la formation Le Bureau Augmenté.'

/** Page de la formation « Le Bureau Augmenté » (Académie Excelcis Group). */
export function BureauAugmente() {
  const [hours, setHours] = useState(3)
  const [days, setDays] = useState(22)
  const [copied, setCopied] = useState('')
  const gained = Math.round(hours * 0.5 * days)
  const dayCount = Math.round(gained / 8)

  const copy = (value: string) => {
    const done = () => {
      setCopied(value)
      setTimeout(() => setCopied(''), 1600)
    }
    navigator.clipboard?.writeText(value).then(done, done) ?? done()
  }

  return (
    <>
      <Seo {...seoFor('/academie/le-bureau-augmente')} />
      <PageHeader
        crumb="Académie · Le Bureau Augmenté"
        title="Votre journée de bureau, deux heures plus légère"
        lead="Courriers, e-mails, comptes rendus, synthèses, Excel, PowerPoint : apprenez à confier le travail répétitif à l'intelligence artificielle, sans erreur et sans exposer vos dossiers."
        photo={photos.csphPrompt}
      >
        <Button as="a" href="#formules" variant="primary" size="lg" className={styles.btnWhite}>Je commence pour 35 000 FCFA</Button>
        <Button as="a" href="#simulateur" variant="outline" size="lg" className={styles.btnGhost}>Calculer mon temps gagné</Button>
      </PageHeader>

      <div className={styles.facts}>
        <div className={styles.factsInner}>
          {bureau.facts.map((f) => (
            <div key={f.label} className={styles.fact}><strong>{f.value}</strong><span>{f.label}</span></div>
          ))}
        </div>
      </div>

      {/* Simulateur */}
      <Section id="simulateur" eyebrow="Simulateur" title="Combien de temps allez-vous récupérer ?"
        subtitle="Indiquez le temps que vous passez chaque jour à rédiger, répondre aux e-mails, résumer et mettre en forme.">
        <div className={styles.sim}>
          <div className={styles.simInputs}>
            <label>
              <span>Temps de rédaction et de mise en forme par jour : <b>{String(hours).replace('.', ',')} h</b></span>
              <input type="range" min={0.5} max={6} step={0.5} value={hours} onChange={(e) => setHours(+e.target.value)} />
            </label>
            <label>
              <span>Jours de travail par mois : <b>{days}</b></span>
              <input type="range" min={10} max={26} step={1} value={days} onChange={(e) => setDays(+e.target.value)} />
            </label>
          </div>
          <div className={styles.simResult} aria-live="polite">
            <strong>{gained} h</strong>
            <span>récupérées chaque mois, avec une estimation prudente de 50 % de temps gagné</span>
            <em>soit environ {dayCount} {dayCount > 1 ? 'journées' : 'journée'} de travail par mois</em>
            <a href="#formules" className={styles.simCta}>Je récupère mon temps →</a>
          </div>
        </div>
      </Section>

      {/* Avant / après */}
      <Section eyebrow="Avant / après" title="La différence tient en une phrase bien posée"
        subtitle="Tout le secret est dans la manière de demander. C'est exactement ce que la formation vous apprend, leçon après leçon." variant="alt">
        <div className={styles.compare}>
          <div className={styles.before}>
            <p className={styles.compareLabel}>Avant la formation</p>
            <blockquote>« {bureau.before.prompt} »</blockquote>
            <ul>{bureau.before.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <div className={styles.after}>
            <p className={styles.compareLabel}>Après la formation</p>
            <blockquote>« {bureau.after.prompt} »</blockquote>
            <ul>{bureau.after.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        </div>
      </Section>

      {/* Programme */}
      <Section id="programme" eyebrow="Le programme" title="15 leçons, de la première demande au gain mesuré"
        subtitle="L'accès individuel comprend 10 leçons. Le pack entreprise couvre les 15 leçons, dont 5 réservées aux entreprises. Chaque leçon part d'une situation réelle dans une administration ou une entreprise camerounaise, avec une demande prête à copier et un exercice sur vos propres dossiers.">
        <div className={styles.program}>
          {bureau.steps.map((s, i) => (
            <div key={s.title} className={styles.step}>
              <p className={styles.stepLabel}>Étape {i + 1}</p>
              <h3>{s.title}</h3>
              <ol>
                {s.lessons.map(([n, t, tag]) => (
                  <li key={n}><span className={styles.lessonNum}>{n}</span>{t}{tag && <em className={styles.lessonTag}>{tag}</em>}</li>
                ))}
              </ol>
            </div>
          ))}
        </div>
        <ul className={styles.bonus}>{bureau.bonus.map((b) => <li key={b}>{b}</li>)}</ul>
      </Section>

      {/* Pour qui */}
      <Section eyebrow="Pour qui" title="Pensée pour ceux qui font tourner les bureaux" variant="alt">
        <div className={styles.audiences}>
          {bureau.audiences.map((a) => (
            <div key={a.title} className={styles.audience}><h3>{a.title}</h3><p>{a.text}</p></div>
          ))}
        </div>
      </Section>

      {/* Pour les entreprises */}
      <section className={styles.team}>
        <div className={styles.teamInner}>
          <div className={styles.teamText}>
            <p className={styles.teamKicker}>Pour les entreprises</p>
            <h2>{bureau.equipe.title}</h2>
            <p>{bureau.equipe.text}</p>
          </div>
          <div className={styles.teamOffers}>
            {bureau.equipe.offers.map((o) => (
              <div key={o.name} className={styles.teamOffer}>
                <div className={styles.teamOfferHead}><strong>{o.name}</strong><span>{o.price}</span></div>
                <p>{o.detail}</p>
              </div>
            ))}
            <Button as="a" href={waLink(bureau.equipe.wa)} target="_blank" rel="noopener noreferrer" variant="primary" size="lg" className={styles.btnWhite}>
              Demander une proposition pour mon équipe
            </Button>
          </div>
        </div>
      </section>

      {/* Leçon 1 offerte, à lire sur la page */}
      <Section id="lecon-1" eyebrow="Leçon 1 offerte" title="Lisez la première leçon, ici et maintenant"
        subtitle="Voici la leçon 1 telle qu'elle figure dans le support de formation : jugez par vous-même la méthode et le niveau de détail.">
        <article className={styles.lesson}>
          <header className={styles.lessonHead}>
            <span>Leçon 1 / 10</span>
            <h3>{bureau.lesson1.title}</h3>
          </header>
          <div className={styles.lessonBody}>
            <div className={styles.lessonMain}>
              <h4>Objectifs de la leçon</h4>
              <ul className={styles.lessonList}>{bureau.lesson1.objectives.map((o) => <li key={o}>{o}</li>)}</ul>

              <h4>Ce qu'est un assistant d'IA</h4>
              {bureau.lesson1.intro.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}

              <h4>Les principaux outils</h4>
              <ul className={styles.lessonList}>{bureau.lesson1.tools.map((t) => <li key={t}>{t}</li>)}</ul>

              <div className={styles.lessonCols}>
                <div>
                  <h4 className={styles.goodTitle}>Ce que l'IA fait bien</h4>
                  <ul className={styles.goodList}>{bureau.lesson1.good.map((g) => <li key={g}>{g}</li>)}</ul>
                </div>
                <div>
                  <h4 className={styles.badTitle}>Ce que l'IA fait mal</h4>
                  <ul className={styles.badList}>{bureau.lesson1.bad.map((b) => <li key={b}>{b}</li>)}</ul>
                </div>
              </div>
            </div>

            <aside className={styles.lessonSide}>
              <div className={styles.lessonCase}>
                <p className={styles.lessonLabel}>Situation de travail</p>
                <h4>La première semaine de Mme Ngono</h4>
                <p>{bureau.lesson1.situation}</p>
              </div>
              <div className={styles.lessonPrompt}>
                <p className={styles.lessonLabel}>Demande prête à copier</p>
                <blockquote>{bureau.lesson1.prompt}</blockquote>
                <button type="button" onClick={() => copy(bureau.lesson1.prompt)}>
                  {copied === bureau.lesson1.prompt ? 'Demande copiée ✓' : 'Copier la demande'}
                </button>
              </div>
              <div className={styles.lessonBox}>
                <p className={styles.lessonLabel}>Exercice pratique</p>
                <ol>{bureau.lesson1.exercise.map((e) => <li key={e}>{e}</li>)}</ol>
              </div>
              <div className={styles.lessonBox}>
                <p className={styles.lessonLabel}>À retenir</p>
                <ul className={styles.lessonList}>{bureau.lesson1.remember.map((r) => <li key={r}>{r}</li>)}</ul>
              </div>
            </aside>
          </div>
          <footer className={styles.lessonFoot}>
            <span>La suite : bien formuler sa demande, rédiger courriers et comptes rendus, répondre aux e-mails, Excel, PowerPoint… 9 leçons, un test final et 5 modèles.</span>
            <Button as="a" href="#formules" variant="primary" size="md">Recevoir les 10 leçons</Button>
          </footer>
        </article>
      </Section>

      {/* Formules */}
      <Section id="formules" eyebrow="Formules" title="Choisissez votre formule"
        subtitle="En document, avec un formateur, pour votre service ou pour toute votre entreprise." variant="alt">
        <div className={styles.plans}>
          {bureau.formules.map((f) => (
            <article key={f.name} className={`${styles.plan} ${f.main ? styles.planMain : ''}`}>
              <p className={styles.planFlag}>{f.flag}</p>
              <h3>{f.name}</h3>
              <p className={styles.planPrice}><strong>{f.price}</strong> {f.unit}</p>
              <ul>{f.items.map((it) => <li key={it}>{it}</li>)}</ul>
              {f.note && <p className={styles.planNote}>{f.note}</p>}
              <Button as="a" href={waLink(f.wa)} target="_blank" rel="noopener noreferrer" variant={f.main ? 'primary' : 'outline'} size="md" className={styles.planCta}>
                {f.cta}
              </Button>
            </article>
          ))}
        </div>
      </Section>

      {/* Inscription */}
      <Section id="inscription" eyebrow="Inscription" title="Inscrit en 3 étapes, depuis votre téléphone">
        <ol className={styles.signup}>
          <li>
            <span className={styles.signupNum}>1</span>
            <h3>Payez par Mobile Money</h3>
            <p>Envoyez le montant de votre formule sur l'un de ces numéros :</p>
            {[paiement.orange, paiement.mtn].map((m) => (
              <div key={m.label} className={styles.momo}>
                <span>{m.label}</span><b>{m.number}</b>
                <button type="button" onClick={() => copy(m.raw)}>{copied === m.raw ? 'Copié ✓' : 'Copier'}</button>
              </div>
            ))}
          </li>
          <li>
            <span className={styles.signupNum}>2</span>
            <h3>Envoyez la capture</h3>
            <p>Transmettez la capture de la transaction par WhatsApp au {paiement.whatsapp}, avec votre nom et la formule choisie.</p>
            <Button as="a" href={waLink(WA_INSCRIPTION)} target="_blank" rel="noopener noreferrer" variant="outline" size="md">Ouvrir WhatsApp</Button>
          </li>
          <li>
            <span className={styles.signupNum}>3</span>
            <h3>Recevez votre formation</h3>
            <p>Vous recevez la formation complète en Word et PDF par WhatsApp ou par e-mail, et vous commencez aussitôt. Avec la formule accompagnée, vous recevez aussi le calendrier des séances avec le formateur.</p>
          </li>
        </ol>
      </Section>

      {/* Qui vous forme */}
      <Section eyebrow="Qui vous forme" title="Un cabinet de terrain, pas une plateforme anonyme" variant="alt">
        <div className={styles.who}>
          <figure>
            <img src={photos.csphAteliers.src} alt="Atelier pratique sur les outils d'IA lors du séminaire de la CSPH à Kribi" loading="lazy" />
            <figcaption>Atelier « Optimisation des performances avec les outils de l'IA », CSPH, Kribi, avril 2026</figcaption>
          </figure>
          <div>
            <p>Excelcis Group accompagne institutions, ministères, sociétés et entreprises d'État dans la gouvernance documentaire, l'archivage, la dématérialisation et l'usage des outils d'IA.</p>
            <p>Plus de 120 professionnels formés en 2026. Cette formation reprend l'atelier « Optimisation des performances avec les outils de l'IA », le plus demandé du cabinet en 2026, adapté pour être suivi en ligne, à votre rythme.</p>
            <Link to="/memories/seminaire-de-formation-sur-optimisation-de-la-performance-organisationnelle-avec-les-outils-de-l-ia-avec-la-csph" className={styles.whoLink}>Voir le compte rendu de l'atelier →</Link>
          </div>
        </div>
      </Section>

      {/* Données sensibles : passerelle vers l'IA locale */}
      <Section>
        <div className={styles.local}>
          <span className={styles.localIcon}><PoleIcon name="brain" /></span>
          <div>
            <p className={styles.localKicker}>Et pour vos données sensibles ?</p>
            <h2>Après la formation, passez à l'IA locale</h2>
            <p>La formation s'appuie sur les assistants grand public, en leur confiant uniquement des informations non sensibles : c'est l'objet de la leçon « Protéger les données ». Pour les dossiers confidentiels de votre structure, Excelcis Group installe une IA locale sur votre propre serveur, reliée à vos procédures et à vos documents : vos données ne sortent pas de l'entreprise.</p>
            <Link to="/services/ia-locale" className={styles.localLink}>Découvrir l'IA locale →</Link>
          </div>
        </div>
      </Section>

      {/* Questions */}
      <Section eyebrow="Questions fréquentes" title="Vous vous demandez peut-être">
        <Faq items={bureau.faq} />
      </Section>

      <section className={styles.final}>
        <div className={styles.finalInner}>
          <div>
            <h2>Demain matin, travaillez autrement.</h2>
            <p>35 000 FCFA, 10 leçons, et une méthode que vous appliquerez dès la première journée.</p>
          </div>
          <Button as="a" href={waLink(bureau.formules[0].wa)} target="_blank" rel="noopener noreferrer" variant="primary" size="lg" className={styles.btnWhite}>
            Je m'inscris par WhatsApp
          </Button>
        </div>
      </section>
    </>
  )
}
