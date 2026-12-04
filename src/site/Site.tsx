import { useEffect, useRef, useState } from 'react'
import { PLANETES, planeteParAnnee } from '../data/musee'
import { Mascotte, MascotteProvider, useMascotte } from '../mascotte'
import { Galaxy } from './Galaxy'
import { Planet } from './Planet'
import { Evolution } from './Evolution'
import { Search } from './Search'
import { Quiz } from './Quiz'
import { Guestbook } from './Guestbook'
import { href, navigate, useRoute, type Route } from './router'
import { evolution, LIGNEES } from '../data/musee'
import './site.css'

const TRAVEL_MS = 1200
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const isTyping = (el: EventTarget | null) =>
  el instanceof HTMLElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName)

export function Site() {
  const [tourStep, setTourStep] = useState<number | null>(null)
  return (
    <MascotteProvider onGuidedTour={() => setTourStep(0)} idleMs={30000}>
      <Musee tourStep={tourStep} setTourStep={setTourStep} />
      <Mascotte />
    </MascotteProvider>
  )
}

function Musee({ tourStep, setTourStep }: { tourStep: number | null; setTourStep: (n: number | null) => void }) {
  const route = useRoute()
  const { notify } = useMascotte()
  const [traveling, setTraveling] = useState(false)
  const visited = useRef<Set<number>>(new Set())
  const mainRef = useRef<HTMLElement>(null)

  // La mascotte réagit à chaque page
  useEffect(() => {
    announce(route, notify, visited.current)
    mainRef.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [route, notify])

  // Voyage vers une planète, avec transition
  const travel = (annee: number) => {
    if (traveling) return
    notify('travel', { periode: String(annee) })
    if (reducedMotion()) return navigate(href.planete(annee))
    setTraveling(true)
    window.setTimeout(() => {
      setTraveling(false)
      navigate(href.planete(annee))
    }, TRAVEL_MS)
  }

  // Voyage guidé (touche G ou lien de la mascotte)
  useEffect(() => {
    if (tourStep === null) return
    if (tourStep >= PLANETES.length) return setTourStep(null)
    travel(PLANETES[tourStep].annee)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourStep])

  // Échap = retour à la galaxie
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isTyping(e.target) && route.name !== 'galaxie') navigate(href.galaxie)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [route])

  return (
    <div className="site">
      <a className="site__skip" href="#contenu" onClick={(e) => { e.preventDefault(); mainRef.current?.focus() }}>
        Aller au contenu
      </a>
      <header className="site__header">
        <a className="site__logo" href={href.galaxie}>Musée Galaxy</a>
        <nav aria-label="Navigation principale">
          <a href={href.galaxie} aria-current={route.name === 'galaxie' ? 'page' : undefined}>Galaxie</a>
          <a href={href.evolution('telephone')} aria-current={route.name === 'evolution' ? 'page' : undefined}>Évolutions</a>
          <a href={href.recherche} aria-current={route.name === 'recherche' ? 'page' : undefined}>Recherche</a>
          <a href={href.quiz} aria-current={route.name === 'quiz' ? 'page' : undefined}>Quiz</a>
          <a href={href.livre} aria-current={route.name === 'livre' ? 'page' : undefined}>Livre d’or</a>
        </nav>
      </header>

      {traveling && <div className="site__warp" aria-hidden="true" />}

      {tourStep !== null && tourStep < PLANETES.length && (
        <section className="site__tour" role="region" aria-label="Voyage guidé">
          <span>Voyage guidé : planète {tourStep + 1} / {PLANETES.length}</span>
          {tourStep < PLANETES.length - 1 && (
            <button type="button" onClick={() => setTourStep(tourStep + 1)}>Planète suivante</button>
          )}
          <button type="button" onClick={() => setTourStep(null)}>Terminer</button>
        </section>
      )}

      <main id="contenu" ref={mainRef} tabIndex={-1} className="site__main">
        {route.name === 'galaxie' && <Galaxy onTravel={travel} traveling={traveling} visited={visited.current} />}
        {route.name === 'planete' && <Planet annee={route.annee} />}
        {route.name === 'evolution' && <Evolution lignee={route.lignee} />}
        {route.name === 'recherche' && <Search />}
        {route.name === 'quiz' && <Quiz />}
        {route.name === 'livre' && <Guestbook />}
      </main>

      <footer className="site__footer">
        Musée Galaxy · Nuit de l’Info 2026 · Époques 2035 et 2046 imaginées
      </footer>
    </div>
  )
}

function announce(route: Route, notify: ReturnType<typeof useMascotte>['notify'], visited: Set<number>) {
  switch (route.name) {
    case 'galaxie':
      return notify('galaxy')
    case 'planete': {
      const p = planeteParAnnee(route.annee)!
      notify('page', { lieu: p.nom, periode: String(p.annee), count: p.machines.length, imagine: p.statut === 'imaginé' })
      const before = visited.size
      visited.add(p.annee)
      if (visited.size === PLANETES.length && before < PLANETES.length) {
        window.setTimeout(() => notify('success', { kind: 'tour' }), 3000)
      }
      return
    }
    case 'evolution': {
      const etapes = evolution(route.lignee)
      return notify('evolution', {
        lieu: LIGNEES[route.lignee].label,
        periode: `${etapes[0].planete.annee} à ${etapes[etapes.length - 1].planete.annee}`,
        count: etapes.length,
      })
    }
  }
}
