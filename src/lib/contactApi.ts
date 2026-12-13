// Envoi des formulaires vers le serveur (public/api/contact.php).

const ENDPOINT = '/api/contact.php'

export interface CaptchaChallenge {
  token: string
  image: string
}

export async function fetchCaptcha(): Promise<CaptchaChallenge> {
  const r = await fetch(`${ENDPOINT}?captcha=1&_=${Date.now()}`, { cache: 'no-store' })
  const j = await r.json()
  if (!r.ok || !j.ok) throw new Error('captcha')
  return { token: j.token, image: j.image }
}

export type SendError = 'captcha' | 'trop_rapide' | 'limite' | 'champs' | 'indisponible' | 'envoi' | 'reseau'

export interface ContactPayload {
  type: 'projet' | 'formation'
  name: string
  organization: string
  email: string
  phone: string
  subject: string
  message: string
  website: string // champ piège (doit rester vide)
  captchaToken: string
  captchaAnswer: string
}

export async function sendContact(payload: ContactPayload): Promise<{ ok: true } | { ok: false; error: SendError }> {
  try {
    const r = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const j = await r.json().catch(() => ({}))
    if (r.ok && j.ok) return { ok: true }
    return { ok: false, error: (j.error as SendError) ?? 'envoi' }
  } catch {
    return { ok: false, error: 'reseau' }
  }
}

export const sendErrorMessages: Record<SendError, string> = {
  captcha: 'Le résultat du calcul est incorrect ou a expiré. Un nouveau calcul vous est proposé.',
  trop_rapide: 'Envoi trop rapide : patientez quelques secondes puis réessayez.',
  limite: "Trop d'envois depuis votre connexion. Réessayez dans une heure ou contactez-nous sur WhatsApp.",
  champs: 'Vérifiez votre nom, votre e-mail et votre message.',
  indisponible: "L'envoi en ligne est momentanément indisponible. Contactez-nous sur WhatsApp ou par téléphone.",
  envoi: "Votre message n'a pas pu être envoyé. Réessayez, ou contactez-nous sur WhatsApp ou par téléphone.",
  reseau: 'Connexion impossible. Vérifiez votre accès à Internet puis réessayez.',
}
