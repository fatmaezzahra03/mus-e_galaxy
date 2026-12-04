export type Level = 'discrete' | 'normal' | 'chatty'
export type CharacterId = 'terre' | 'hibou' | 'tic' | 'capsule'
export type Mood = 'neutral' | 'happy' | 'alert' | 'sleepy'

/**
 * galaxy  : arrivée sur la vue galaxie (accueil)
 * travel  : clic sur une planète, pendant la transition
 * page    : arrivée sur une planète (une époque)
 * evolution : page « évolution » d'une lignée de machines
 * help    : astuce clavier
 * error   : champ manquant, recherche sans résultat
 * success : quiz réussi, livre d'or signé, tour terminé
 * idle    : inactivité (automatique)
 */
export type EventType = 'galaxy' | 'travel' | 'page' | 'evolution' | 'help' | 'error' | 'success' | 'idle'

export interface EventPayload {
  /** Nom de la planète */
  lieu?: string
  /** Période de la planète, ex. « 2026-2035 » */
  periode?: string
  /** Nombre d'inventions sur la planète */
  count?: number
  /** Champ de formulaire manquant (error) */
  field?: string
  /** Recherche sans résultat (error) */
  query?: string
  /** Type de réussite (success) ou d'erreur ('quiz' = mauvaise réponse) */
  kind?: 'quiz' | 'livre' | 'tour'
  /** Planète d'une époque imaginée (futur) */
  imagine?: boolean
}

export interface MascotteAction {
  label: string
  run: () => void
}

export interface Message {
  id: number
  text: string
  mood: Mood
  action?: MascotteAction
}

export interface Settings {
  level: Level
  /** Mode volontairement insistant, pour comparer */
  clippy: boolean
  muted: boolean
  minimized: boolean
  /** Lecture à voix haute des messages (synthèse vocale du navigateur) */
  voice: boolean
  /** Nom de la voix choisie ; null = automatique (la plus naturelle) */
  voiceName: string | null
  character: CharacterId
}

export const DEFAULT_SETTINGS: Settings = {
  level: 'normal',
  clippy: false,
  muted: false,
  minimized: false,
  voice: false,
  voiceName: null,
  character: 'terre',
}

export const LEVELS: Level[] = ['discrete', 'normal', 'chatty']
