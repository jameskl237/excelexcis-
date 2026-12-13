import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button } from '../Button/Button'
import { services } from '../../data/services'
import { products } from '../../data/products'
import { company } from '../../data/company'
import { Captcha } from '../Captcha/Captcha'
import { sendContact, sendErrorMessages } from '../../lib/contactApi'
import type { SendError } from '../../lib/contactApi'
import styles from '../OrderForm/OrderForm.module.css'

// Choix proposés : un diagnostic, chaque pôle, chaque solution (démonstration), autre.
const options = [
  { value: 'diagnostic', label: 'Un diagnostic de mon organisation' },
  ...services.map((s) => ({ value: s.slug, label: s.title })),
  ...products.map((p) => ({ value: p.slug, label: `Démonstration : ${p.name}` })),
  { value: 'autre', label: 'Autre demande' },
]

/** Formulaire « Parlons de votre projet » : envoi par le serveur (captcha) ou via WhatsApp. */
export function ProjectForm({ defaultService }: { defaultService?: string }) {
  const [params] = useSearchParams()
  const initial = defaultService ?? params.get('service') ?? 'diagnostic'
  const [submitted, setSubmitted] = useState<false | 'email' | 'whatsapp'>(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<SendError | null>(null)
  const [captchaToken, setCaptchaToken] = useState('')
  const [captchaAnswer, setCaptchaAnswer] = useState('')
  const [captchaKey, setCaptchaKey] = useState(0)
  const [trap, setTrap] = useState('')
  const onToken = useCallback((t: string) => setCaptchaToken(t), [])
  const [form, setForm] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    service: options.some((o) => o.value === initial) ? initial : 'diagnostic',
    message: '',
  })

  // Clic sur « Demander un diagnostic » alors que le formulaire est déjà ouvert : on met à jour le besoin
  const serviceParam = params.get('service')
  useEffect(() => {
    if (serviceParam && options.some((o) => o.value === serviceParam)) {
      setForm((f) => ({ ...f, service: serviceParam }))
      setSubmitted(false)
    }
  }, [serviceParam])

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const label = options.find((o) => o.value === form.service)?.label ?? form.service
  const body = [
    `Nom : ${form.name}`,
    `Organisation : ${form.organization}`,
    `Email : ${form.email}`,
    `Téléphone : ${form.phone}`,
    `Demande : ${label}`,
    '',
    form.message,
  ].join('\n')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (sending) return
    setSending(true)
    setError(null)
    const res = await sendContact({
      type: 'projet',
      name: form.name,
      organization: form.organization,
      email: form.email,
      phone: form.phone,
      subject: label,
      message: form.message,
      website: trap,
      captchaToken,
      captchaAnswer,
    })
    setSending(false)
    if (res.ok) {
      setSubmitted('email')
      return
    }
    setError(res.error)
    if (res.error === 'captcha') {
      setCaptchaAnswer('')
      setCaptchaKey((k) => k + 1)
    }
  }

  // Variante WhatsApp : le canal le plus utilisé au Cameroun
  function sendWhatsApp(e: React.MouseEvent<HTMLButtonElement>) {
    const formEl = e.currentTarget.form
    if (formEl && !formEl.reportValidity()) return
    window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Bonjour Excelcis Group,\n\n${body}`)}`, '_blank', 'noopener')
    setSubmitted('whatsapp')
  }

  if (submitted) {
    return (
      <div className={styles.success}>
        <p className={styles.successTitle}>Merci !</p>
        <p className={styles.successText}>
          {submitted === 'email'
            ? 'Votre demande nous a bien été transmise. Nous vous répondons rapidement, par e-mail ou par téléphone.'
            : "Votre message est prêt dans WhatsApp : il ne reste qu'à l'envoyer, et nous vous recontactons rapidement."}{' '}
          Vous pouvez aussi nous appeler au {company.phones[0].label}.
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setSubmitted(false)
            setCaptchaAnswer('')
            setCaptchaKey((k) => k + 1)
          }}
        >
          {submitted === 'email' ? 'Envoyer une autre demande' : 'Modifier ma demande'}
        </Button>
      </div>
    )
  }

  return (
    <div className={styles.wrapper}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.trap} aria-hidden="true">
          <label htmlFor="pf-website">Ne pas remplir</label>
          <input id="pf-website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </div>
        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="pf-name" className={styles.label}>Nom complet</label>
            <input id="pf-name" className={styles.input} required value={form.name} onChange={set('name')} placeholder="Votre nom" />
          </div>
          <div className={styles.field}>
            <label htmlFor="pf-org" className={styles.label}>Organisation</label>
            <input id="pf-org" className={styles.input} value={form.organization} onChange={set('organization')} placeholder="Entreprise, institution, ONG…" />
          </div>
        </div>
        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="pf-email" className={styles.label}>Email</label>
            <input id="pf-email" type="email" className={styles.input} required value={form.email} onChange={set('email')} placeholder="vous@exemple.com" />
          </div>
          <div className={styles.field}>
            <label htmlFor="pf-phone" className={styles.label}>Téléphone</label>
            <input id="pf-phone" type="tel" className={styles.input} value={form.phone} onChange={set('phone')} placeholder="+237 …" />
          </div>
        </div>
        <div className={styles.field}>
          <label htmlFor="pf-service" className={styles.label}>Votre besoin</label>
          <select id="pf-service" className={styles.input} value={form.service} onChange={set('service')}>
            {options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
        <div className={styles.field}>
          <label htmlFor="pf-message" className={styles.label}>Votre projet</label>
          <textarea id="pf-message" className={styles.textarea} rows={5} required value={form.message} onChange={set('message')}
            placeholder="Décrivez votre situation, vos objectifs et vos délais…" />
        </div>
        <Captcha id="pf-captcha" answer={captchaAnswer} onAnswer={setCaptchaAnswer} onToken={onToken} reloadKey={captchaKey} />
        {error && (
          <p className={styles.error} role="alert">
            {sendErrorMessages[error]}{' '}
            {error !== 'captcha' && error !== 'trop_rapide' && (
              <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">Écrire sur WhatsApp</a>
            )}
          </p>
        )}
        <div className={styles.actionsRow}>
          <Button type="submit" variant="primary" size="lg" disabled={sending || !captchaToken}>
            {sending ? 'Envoi en cours…' : 'Envoyer la demande'}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </Button>
          <Button type="button" variant="outline" size="lg" onClick={sendWhatsApp}>
            Envoyer par WhatsApp
          </Button>
        </div>
        <p className={styles.note}>
          Vos informations servent uniquement à vous recontacter.
        </p>
      </form>
    </div>
  )
}
