import { useCallback, useState } from 'react'
import { Button } from '../Button/Button'
import { Captcha } from '../Captcha/Captcha'
import { company } from '../../data/company'
import { sendContact, sendErrorMessages } from '../../lib/contactApi'
import type { SendError } from '../../lib/contactApi'
import styles from './OrderForm.module.css'

interface OrderFormProps {
  mode: 'participate' | 'order'
  formationTitle?: string
}

/** Demande de formation (commande ou inscription), envoyée par le serveur avec captcha. */
export function OrderForm({ mode, formationTitle }: OrderFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<SendError | null>(null)
  const [name, setName] = useState('')
  const [organization, setOrganization] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [trap, setTrap] = useState('')
  const [captchaToken, setCaptchaToken] = useState('')
  const [captchaAnswer, setCaptchaAnswer] = useState('')
  const [captchaKey, setCaptchaKey] = useState(0)
  const onToken = useCallback((t: string) => setCaptchaToken(t), [])

  const isParticipate = mode === 'participate'
  const heading = isParticipate ? "S'inscrire à cette formation" : 'Commander cette formation'
  const submitLabel = isParticipate ? 'Participer' : 'Envoyer la demande'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (sending) return
    setSending(true)
    setError(null)
    const res = await sendContact({
      type: 'formation',
      name,
      organization,
      email,
      phone,
      subject: `${isParticipate ? 'Inscription' : 'Commande'} — ${formationTitle ?? 'Formation sur mesure'}`,
      message,
      website: trap,
      captchaToken,
      captchaAnswer,
    })
    setSending(false)
    if (res.ok) {
      setSubmitted(true)
      return
    }
    setError(res.error)
    if (res.error === 'captcha') {
      setCaptchaAnswer('')
      setCaptchaKey((k) => k + 1)
    }
  }

  if (submitted) {
    return (
      <div className={styles.success}>
        <p className={styles.successTitle}>Merci !</p>
        <p className={styles.successText}>
          Votre demande nous a bien été transmise. Nous vous contactons rapidement.
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setSubmitted(false)
            setName('')
            setOrganization('')
            setEmail('')
            setPhone('')
            setMessage('')
            setCaptchaAnswer('')
            setCaptchaKey((k) => k + 1)
          }}
        >
          Envoyer une autre demande
        </Button>
      </div>
    )
  }

  return (
    <div className={styles.wrapper}>
      <h3 className={styles.heading}>{heading}</h3>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.trap} aria-hidden="true">
          <label htmlFor="of-website">Ne pas remplir</label>
          <input id="of-website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </div>
        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="of-name" className={styles.label}>Nom complet</label>
            <input id="of-name" type="text" className={styles.input} placeholder="Votre nom" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label htmlFor="of-org" className={styles.label}>Organisation</label>
            <input id="of-org" type="text" className={styles.input} placeholder="Nom de votre société ou organisation" required value={organization} onChange={(e) => setOrganization(e.target.value)} />
          </div>
        </div>
        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="of-email" className={styles.label}>Email</label>
            <input id="of-email" type="email" className={styles.input} placeholder="vous@exemple.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label htmlFor="of-phone" className={styles.label}>Téléphone</label>
            <input id="of-phone" type="tel" className={styles.input} placeholder="+237 6 XX XX XX XX" required value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
        </div>
        <div className={styles.field}>
          <label htmlFor="of-message" className={styles.label}>
            {isParticipate ? 'Message ou besoins particuliers' : 'Aspects particuliers souhaités'}
          </label>
          <textarea
            id="of-message"
            className={styles.textarea}
            rows={4}
            placeholder={isParticipate ? 'Précisez vos attentes ou besoins spécifiques…' : 'Décrivez le thème, les aspects particuliers, le nombre de participants…'}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        <Captcha id="of-captcha" answer={captchaAnswer} onAnswer={setCaptchaAnswer} onToken={onToken} reloadKey={captchaKey} />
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
            {sending ? 'Envoi en cours…' : submitLabel}
          </Button>
        </div>
      </form>
    </div>
  )
}
