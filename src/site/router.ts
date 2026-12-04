import { useEffect, useState } from 'react'
import { LIGNEES, type Lignee, planeteParAnnee } from '../data/musee'

export type Route =
  | { name: 'galaxie' }
  | { name: 'planete'; annee: number }
  | { name: 'evolution'; lignee: Lignee }
  | { name: 'recherche' }
  | { name: 'quiz' }
  | { name: 'livre' }

export function parse(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  if (parts[0] === 'planete' && planeteParAnnee(Number(parts[1]))) return { name: 'planete', annee: Number(parts[1]) }
  if (parts[0] === 'evolution') {
    const l = (parts[1] ?? 'telephone') as Lignee
    return { name: 'evolution', lignee: l in LIGNEES ? l : 'telephone' }
  }
  if (parts[0] === 'recherche') return { name: 'recherche' }
  if (parts[0] === 'quiz') return { name: 'quiz' }
  if (parts[0] === 'livre-dor') return { name: 'livre' }
  return { name: 'galaxie' }
}

export const href = {
  galaxie: '#/',
  planete: (annee: number) => `#/planete/${annee}`,
  evolution: (l: Lignee) => `#/evolution/${l}`,
  recherche: '#/recherche',
  quiz: '#/quiz',
  livre: '#/livre-dor',
}

export const navigate = (h: string) => {
  window.location.hash = h
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash))
  useEffect(() => {
    const on = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
