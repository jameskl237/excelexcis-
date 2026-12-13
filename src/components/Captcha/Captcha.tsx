import { useCallback, useEffect, useState } from 'react'
import { fetchCaptcha } from '../../lib/contactApi'
import styles from './Captcha.module.css'

interface CaptchaProps {
  id: string
  answer: string
  onAnswer: (value: string) => void
  onToken: (token: string) => void
  /** Changer cette valeur force un nouveau calcul (après une erreur) */
  reloadKey: number
}

/** Captcha hébergé sur notre serveur : un petit calcul affiché en image. */
export function Captcha({ id, answer, onAnswer, onToken, reloadKey }: CaptchaProps) {
  const [image, setImage] = useState('')
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')

  const load = useCallback(() => {
    setState('loading')
    onToken('')
    fetchCaptcha()
      .then((c) => {
        setImage(c.image)
        onToken(c.token)
        setState('ready')
      })
      .catch(() => setState('error'))
  }, [onToken])

  useEffect(() => {
    load()
  }, [load, reloadKey])

  return (
    <div className={styles.captcha}>
      <label htmlFor={id} className={styles.label}>Vérification anti-robot : résultat du calcul</label>
      <div className={styles.row}>
        <div className={styles.imageBox} aria-live="polite">
          {state === 'ready' && <img src={image} alt="Calcul à résoudre" width={180} height={60} />}
          {state === 'loading' && <span className={styles.hint}>Chargement…</span>}
          {state === 'error' && <span className={styles.hint}>Calcul indisponible</span>}
        </div>
        <button type="button" className={styles.refresh} onClick={() => { onAnswer(''); load() }} aria-label="Proposer un autre calcul" title="Autre calcul">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
        </button>
        <input
          id={id}
          className={styles.input}
          inputMode="numeric"
          autoComplete="off"
          required
          maxLength={4}
          value={answer}
          onChange={(e) => onAnswer(e.target.value.replace(/[^\d-]/g, ''))}
          placeholder="Résultat"
        />
      </div>
    </div>
  )
}
