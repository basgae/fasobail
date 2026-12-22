import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  Check,
  Minus,
  CreditCard,
  FileText,
  Wrench,
  ShieldCheck,
  Home,
  Building2,
  Store,
  MapPin,
  Phone,
  Mail,
  Clock,
  Star,
} from 'lucide-react'
import FeaturesSection from './components/FeaturesSection.jsx'
import QuoteModal from './components/QuoteModal.jsx'
import LegalModal from './components/LegalModal.jsx'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Outils', href: '#fonctionnalites' },
  { label: 'Tarifs', href: '#tarifs' },
  { label: 'Témoignages', href: '#temoignages' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES = [
  {
    icon: CreditCard,
    title: 'Encaissement sans friction',
    description:
      'Paiement des loyers par Orange Money, Moov Money ou virement bancaire avec relances automatiques et reversement sous 24 h.',
  },
  {
    icon: FileText,
    title: 'Baux & quittances conformes',
    description:
      'Rédaction des contrats selon la réglementation burkinabè, archivage numérique et envoi instantané des quittances signées.',
  },
  {
    icon: Wrench,
    title: 'Maintenance & états des lieux',
    description:
      "États des lieux illustrés par photos horodatées et coordination d'artisans vérifiés (plomberie, électricité, climatisation).",
  },
  {
    icon: ShieldCheck,
    title: 'Données protégées',
    description:
      'Accès sécurisé, traçabilité intégrale de chaque transaction et rapport mensuel clair accessible où que vous viviez.',
  },
]

const PRICING_TIERS = [
  {
    name: 'Essentiel',
    badge: '1 à 2 biens',
    desc: 'Pour démarrer simplement avec un premier logement à Ouagadougou.',
    monthly: '5 000',
    annual: '4 250',
    perUnitHint: 'Forfait global · dès 2 500 FCFA / bien (2 biens)',
    noteMonthly: 'Facturé chaque mois · sans engagement (préavis 30 j)',
    noteAnnual: "51 000 FCFA / an · économisez 9 000 FCFA (-15 %)",
    includesHeading: 'Inclus dans Essentiel :',
    featured: false,
    ctaLabel: 'Choisir Essentiel',
    features: [
      'Jusqu’à 2 biens locatifs inclus',
      'Encaissement Orange Money & Moov Money',
      'Quittances automatiques (e-mail & SMS)',
      'Contrats de bail standardisés',
      'Support WhatsApp en heures ouvrées',
    ],
  },
  {
    name: 'Sérénité',
    badge: '3 à 6 biens',
    desc: 'La formule complète pour les propriétaires exigeants et la diaspora.',
    monthly: '7 500',
    annual: '6 375',
    perUnitHint: 'Forfait global · dès 1 250 FCFA / bien (6 biens)',
    noteMonthly: 'Facturé chaque mois · sans engagement (préavis 30 j)',
    noteAnnual: "76 500 FCFA / an · économisez 13 500 FCFA (-15 %)",
    includesHeading: 'Tout ce qui est dans Essentiel, plus :',
    featured: true,
    ctaLabel: 'Choisir Sérénité',
    features: [
      'Jusqu’à 6 biens locatifs inclus',
      'Recherche & vérification de solvabilité',
      'Relances automatiques & suivi des impayés',
      'États des lieux photo & coordination travaux',
      'Tableau de bord & reporting mensuel diaspora',
      'Support prioritaire 6j/7',
    ],
  },
  {
    name: 'Patrimoine',
    badge: '7+ biens / illimité',
    desc: 'Pour immeubles, villas haut standing et locaux commerciaux.',
    monthly: '15 000',
    annual: '12 750',
    perUnitHint: 'Forfait global fixe · biens illimités',
    noteMonthly: 'Facturé chaque mois · sur mandat (préavis 30 j)',
    noteAnnual: "153 000 FCFA / an · économisez 27 000 FCFA (-15 %)",
    includesHeading: 'Tout ce qui est dans Sérénité, plus :',
    featured: false,
    ctaLabel: 'Choisir Patrimoine',
    features: [
      'Biens illimités (résidentiel & commercial)',
      'Gestionnaire de compte dédié à Ouaga',
      'Inspections trimestrielles avec rapport vidéo',
      'Accompagnement juridique & recouvrement',
      'Reversements bancaires internationaux',
    ],
  },
]

const PRICING_COMPARISON = [
  { label: 'Nombre de biens inclus', essentiel: '1 à 2', serenite: 'Jusqu’à 6', patrimoine: 'Illimité' },
  { label: 'Type de facturation', essentiel: 'Forfait fixe', serenite: 'Forfait fixe', patrimoine: 'Forfait fixe' },
  { label: 'Encaissement Orange Money & Moov Money', essentiel: true, serenite: true, patrimoine: true },
  { label: 'Baux standardisés & quittances auto', essentiel: true, serenite: true, patrimoine: true },
  { label: 'Recherche & solvabilité des locataires', essentiel: false, serenite: true, patrimoine: true },
  { label: 'Relances automatiques & suivi des impayés', essentiel: false, serenite: true, patrimoine: true },
  { label: 'États des lieux photo & suivi travaux', essentiel: false, serenite: true, patrimoine: true },
  { label: 'Reporting mensuel diaspora', essentiel: false, serenite: true, patrimoine: true },
  { label: 'Gestionnaire dédié à Ouagadougou', essentiel: false, serenite: false, patrimoine: true },
  { label: 'Inspections trimestrielles en vidéo', essentiel: false, serenite: false, patrimoine: true },
  { label: 'Accompagnement juridique & virements int.', essentiel: false, serenite: false, patrimoine: true },
  { label: 'Support client', essentiel: 'WhatsApp (ouvré)', serenite: 'Prioritaire 6j/7', patrimoine: 'Dédié 6j/7' },
]

const TESTIMONIALS = [
  {
    quote:
      "« Avant FasoBail, je passais mes débuts de mois à courir après les loyers de mes 4 appartements. Aujourd'hui tout est encaissé à temps via Orange Money et mes quittances partent automatiquement. C'est un vrai soulagement. »",
    author: 'Aminata Ouédraogo',
    role: 'Propriétaire · Ouaga 2000',
    initials: 'AO',
    avatarClass: 'from-brand-600 to-brand-800',
  },
  {
    quote:
      "« Je vis à Paris et mes maisons sont à Zone du Bois et Patte d'Oie. Grâce aux rapports mensuels avec photos et au sérieux de l'équipe terrain, je gère enfin mes locations à distance sans stress ni intermédiaires flous. »",
    author: 'Drissa Kaboré',
    role: 'Investisseur diaspora · Paris / Ouagadougou',
    initials: 'DK',
    avatarClass: 'from-azure-500 to-brand-700',
  },
  {
    quote:
      "« Pour nos locaux commerciaux à Koulouba, la rigueur sur les baux et la réactivité en cas de panne technique font toute la différence. Nos locataires aussi apprécient la clarté des échanges. »",
    author: 'Clarisse Sawadogo',
    role: "Gérante d'immeuble · Koulouba",
    initials: 'CS',
    avatarClass: 'from-brand-900 to-brand-700',
  },
]

const DASHBOARD_PROPERTIES = [
  {
    title: 'Villa Duplex · Ouaga 2000',
    meta: 'Orange Money · Quittance #0412',
    price: '650 000 F',
    icon: Home,
  },
  {
    title: 'Appt F3 · Zone du Bois',
    meta: 'Moov Money · Quittance #0411',
    price: '385 000 F',
    icon: Building2,
  },
  {
    title: 'Local Pro · Koulouba',
    meta: 'Virement bancaire · Vérifié',
    price: '250 000 F',
    icon: Store,
  },
]

function BrandLogo({ light = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 font-display text-[1.35rem] font-extrabold tracking-[-0.03em]">
      <span
        className="grid h-10 w-10 place-items-center rounded-[12px] bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-[0_6px_16px_-6px_rgba(29,78,216,0.55)]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 32 32" width="22" height="22" fill="none">
          <path
            d="M5 14.5L16 5L27 14.5V26C27 26.8284 26.3284 27.5 25.5 27.5H20V19.5C20 18.6716 19.3284 18 18.5 18H13.5C12.6716 18 12 18.6716 12 19.5V27.5H6.5C5.67157 27.5 5 26.8284 5 26V14.5Z"
            fill="currentColor"
          />
          <circle cx="23.5" cy="9" r="4" fill="#38BDF8" />
        </svg>
      </span>
      <span className={light ? 'text-white' : 'text-slate-900'}>
        Faso
        <span className={light ? 'text-azure-300' : 'text-brand-700'}>Bail</span>
      </span>
    </span>
  )
}

export default function App() {
  const pageRef = useRef(null)
  const toastTimerRef = useRef(null)

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [billing, setBilling] = useState('monthly')
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('Sérénité')
  const [legalKey, setLegalKey] = useState(null)
  const [toastMsg, setToastMsg] = useState('')

  const showToast = (message) => {
    setToastMsg(message)
    window.clearTimeout(toastTimerRef.current)
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg('')
    }, 3800)
  }

  const openQuoteModal = (plan = 'Sérénité') => {
    setSelectedPlan(plan)
    setMenuOpen(false)
    setQuoteOpen(true)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    return () => window.clearTimeout(toastTimerRef.current)
  }, [])

  // GSAP entrance & scroll-triggered animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      })

      gsap.from('.hero-dashboard', {
        y: 34,
        opacity: 0,
        duration: 0.9,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform',
      })

      gsap.from('.service-card-item', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#services',
          start: 'top 92%',
          once: true,
        },
      })

      gsap.from('.feature-header', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#fonctionnalites',
          start: 'top 92%',
          once: true,
        },
      })

      gsap.from('.feature-card', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.features-grid',
          start: 'top 92%',
          once: true,
        },
      })

      // Keep pricing cards guaranteed visible even on direct #tarifs anchor navigation
      gsap.from('.pricing-card-item', {
        y: 18,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.pricing-cards-grid',
          start: 'top 95%',
          once: true,
        },
      })

      gsap.from('.testimonial-card-item', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#temoignages',
          start: 'top 92%',
          once: true,
        },
      })

      gsap.from('.cta-banner-anim', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.cta-banner-anim',
          start: 'top 95%',
          once: true,
        },
      })
    }, pageRef)

    const onLoadRefresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoadRefresh)
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 250)

    return () => {
      window.removeEventListener('load', onLoadRefresh)
      window.clearTimeout(refreshTimer)
      ctx.revert()
    }
  }, [])

  return (
    <div ref={pageRef} className="min-h-screen bg-white text-slate-700">
      <a
        href="#main-content"
        className="fixed -top-24 left-4 z-[1000] rounded-[10px] bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white transition-all focus:top-4"
      >
        Aller au contenu principal
      </a>

      {/* Header sticky vitré blanc (fidèle au site de référence) */}
      <header
        id="site-header"
        className={`sticky top-0 z-[100] h-[76px] border-b transition-all duration-200 backdrop-blur-md ${
          scrolled
            ? 'border-slate-200/90 bg-white/95 shadow-[0_8px_30px_-18px_rgba(15,39,74,0.25)]'
            : 'border-slate-200/70 bg-white/88'
        }`}
      >
        <div className="mx-auto flex h-full max-w-[1180px] items-center justify-between gap-6 px-5 sm:px-6">
          <a href="#accueil" aria-label="FasoBail — Accueil">
            <BrandLogo />
          </a>

          <nav aria-label="Navigation principale" className="hidden md:block">
            <ul className="flex items-center gap-7 lg:gap-8">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="nav-underline py-1.5 text-[0.95rem] font-medium text-slate-700 transition-colors hover:text-brand-700"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openQuoteModal('Sérénité')}
              className="btn-brand-primary hidden rounded-full px-5 py-2.5 text-sm font-semibold sm:inline-flex"
            >
              Demander un devis
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Fermer le menu de navigation' : 'Ouvrir le menu de navigation'}
              className="flex h-[42px] w-[42px] flex-col items-center justify-center gap-[5px] rounded-[12px] border border-slate-200 bg-white md:hidden"
            >
              <span
                className={`h-[2px] w-5 rounded bg-slate-900 transition-transform duration-200 ${
                  menuOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`h-[2px] w-5 rounded bg-slate-900 transition-opacity duration-200 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`h-[2px] w-5 rounded bg-slate-900 transition-transform duration-200 ${
                  menuOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {menuOpen && (
          <div
            id="mobile-nav"
            className="animate-modal-in border-b border-slate-200 bg-white px-5 pb-7 pt-5 shadow-[0_20px_40px_-20px_rgba(15,39,74,0.25)] md:hidden"
          >
            <ul className="mb-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-[10px] px-3 py-3 text-[0.95rem] font-medium text-slate-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => openQuoteModal('Sérénité')}
              className="btn-brand-primary w-full rounded-full px-5 py-3.5 text-sm font-semibold"
            >
              Demander un devis
            </button>
          </div>
        )}
      </header>

      <main id="main-content">
        {/* Hero Section (Header panoramique avec image fournie) */}
        <section
          id="accueil"
          aria-labelledby="hero-title"
          className="relative overflow-hidden bg-brand-950 py-14 sm:py-20 lg:pb-24 lg:pt-[76px]"
        >
          {/* Image de fond plein cadre */}
          <img
            src="/images/hero-skyline.jpg"
            alt="Panorama urbain d'immeubles modernes et de bâtiments historiques"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Voile dégradé bleu nuit pour lisibilité optimale tout en gardant la skyline visible */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-950/90 via-brand-900/70 to-brand-950/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/75 via-transparent to-brand-950/35"
          />

          <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 items-center gap-12 px-5 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            {/* Colonne texte */}
            <div className="text-center lg:text-left">
              <div className="hero-stagger mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[0.85rem] font-semibold text-white backdrop-blur-md">
                <span
                  className="h-2 w-2 rounded-full bg-azure-400 shadow-[0_0_0_4px_rgba(56,189,248,0.28)]"
                  aria-hidden="true"
                />
                Gestion locative à Ouagadougou &amp; Diaspora
              </div>

              <h1
                id="hero-title"
                className="hero-stagger mb-5 text-[clamp(2.35rem,4.6vw,3.65rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white drop-shadow-[0_4px_20px_rgba(10,25,49,0.4)]"
              >
                Gérez vos locations,
                <br />
                <span className="bg-gradient-to-r from-azure-300 via-sky-200 to-white bg-clip-text text-transparent">
                  où que vous soyez.
                </span>
              </h1>

              <p className="hero-stagger mx-auto mb-8 max-w-[560px] text-[1.02rem] leading-relaxed text-slate-100/90 sm:text-[1.12rem] lg:mx-0">
                FasoBail simplifie la gestion de vos appartements, villas et locaux commerciaux à Ouagadougou. Loyers encaissés via Mobile Money, quittances automatiques et suivi des interventions en temps réel — depuis le Burkina ou l'étranger.
              </p>

              <div className="hero-stagger mb-10 flex flex-wrap justify-center gap-3.5 lg:justify-start">
                <button
                  type="button"
                  onClick={() => openQuoteModal('Sérénité')}
                  className="btn-brand-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-4 text-[0.98rem] font-semibold sm:w-auto"
                >
                  Confier mon bien
                  <ArrowRight className="h-[18px] w-[18px]" />
                </button>
                <a
                  href="#tarifs"
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-4 text-[0.98rem] font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/55 hover:bg-white/20 sm:w-auto"
                >
                  Découvrir les tarifs
                </a>
              </div>

              <div
                className="hero-stagger flex flex-wrap items-center justify-center gap-6 border-t border-white/20 pt-6 lg:justify-start"
                aria-label="Indicateurs clés de performance"
              >
                <div>
                  <strong className="block font-display text-[1.45rem] font-extrabold leading-tight text-white">
                    98 %
                  </strong>
                  <span className="text-[0.85rem] text-slate-200/85">
                    Loyers encaissés à temps
                  </span>
                </div>
                <div className="hidden h-9 w-px bg-white/25 sm:block" aria-hidden="true" />
                <div>
                  <strong className="block font-display text-[1.45rem] font-extrabold leading-tight text-white">
                    450+
                  </strong>
                  <span className="text-[0.85rem] text-slate-200/85">
                    Biens gérés à Ouaga
                  </span>
                </div>
                <div className="hidden h-9 w-px bg-white/25 sm:block" aria-hidden="true" />
                <div>
                  <strong className="block font-display text-[1.45rem] font-extrabold leading-tight text-white">
                    24 h
                  </strong>
                  <span className="text-[0.85rem] text-slate-200/85">
                    Reversement sécurisé
                  </span>
                </div>
              </div>
            </div>

            {/* Colonne aperçu tableau de bord */}
            <div
              className="hero-dashboard relative mx-auto w-full max-w-[520px] lg:max-w-none"
              aria-label="Aperçu du tableau de bord propriétaire FasoBail"
            >
              <div className="relative rounded-[24px] border border-brand-100 bg-white p-5 shadow-brand-lg sm:p-[26px]">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="mb-1 text-[0.85rem] font-medium text-slate-500">
                      Revenus encaissés — Décembre
                    </p>
                    <p className="font-display text-[clamp(1.55rem,2.5vw,1.9rem)] font-extrabold tracking-[-0.02em] text-slate-900">
                      1 285 000{' '}
                      <span className="text-[0.95rem] font-bold text-brand-700">
                        FCFA
                      </span>
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-success-bg px-3 py-1.5 text-[0.78rem] font-semibold text-success-text">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    100 % payés
                  </span>
                </div>

                {/* Progress bar */}
                <div
                  className="mb-5 h-2 overflow-hidden rounded-full bg-brand-50"
                  aria-hidden="true"
                >
                  <div className="animate-progress-grow h-full rounded-full bg-gradient-to-r from-brand-700 to-azure-500" />
                </div>

                {/* Property rows */}
                <div className="mb-5 grid gap-3">
                  {DASHBOARD_PROPERTIES.map((prop) => {
                    const Icon = prop.icon
                    return (
                      <div
                        key={prop.title}
                        className="flex flex-wrap items-center gap-3 rounded-[14px] border border-brand-100/80 bg-surface-tint px-3.5 py-3 transition-all duration-200 hover:translate-x-[3px] hover:border-brand-500 sm:flex-nowrap"
                      >
                        <div
                          className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px] border border-brand-100 bg-white text-brand-700"
                          aria-hidden="true"
                        >
                          <Icon className="h-[18px] w-[18px]" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <strong className="block truncate text-[0.92rem] font-semibold text-slate-900">
                            {prop.title}
                          </strong>
                          <span className="block text-[0.78rem] text-slate-500">
                            {prop.meta}
                          </span>
                        </div>
                        <span className="w-full pl-[52px] font-display text-[0.92rem] font-bold text-brand-800 sm:w-auto sm:whitespace-nowrap sm:pl-0">
                          {prop.price}
                        </span>
                      </div>
                    )
                  })}
                </div>

                {/* Dashboard footer */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap gap-1.5" aria-label="Moyens de paiement acceptés">
                    {['Orange Money', 'Moov Money', 'Virement'].map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full bg-brand-50 px-2.5 py-1 text-[0.73rem] font-semibold text-brand-800"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[0.75rem] font-semibold text-slate-500">
                    <ShieldCheck className="h-3.5 w-3.5 text-brand-600" />
                    Chiffré SSL
                  </span>
                </div>
              </div>

              {/* Floating diaspora badge */}
              <div
                className="mt-3.5 flex items-center justify-center gap-2.5 rounded-[14px] bg-brand-900 px-4 py-3 text-white shadow-[0_18px_36px_-14px_rgba(10,25,49,0.55)] lg:absolute lg:-bottom-6 lg:-left-6 lg:mt-0 lg:justify-start"
                aria-hidden="true"
              >
                <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-azure-400/20 text-azure-300">
                  <MapPin className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <strong className="block text-[0.85rem] leading-tight">
                    Suivi diaspora
                  </strong>
                  <span className="text-[0.75rem] text-slate-300">
                    Paris · Montréal · Abidjan
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          aria-labelledby="services-title"
          className="mx-auto max-w-[1180px] px-5 py-16 sm:px-6 lg:py-[92px]"
        >
          <div className="mx-auto mb-12 max-w-[680px] text-center lg:mb-[52px]">
            <span className="mb-3 inline-block rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.04em] text-brand-700">
              Pourquoi FasoBail
            </span>
            <h2
              id="services-title"
              className="mb-3.5 text-[clamp(1.85rem,3.2vw,2.5rem)] font-extrabold text-slate-900"
            >
              Tout ce qu'il faut pour louer l'esprit tranquille
            </h2>
            <p className="text-base text-slate-600 sm:text-[1.05rem]">
              Une équipe terrain à Ouagadougou associée à des outils numériques simples et sécurisés pour protéger votre patrimoine.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service) => {
              const Icon = service.icon
              return (
                <article
                  key={service.title}
                  className="service-card-item rounded-[20px] border border-slate-200 bg-white px-6 py-7 transition-all duration-200 hover:-translate-y-1 hover:border-brand-100 hover:shadow-brand-md"
                >
                  <div
                    className="mb-4 grid h-12 w-12 place-items-center rounded-[14px] bg-brand-50 text-brand-700"
                    aria-hidden="true"
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-[1.08rem] font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="text-[0.93rem] leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </article>
              )
            })}
          </div>
        </section>

        {/* Interactive Feature Modules (re-themed to exact blue/white reference) */}
        <div className="border-t border-slate-100 bg-white">
          <FeaturesSection />
        </div>

        {/* Pricing Section */}
        <section
          id="tarifs"
          aria-labelledby="pricing-title"
          className="border-y border-brand-100/70 bg-gradient-to-b from-surface-tint to-surface-pricing py-16 lg:py-[92px]"
        >
          <div className="mx-auto max-w-[1180px] px-5 sm:px-6">
            <div className="mx-auto mb-12 max-w-[680px] text-center lg:mb-[52px]">
              <span className="mb-3 inline-block rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.04em] text-brand-700">
                Tarifs transparents
              </span>
              <h2
                id="pricing-title"
                className="mb-3.5 text-[clamp(1.85rem,3.2vw,2.5rem)] font-extrabold text-slate-900"
              >
                Des offres adaptées à votre patrimoine
              </h2>
              <p className="text-base text-slate-600 sm:text-[1.05rem]">
                Un forfait mensuel fixe selon la taille de votre portefeuille à Ouagadougou — sans pourcentage caché sur vos loyers ni frais de reversement Mobile Money.
              </p>

              {/* Billing toggle */}
              <div
                className="mt-7 inline-flex items-center gap-1 rounded-full border border-brand-100 bg-white p-1.5 shadow-brand-sm"
                role="group"
                aria-label="Fréquence de facturation"
              >
                <button
                  type="button"
                  onClick={() => setBilling('monthly')}
                  aria-pressed={billing === 'monthly'}
                  className={`rounded-full px-[18px] py-2 text-[0.9rem] font-semibold transition-colors ${
                    billing === 'monthly'
                      ? 'bg-brand-700 text-white'
                      : 'bg-transparent text-slate-600 hover:text-brand-700'
                  }`}
                >
                  Mensuel
                </button>
                <button
                  type="button"
                  onClick={() => setBilling('annual')}
                  aria-pressed={billing === 'annual'}
                  className={`inline-flex items-center gap-1.5 rounded-full px-[18px] py-2 text-[0.9rem] font-semibold transition-colors ${
                    billing === 'annual'
                      ? 'bg-brand-700 text-white'
                      : 'bg-transparent text-slate-600 hover:text-brand-700'
                  }`}
                >
                  Annuel
                  <span
                    className={`rounded-full px-2 py-0.5 text-[0.72rem] font-bold ${
                      billing === 'annual'
                        ? 'bg-white/20 text-white'
                        : 'bg-azure-100 text-brand-800'
                    }`}
                  >
                    -15 %
                  </span>
                </button>
              </div>
            </div>

            <div className="pricing-cards-grid mx-auto grid max-w-[480px] grid-cols-1 gap-7 pt-3 lg:max-w-none lg:grid-cols-3 lg:items-stretch lg:gap-6">
              {PRICING_TIERS.map((tier) => (
                <article
                  key={tier.name}
                  className={`pricing-card-item relative flex flex-col rounded-[24px] bg-white px-7 py-[34px] transition-[border-color,box-shadow] duration-200 ${
                    tier.featured
                      ? 'border-2 border-brand-600 shadow-brand-featured lg:-mt-2 lg:mb-2'
                      : 'border border-slate-200 shadow-brand-sm hover:border-brand-100 hover:shadow-brand-md'
                  }`}
                >
                  {tier.featured && (
                    <span className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-br from-brand-600 to-azure-500 px-3.5 py-1 text-[0.78rem] font-bold text-white shadow-[0_8px_16px_-6px_rgba(29,78,216,0.5)]">
                      La plus populaire
                    </span>
                  )}

                  <div className="mb-6 border-b border-slate-100 pb-6">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-[1.35rem] font-extrabold text-slate-900">
                        {tier.name}
                      </h3>
                      <span className="shrink-0 whitespace-nowrap rounded-full bg-brand-50 px-3 py-1 font-mono text-[0.72rem] font-semibold text-brand-800">
                        {tier.badge}
                      </span>
                    </div>
                    <p className="min-h-[44px] text-[0.92rem] text-slate-600">
                      {tier.desc}
                    </p>
                    <div className="mt-5 flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-[2.35rem] font-extrabold leading-none tracking-[-0.03em] text-brand-900">
                        {billing === 'annual' ? tier.annual : tier.monthly}
                      </span>
                      <span className="text-[0.9rem] font-semibold text-slate-500">
                        FCFA / mois
                      </span>
                    </div>
                    <p className="mt-3 block w-fit rounded-lg bg-surface-tint px-2.5 py-1 text-[0.76rem] font-semibold leading-snug text-brand-700">
                      {tier.perUnitHint}
                    </p>
                    <p className="mt-2 text-[0.8rem] text-slate-500">
                      {billing === 'annual' ? tier.noteAnnual : tier.noteMonthly}
                    </p>
                  </div>

                  <p className="mb-3.5 text-[0.82rem] font-bold uppercase tracking-[0.04em] text-slate-500">
                    {tier.includesHeading}
                  </p>

                  <ul className="mb-8 grid flex-1 content-start gap-3.5">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[0.93rem] text-slate-700"
                      >
                        <Check className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand-600 stroke-[2.2]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => openQuoteModal(tier.name)}
                    className={`mt-auto w-full rounded-full px-5 py-3.5 text-[0.95rem] font-semibold ${
                      tier.featured ? 'btn-brand-primary' : 'btn-brand-secondary'
                    }`}
                  >
                    {tier.ctaLabel}
                  </button>
                </article>
              ))}
            </div>

            {/* Repères tarifaires rapides */}
            <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-[18px] border border-brand-100 bg-white px-5 py-4 shadow-brand-sm">
                <strong className="block font-display text-sm font-bold text-brand-900">
                  Forfait mensuel fixe
                </strong>
                <p className="mt-1 text-[0.85rem] text-slate-600">
                  Vous payez le prix du palier (5 000, 7 500 ou 15 000 FCFA), pas un prix multiplié par bien.
                </p>
              </div>
              <div className="rounded-[18px] border border-brand-100 bg-white px-5 py-4 shadow-brand-sm">
                <strong className="block font-display text-sm font-bold text-brand-900">
                  Évolution à tout moment
                </strong>
                <p className="mt-1 text-[0.85rem] text-slate-600">
                  Dès que vous dépassez 2 ou 6 biens, passez simplement à l’offre supérieure sans perte de données.
                </p>
              </div>
              <div className="rounded-[18px] border border-brand-100 bg-white px-5 py-4 shadow-brand-sm">
                <strong className="block font-display text-sm font-bold text-brand-900">
                  Frais &amp; résiliation clairs
                </strong>
                <p className="mt-1 text-[0.85rem] text-slate-600">
                  Reversements Mobile Money inclus. Résiliation possible avec un préavis de 30 jours.
                </p>
              </div>
            </div>

            {/* Tableau comparatif détaillé */}
            <div className="mt-10 overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-brand-sm">
              <div className="border-b border-slate-100 px-6 py-5 sm:px-7">
                <h3 className="text-lg font-extrabold text-slate-900">
                  Comparatif détaillé des offres
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Ce qui est inclus dans chaque formule en un coup d’œil.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 bg-surface-tint text-xs font-bold uppercase tracking-[0.04em] text-slate-600">
                      <th className="px-6 py-3.5 sm:px-7">Fonctionnalité</th>
                      <th className="px-4 py-3.5 text-center">
                        Essentiel
                        <span className="mt-0.5 block font-mono text-[0.7rem] font-medium normal-case text-brand-700">
                          {billing === 'annual' ? '4 250' : '5 000'} F/mois
                        </span>
                      </th>
                      <th className="bg-brand-50/70 px-4 py-3.5 text-center text-brand-800">
                        Sérénité
                        <span className="mt-0.5 block font-mono text-[0.7rem] font-medium normal-case text-brand-700">
                          {billing === 'annual' ? '6 375' : '7 500'} F/mois
                        </span>
                      </th>
                      <th className="px-4 py-3.5 text-center">
                        Patrimoine
                        <span className="mt-0.5 block font-mono text-[0.7rem] font-medium normal-case text-brand-700">
                          {billing === 'annual' ? '12 750' : '15 000'} F/mois
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRICING_COMPARISON.map((row) => {
                      const renderCell = (value) => {
                        if (value === true) {
                          return (
                            <span
                              className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-success-bg text-success-text"
                              aria-label="Inclus"
                            >
                              <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                            </span>
                          )
                        }
                        if (value === false) {
                          return (
                            <span
                              className="inline-flex items-center justify-center text-slate-300"
                              aria-label="Non inclus"
                            >
                              <Minus className="h-4 w-4" />
                            </span>
                          )
                        }
                        return (
                          <span className="font-semibold text-slate-800">
                            {value}
                          </span>
                        )
                      }

                      return (
                        <tr
                          key={row.label}
                          className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50/70"
                        >
                          <td className="px-6 py-3.5 font-medium text-slate-700 sm:px-7">
                            {row.label}
                          </td>
                          <td className="px-4 py-3.5 text-center">
                            {renderCell(row.essentiel)}
                          </td>
                          <td className="bg-brand-50/40 px-4 py-3.5 text-center">
                            {renderCell(row.serenite)}
                          </td>
                          <td className="px-4 py-3.5 text-center">
                            {renderCell(row.patrimoine)}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="mt-8 text-center text-[0.9rem] text-slate-600">
              Besoin d’un devis personnalisé pour un immeuble ou une SCI ?{' '}
              <button
                type="button"
                onClick={() => openQuoteModal('Patrimoine')}
                className="font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-800"
              >
                Parlons-en
              </button>
              .
            </p>
          </div>
        </section>

        {/* Testimonials Section */}
        <section
          id="temoignages"
          aria-labelledby="testimonials-title"
          className="mx-auto max-w-[1180px] px-5 py-16 sm:px-6 lg:py-[92px]"
        >
          <div className="mx-auto mb-12 max-w-[680px] text-center lg:mb-[52px]">
            <span className="mb-3 inline-block rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.04em] text-brand-700">
              Témoignages
            </span>
            <h2
              id="testimonials-title"
              className="mb-3.5 text-[clamp(1.85rem,3.2vw,2.5rem)] font-extrabold text-slate-900"
            >
              La confiance de nos propriétaires
            </h2>
            <p className="text-base text-slate-600 sm:text-[1.05rem]">
              Découvrez comment FasoBail accompagne les bailleurs à Ouagadougou et au sein de la diaspora.
            </p>
          </div>

          <div className="mx-auto grid max-w-[560px] grid-cols-1 gap-6 lg:max-w-none lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.author}
                className="testimonial-card-item flex flex-col justify-between rounded-[24px] border border-slate-200 bg-white px-7 py-8 shadow-brand-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-100 hover:shadow-brand-md"
              >
                <div>
                  <div
                    className="mb-4 flex gap-1 text-amber-500"
                    role="img"
                    aria-label="Note de 5 sur 5"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-[18px] w-[18px] fill-current" />
                    ))}
                  </div>
                  <blockquote className="mb-6 text-[0.96rem] leading-[1.65] text-slate-700">
                    {item.quote}
                  </blockquote>
                </div>

                <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br font-display text-[0.88rem] font-bold text-white ${item.avatarClass}`}
                    aria-hidden="true"
                  >
                    {item.initials}
                  </div>
                  <div>
                    <strong className="block text-[0.95rem] font-semibold text-slate-900">
                      {item.author}
                    </strong>
                    <span className="block text-[0.82rem] text-slate-500">
                      {item.role}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Final CTA Banner */}
        <section aria-labelledby="cta-title" className="pb-16 lg:pb-[92px]">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-6">
            <div className="cta-banner-bg cta-banner-anim flex flex-col items-center justify-between gap-8 rounded-[24px] px-7 py-10 text-center text-white shadow-brand-lg lg:flex-row lg:px-14 lg:py-12 lg:text-left">
              <div className="max-w-[600px]">
                <h2
                  id="cta-title"
                  className="mb-2.5 text-[clamp(1.6rem,2.8vw,2.15rem)] font-extrabold text-white"
                >
                  Prêt à simplifier la gestion de vos biens ?
                </h2>
                <p className="text-base text-brand-100 sm:text-[1.02rem]">
                  Planifiez un échange gratuit de 15 minutes avec un conseiller FasoBail à Ouagadougou ou par visioconférence.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openQuoteModal('Sérénité')}
                className="btn-brand-white shrink-0 rounded-full px-7 py-4 text-[0.98rem] font-semibold"
              >
                Demander un audit gratuit
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-brand-950 pt-[68px] text-slate-300">
        <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-10 px-5 pb-[52px] sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1.1fr] lg:gap-12">
          <div>
            <a href="#accueil" aria-label="FasoBail — Retour en haut">
              <BrandLogo light />
            </a>
            <p className="mb-6 mt-4 max-w-[380px] text-[0.93rem] leading-relaxed text-slate-400">
              Gérez vos locations, où que vous soyez. Votre partenaire de confiance pour une gestion locative transparente et sécurisée à Ouagadougou.
            </p>

            {/* Statut opérationnel discret */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="animate-live-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-200">
                Système Opérationnel
              </span>
            </div>

            <div className="flex items-center gap-2.5" aria-label="Réseaux sociaux">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FasoBail sur Facebook"
                className="grid h-10 w-10 place-items-center rounded-[12px] border border-white/10 bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-600"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.5-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2V10H7.5v3h2.6v8h3.4z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FasoBail sur LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-[12px] border border-white/10 bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-600"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M6.9 8.5a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM5.2 20h3.4V10H5.2v10zm5.5 0h3.4v-5.6c0-1.5.8-2.4 2.1-2.4 1.2 0 1.9.8 1.9 2.4V20h3.4v-6.4c0-3-1.6-4.4-3.8-4.4-1.8 0-2.8 1-3.3 1.8h-.1V10h-3.6v10z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FasoBail sur Instagram"
                className="grid h-10 w-10 place-items-center rounded-[12px] border border-white/10 bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-600"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://wa.me/22670000000"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contacter FasoBail sur WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-[12px] border border-white/10 bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-600"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.5a9.4 9.4 0 0 0-8 14.3L3 21.5l4.8-1a9.4 9.4 0 1 0 4.2-18zm0 17.2a7.8 7.8 0 0 1-4-1.1l-.3-.2-2.8.6.6-2.7-.2-.3A7.8 7.8 0 1 1 12 19.7zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.4 6.4 0 0 1-3.1-2.7c-.2-.2 0-.4.1-.5l.6-.7c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s1 2.5 1.1 2.7c.1.2 1.9 3 4.6 4.1 1.7.7 2.4.8 3.2.6.5-.1 1.4-.6 1.6-1.2.2-.5.2-1 .1-1.1-.1-.2-.3-.2-.5-.3z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="FasoBail sur X"
                className="grid h-10 w-10 place-items-center rounded-[12px] border border-white/10 bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-600"
              >
                <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                  <path d="M18.2 3h3.1l-6.8 7.8L22.5 21h-6.3l-4.9-6.4L5.7 21H2.6l7.3-8.3L2.2 3h6.4l4.4 5.9L18.2 3zm-1.1 16.1h1.7L7.6 4.8H5.7l11.4 14.3z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-base font-bold text-white">Navigation</h3>
            <ul className="grid gap-3 text-[0.93rem]">
              <li>
                <a href="#accueil" className="transition-colors hover:text-azure-300">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-azure-300">
                  Services
                </a>
              </li>
              <li>
                <a href="#fonctionnalites" className="transition-colors hover:text-azure-300">
                  Outils en direct
                </a>
              </li>
              <li>
                <a href="#tarifs" className="transition-colors hover:text-azure-300">
                  Tarifs
                </a>
              </li>
              <li>
                <a href="#temoignages" className="transition-colors hover:text-azure-300">
                  Témoignages
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-base font-bold text-white">Contacts</h3>
            <ul className="grid gap-3 text-[0.93rem]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-azure-300" />
                <span>
                  Avenue Kwame Nkrumah, Secteur 4
                  <br />
                  Ouagadougou, Burkina Faso
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-azure-300" />
                <a href="tel:+22625300000" className="transition-colors hover:text-azure-300">
                  +226 25 30 00 00
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-azure-300" />
                <a href="mailto:contact@fasobail.bf" className="transition-colors hover:text-azure-300">
                  contact@fasobail.bf
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-azure-300" />
                <span>Lun – Sam : 08h00 – 18h00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-5">
          <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-3 px-5 text-[0.85rem] text-slate-400 sm:px-6">
            <p>© {new Date().getFullYear()} FasoBail SARL — Tous droits réservés.</p>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setLegalKey('confidentialite')}
                className="transition-colors hover:text-white hover:underline"
              >
                Confidentialité
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setLegalKey('mentions')}
                className="transition-colors hover:text-white hover:underline"
              >
                Mentions légales
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modales */}
      <QuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        defaultPlan={selectedPlan}
        onSuccess={showToast}
      />

      <LegalModal legalKey={legalKey} onClose={() => setLegalKey(null)} />

      {/* Toast notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="animate-modal-in fixed bottom-6 right-6 z-[300] max-w-[360px] rounded-[14px] bg-brand-950 px-4 py-3 text-sm font-medium text-white shadow-brand-lg"
        >
          {toastMsg}
        </div>
      )}
    </div>
  )
}
