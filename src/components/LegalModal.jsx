import { useEffect } from 'react'
import { X } from 'lucide-react'

const LEGAL_CONTENT = {
  confidentialite: {
    title: 'Politique de confidentialité',
    body: 'FasoBail traite les informations saisies sur cette page uniquement pour répondre à vos demandes de gestion locative. Aucune donnée personnelle n’est vendue ni transmise à des tiers à des fins commerciales. Dans cette version de démonstration statique, l’envoi du formulaire reste local à votre navigateur.',
  },
  mentions: {
    title: 'Mentions légales',
    body: 'FasoBail SARL — Société de gestion locative située Avenue Kwame Nkrumah, Secteur 4, Ouagadougou, Burkina Faso. Contact : contact@fasobail.bf · Tél : +226 25 30 00 00. Directeur de publication : Équipe FasoBail. Les tarifs affichés sont exprimés en Francs CFA (XOF).',
  },
}

export default function LegalModal({ legalKey, onClose }) {
  useEffect(() => {
    if (!legalKey) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [legalKey, onClose])

  if (!legalKey || !LEGAL_CONTENT[legalKey]) return null

  const { title, body } = LEGAL_CONTENT[legalKey]

  return (
    <div
      className="fixed inset-0 z-[200] grid place-items-center bg-brand-950/60 p-5 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in relative w-full max-w-[480px] rounded-[24px] bg-white p-7 shadow-[0_30px_70px_-20px_rgba(10,25,49,0.45)] sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la fenêtre"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-4 w-4" />
        </button>
        <h2 id="legal-modal-title" className="pr-8 text-2xl font-extrabold text-slate-900">
          {title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]">
          {body}
        </p>
      </div>
    </div>
  )
}
