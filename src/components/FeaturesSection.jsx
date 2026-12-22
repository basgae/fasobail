import { useEffect, useState } from 'react'
import { MapPin, ShieldCheck, Globe2, CheckCircle2, Smartphone, Wrench } from 'lucide-react'

const SHUFFLER_INITIAL = [
  {
    id: 'ouaga-2000',
    title: 'Villa Duplex · Ouaga 2000',
    meta: 'BAIL ACTIF · DIASPORA PARIS',
    metric: '650 000 FCFA / mois',
    badge: '100 % payé',
    icon: MapPin,
  },
  {
    id: 'zone-du-bois',
    title: 'Appt F3 · Zone du Bois',
    meta: 'MOOV MONEY · QUITTANCE #0411',
    metric: '385 000 FCFA / mois',
    badge: 'Certifié',
    icon: ShieldCheck,
  },
  {
    id: 'koulouba-pro',
    title: 'Local Pro · Koulouba',
    meta: 'PORTAIL PROPRIÉTAIRE · 24/7',
    metric: '250 000 FCFA / mois',
    badge: 'Vérifié',
    icon: Globe2,
  },
]

const TELEMETRY_MESSAGES = [
  '[08:14:02] Orange Money #0412 · Villa Ouaga 2000 — +650 000 FCFA',
  '[08:14:04] Quittance PDF #0412 générée et envoyée au locataire.',
  '[09:02:19] Moov Money #0411 · Appt F3 Zone du Bois — +385 000 FCFA',
  '[09:02:21] Reversement programmé sous 24 h (Paris, FR).',
  '[10:41:55] Rappel automatique envoyé · Local Pro Koulouba.',
  '[11:18:30] Virement vérifié · Bilan mensuel mis à jour.',
]

const WEEK_DAYS = [
  { short: 'L', full: 'Lundi', task: 'Inspection clim · Villa Ouaga 2000' },
  { short: 'M', full: 'Mardi', task: 'Plomberie cuisine · Zone du Bois' },
  { short: 'M', full: 'Mercredi', task: 'Relevé compteurs SONABEL / ONEA' },
  { short: 'J', full: 'Jeudi', task: 'Électricité · Local Pro Koulouba' },
  { short: 'V', full: 'Vendredi', task: 'État des lieux & photos horodatées' },
  { short: 'S', full: 'Samedi', task: 'Astreinte urgence diaspora' },
  { short: 'D', full: 'Dimanche', task: 'Rapport hebdomadaire propriétaire' },
]

function DiagnosticShuffler() {
  const [cards, setCards] = useState(SHUFFLER_INITIAL)

  useEffect(() => {
    const interval = setInterval(() => {
      setCards((prev) => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative h-[238px] w-full pt-2">
      {cards.map((card, index) => {
        const Icon = card.icon
        const translateY = index * 18
        const scale = 1 - index * 0.055
        const opacity = index === 0 ? 1 : index === 1 ? 0.78 : 0.48
        const zIndex = 30 - index * 10

        return (
          <div
            key={card.id}
            style={{
              transform: `translateY(${translateY}px) scale(${scale})`,
              opacity,
              zIndex,
            }}
            className={`shuffler-card absolute inset-x-0 top-2 rounded-2xl border p-5 ${
              index === 0
                ? 'border-brand-100 bg-white shadow-brand-md'
                : 'border-slate-200 bg-surface-tint shadow-brand-sm'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    index === 0
                      ? 'bg-gradient-to-br from-brand-600 to-brand-800 text-white'
                      : 'bg-brand-50 text-brand-700'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-500">
                    {card.meta}
                  </p>
                  <h4 className="font-display text-sm font-bold text-slate-900">
                    {card.title}
                  </h4>
                </div>
              </div>
              <span
                className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                  index === 0
                    ? 'bg-success-bg text-success-text'
                    : 'bg-brand-50 text-brand-700'
                }`}
              >
                {card.badge}
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="font-display text-xs font-bold text-brand-800">
                {card.metric}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                <CheckCircle2 className="h-3.5 w-3.5 text-brand-600" />
                Temps réel
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function TelemetryTypewriter() {
  const [msgIndex, setMsgIndex] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [history, setHistory] = useState([
    '[08:05:11] Passerelle Mobile Money (Orange · Moov) active.',
  ])

  useEffect(() => {
    const current = TELEMETRY_MESSAGES[msgIndex]
    if (charCount < current.length) {
      const timer = setTimeout(() => {
        setCharCount((c) => c + 1)
      }, 28)
      return () => clearTimeout(timer)
    }

    const pause = setTimeout(() => {
      setHistory((prev) => [...prev.slice(-2), current])
      setCharCount(0)
      setMsgIndex((idx) => (idx + 1) % TELEMETRY_MESSAGES.length)
    }, 1500)

    return () => clearTimeout(pause)
  }, [charCount, msgIndex])

  const liveLine = TELEMETRY_MESSAGES[msgIndex].slice(0, charCount)

  return (
    <div className="flex h-[238px] flex-col justify-between rounded-2xl border border-brand-800/40 bg-brand-950 p-5 text-white shadow-inner">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5 items-center justify-center">
            <span className="animate-live-pulse absolute inline-flex h-full w-full rounded-full bg-azure-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-azure-400" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-200">
            Flux en Direct
          </span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
          <Smartphone className="h-3 w-3 text-azure-400" />
          <span>XOF · MM</span>
        </div>
      </div>

      <div className="flex-1 space-y-2.5 overflow-hidden py-3 font-mono text-[11px] leading-relaxed">
        {history.map((line, i) => (
          <p key={`${line}-${i}`} className="truncate text-slate-400">
            {line}
          </p>
        ))}
        <p className="min-h-[2.6rem] text-white">
          <span className="mr-1.5 text-azure-400">&gt;</span>
          {liveLine}
          <span className="animate-cursor-blink ml-0.5 inline-block h-3.5 w-[7px] translate-y-[2px] bg-azure-400 align-baseline" />
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
        <span>Encaissement · 98 % à temps</span>
        <span className="text-azure-300">Orange · Moov</span>
      </div>
    </div>
  )
}

function ProtocolScheduler() {
  const [activeDay, setActiveDay] = useState(1)
  const [clickedDay, setClickedDay] = useState(null)
  const [saved, setSaved] = useState(false)
  const [cursor, setCursor] = useState({
    x: 18,
    y: 26,
    opacity: 0,
    clicking: false,
  })

  useEffect(() => {
    let mounted = true
    const targets = [
      { day: 1, x: 21 },
      { day: 3, x: 50 },
      { day: 4, x: 64 },
    ]
    let cycle = 0
    const timers = []

    const schedule = (fn, delay) => {
      const id = setTimeout(() => {
        if (mounted) fn()
      }, delay)
      timers.push(id)
    }

    const runSequence = () => {
      const pick = targets[cycle % targets.length]
      cycle += 1

      setSaved(false)
      setClickedDay(null)
      setCursor({ x: 8, y: 12, opacity: 0, clicking: false })

      schedule(() => {
        setCursor({ x: pick.x, y: 40, opacity: 1, clicking: false })
      }, 300)

      schedule(() => {
        setCursor((c) => ({ ...c, clicking: true }))
        setClickedDay(pick.day)
        setActiveDay(pick.day)
      }, 1150)

      schedule(() => {
        setCursor((c) => ({ ...c, clicking: false }))
        setClickedDay(null)
      }, 1360)

      schedule(() => {
        setCursor({ x: 76, y: 81, opacity: 1, clicking: false })
      }, 2050)

      schedule(() => {
        setCursor((c) => ({ ...c, clicking: true }))
        setSaved(true)
      }, 2750)

      schedule(() => {
        setCursor((c) => ({ ...c, clicking: false }))
      }, 2980)

      schedule(() => {
        setCursor((c) => ({ ...c, opacity: 0 }))
      }, 3550)

      schedule(() => {
        runSequence()
      }, 4350)
    }

    runSequence()

    return () => {
      mounted = false
      timers.forEach(clearTimeout)
    }
  }, [])

  return (
    <div className="relative flex h-[238px] flex-col justify-between overflow-hidden rounded-2xl border border-brand-100 bg-surface-tint p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Wrench className="h-3.5 w-3.5 text-brand-700" />
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-800">
            Planning hebdomadaire
          </span>
        </div>
        <span className="font-mono text-[10px] text-slate-500">
          Ouaga · UTC+0
        </span>
      </div>

      {/* Weekly Grid L M M J V S D */}
      <div className="grid grid-cols-7 gap-1.5 pt-2">
        {WEEK_DAYS.map((day, idx) => {
          const isActive = activeDay === idx
          const isPressed = clickedDay === idx
          return (
            <div
              key={`${day.full}-${idx}`}
              style={{
                transform: isPressed ? 'scale(0.95)' : 'scale(1)',
              }}
              className={`flex h-12 flex-col items-center justify-center rounded-xl border font-mono text-xs font-semibold transition-all duration-300 ${
                isActive
                  ? 'border-brand-700 bg-gradient-to-br from-brand-600 to-brand-700 text-white shadow-brand-btn'
                  : 'border-slate-200 bg-white text-slate-600'
              }`}
            >
              <span>{day.short}</span>
              <span
                className={`mt-1 h-1 w-1 rounded-full ${
                  isActive ? 'bg-azure-300' : 'bg-slate-300'
                }`}
              />
            </div>
          )
        })}
      </div>

      <div className="rounded-xl border border-brand-100 bg-white px-3 py-2 font-mono text-[11px] text-slate-700">
        <span className="font-semibold text-brand-700">{WEEK_DAYS[activeDay].full} · </span>
        {WEEK_DAYS[activeDay].task}
      </div>

      <div className="flex items-center justify-between pt-1">
        <span className="text-[11px] font-medium text-slate-500">
          Photos &amp; validation à distance
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-all duration-300 ${
            saved
              ? 'scale-95 bg-success-bg text-success-text'
              : 'bg-brand-100 text-brand-800'
          }`}
        >
          {saved ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" />
              Sauvegardé
            </>
          ) : (
            'Sauvegarder'
          )}
        </span>
      </div>

      {/* Animated SVG Cursor */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        style={{
          left: `${cursor.x}%`,
          top: `${cursor.y}%`,
          opacity: cursor.opacity,
          transform: `translate(-4px, -2px) scale(${cursor.clicking ? 0.85 : 1})`,
          transition:
            'left 0.68s cubic-bezier(0.22, 1, 0.36, 1), top 0.68s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease, transform 0.16s ease',
        }}
        className="pointer-events-none absolute z-20 h-6 w-6 drop-shadow-[0_4px_10px_rgba(15,39,74,0.3)]"
      >
        <path
          d="M5 3L19 10.5L12.5 12.8L9.8 19.5L5 3Z"
          fill="#0F274A"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

export default function FeaturesSection() {
  return (
    <section
      id="fonctionnalites"
      className="relative mx-auto max-w-[1180px] px-5 py-20 sm:px-6 lg:py-24"
    >
      <div className="feature-header mx-auto mb-12 max-w-[680px] text-center lg:mb-14">
        <span className="mb-3 inline-block rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.04em] text-brand-700">
          Outils en direct
        </span>
        <h2 className="text-3xl font-extrabold tracking-[-0.02em] text-slate-900 sm:text-4xl">
          Pilotez vos locations en temps réel
        </h2>
        <p className="mt-3.5 text-base text-slate-600 sm:text-lg">
          Un aperçu interactif des automatisations FasoBail qui remplacent les relances manuelles et le suivi informel.
        </p>
      </div>

      <div className="features-grid grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Card 1 */}
        <article className="feature-card flex flex-col justify-between rounded-[22px] border border-slate-200 bg-white p-6 shadow-brand-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-100 hover:shadow-brand-md">
          <DiagnosticShuffler />
          <div className="mt-6 border-t border-slate-100 pt-5">
            <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.04em] text-brand-700">
              Suivi multi-biens
            </p>
            <h3 className="text-lg font-bold text-slate-900">
              Gérez vos locations, où que vous soyez
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Visualisez chaque villa, appartement ou local pro à Ouagadougou avec statut du loyer et quittances synchronisées.
            </p>
          </div>
        </article>

        {/* Card 2 */}
        <article className="feature-card flex flex-col justify-between rounded-[22px] border border-slate-200 bg-white p-6 shadow-brand-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-100 hover:shadow-brand-md">
          <TelemetryTypewriter />
          <div className="mt-6 border-t border-slate-100 pt-5">
            <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.04em] text-brand-700">
              Encaissement automatisé
            </p>
            <h3 className="text-lg font-bold text-slate-900">
              Loyers encaissés via Mobile Money
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Paiements Orange Money et Moov Money confirmés instantanément, quittance PDF générée et reversement sous 24 h.
            </p>
          </div>
        </article>

        {/* Card 3 */}
        <article className="feature-card flex flex-col justify-between rounded-[22px] border border-slate-200 bg-white p-6 shadow-brand-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-100 hover:shadow-brand-md">
          <ProtocolScheduler />
          <div className="mt-6 border-t border-slate-100 pt-5">
            <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.04em] text-brand-700">
              Coordination terrain
            </p>
            <h3 className="text-lg font-bold text-slate-900">
              Suivi des interventions en temps réel
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Planification d’artisans vérifiés et validation à distance avec photos horodatées depuis le Burkina ou l’étranger.
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}
