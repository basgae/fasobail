import { useEffect, useState } from 'react'
import { X, Check } from 'lucide-react'

const ALLOWED_PLANS = [
  { value: 'Essentiel', label: "Essentiel (jusqu'à 2 biens)" },
  { value: 'Sérénité', label: "Sérénité (jusqu'à 6 biens)" },
  { value: 'Patrimoine', label: 'Patrimoine (illimité)' },
]

function generateRefCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const bytes = new Uint8Array(6)
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes)
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256)
    }
  }
  let suffix = ''
  for (let i = 0; i < bytes.length; i += 1) {
    suffix += alphabet[bytes[i] % alphabet.length]
  }
  return `FB-${suffix}`
}

export default function QuoteModal({ isOpen, onClose, defaultPlan, onSuccess }) {
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [plan, setPlan] = useState('Sérénité')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')
  const [errors, setErrors] = useState({})
  const [submittedRef, setSubmittedRef] = useState(null)
  const [lastSubmitTs, setLastSubmitTs] = useState(0)

  useEffect(() => {
    if (defaultPlan && ALLOWED_PLANS.some((p) => p.value === defaultPlan)) {
      setPlan(defaultPlan)
    }
  }, [defaultPlan])

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const resetAndClose = () => {
    setFullName('')
    setPhone('')
    setEmail('')
    setMessage('')
    setWebsite('')
    setErrors({})
    setSubmittedRef(null)
    onClose()
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Honeypot anti-spam
    if (website.trim() !== '') {
      resetAndClose()
      return
    }

    const now = Date.now()
    if (now - lastSubmitTs < 3000) {
      if (onSuccess) onSuccess('Veuillez patienter quelques secondes avant de renvoyer.')
      return
    }

    const nextErrors = {}
    const trimmedName = fullName.trim()
    const trimmedPhone = phone.trim()
    const trimmedEmail = email.trim()

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Veuillez saisir votre nom complet.'
    }

    const phoneDigits = trimmedPhone.replace(/\D/g, '')
    if (phoneDigits.length < 8 || phoneDigits.length > 15) {
      nextErrors.phone = 'Saisissez un numéro valide (ex : +226 70 00 00 00).'
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
    if (!emailPattern.test(trimmedEmail)) {
      nextErrors.email = 'Veuillez saisir une adresse e-mail valide.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setLastSubmitTs(now)
    const refCode = generateRefCode()
    setSubmittedRef(refCode)
    if (onSuccess) onSuccess(`Demande enregistrée (${refCode}).`)
  }

  return (
    <div
      className="fixed inset-0 z-[200] grid place-items-center bg-brand-950/60 p-5 backdrop-blur-sm"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative max-h-[92vh] w-full max-w-[580px] overflow-y-auto rounded-[24px] bg-white p-7 shadow-[0_30px_70px_-20px_rgba(10,25,49,0.45)] sm:p-9"
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Fermer la fenêtre"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-4 w-4" />
        </button>

        {submittedRef ? (
          <div className="py-4 text-center">
            <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-success-bg text-success-text">
              <Check className="h-8 w-8 stroke-[2.5]" />
            </div>
            <h2
              id="quote-modal-title"
              className="text-2xl font-extrabold text-slate-900"
            >
              Demande enregistrée
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              Merci {fullName.trim()}. Votre demande pour l’offre{' '}
              <strong className="text-slate-900">{plan}</strong> a bien été
              préparée. Un conseiller de notre équipe à Ouagadougou vous
              contactera sous 24 heures ouvrées.
            </p>
            <p className="mt-4 inline-block rounded-full bg-brand-50 px-4 py-2 text-sm text-brand-800">
              Référence : <strong>{submittedRef}</strong>
            </p>
            <p className="mt-3 text-xs text-slate-500">
              Aperçu local : aucune donnée n’a été transmise vers un serveur externe.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={resetAndClose}
                className="btn-brand-primary rounded-full px-8 py-3.5 text-sm font-semibold"
              >
                Fermer
              </button>
            </div>
          </div>
        ) : (
          <>
            <span className="mb-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.04em] text-brand-700">
              Demande gratuite
            </span>
            <h2
              id="quote-modal-title"
              className="pr-8 text-2xl font-extrabold text-slate-900"
            >
              Parlez-nous de vos biens
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Un conseiller FasoBail vous recontacte sous 24 heures ouvrées.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6">
              {/* Honeypot anti-spam */}
              <div className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="fb-website">Ne pas remplir</label>
                <input
                  id="fb-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
                <div className="mb-4">
                  <label htmlFor="fb-full-name" className="mb-1.5 block text-sm font-semibold text-slate-900">
                    Nom complet <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="fb-full-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex : Ibrahim Compaoré"
                    className={`w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all focus:ring-4 focus:ring-brand-600/15 ${
                      errors.fullName
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-slate-300 focus:border-brand-600'
                    }`}
                  />
                  {errors.fullName && (
                    <span className="mt-1 block text-xs text-red-600" role="alert">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="mb-4">
                  <label htmlFor="fb-phone" className="mb-1.5 block text-sm font-semibold text-slate-900">
                    Téléphone / WhatsApp <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="fb-phone"
                    type="tel"
                    required
                    maxLength={24}
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+226 70 00 00 00"
                    className={`w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all focus:ring-4 focus:ring-brand-600/15 ${
                      errors.phone
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-slate-300 focus:border-brand-600'
                    }`}
                  />
                  {errors.phone && (
                    <span className="mt-1 block text-xs text-red-600" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
                <div className="mb-4">
                  <label htmlFor="fb-email" className="mb-1.5 block text-sm font-semibold text-slate-900">
                    Adresse e-mail <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="fb-email"
                    type="email"
                    required
                    maxLength={120}
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vous@exemple.com"
                    className={`w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all focus:ring-4 focus:ring-brand-600/15 ${
                      errors.email
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-slate-300 focus:border-brand-600'
                    }`}
                  />
                  {errors.email && (
                    <span className="mt-1 block text-xs text-red-600" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div className="mb-4">
                  <label htmlFor="fb-plan" className="mb-1.5 block text-sm font-semibold text-slate-900">
                    Offre souhaitée
                  </label>
                  <select
                    id="fb-plan"
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    className="w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all focus:border-brand-600 focus:ring-4 focus:ring-brand-600/15"
                  >
                    {ALLOWED_PLANS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-5">
                <label htmlFor="fb-message" className="mb-1.5 block text-sm font-semibold text-slate-900">
                  Quartier et type de bien (optionnel)
                </label>
                <textarea
                  id="fb-message"
                  rows={3}
                  maxLength={500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ex : 2 appartements F3 à Ouaga 2000, actuellement en recherche de locataires."
                  className="w-full resize-y rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-all focus:border-brand-600 focus:ring-4 focus:ring-brand-600/15"
                />
              </div>

              <button
                type="submit"
                className="btn-brand-primary w-full rounded-full px-6 py-4 text-sm font-semibold sm:text-base"
              >
                Envoyer ma demande
              </button>
              <p className="mt-3 text-center text-xs text-slate-500">
                Vos données restent strictement confidentielles et servent uniquement à traiter votre demande.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
