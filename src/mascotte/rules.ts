import type { EventType, Level, Settings } from './types'

/** Événements autorisés selon le niveau d'intrusion */
const ALLOWED: Record<Level, EventType[]> = {
  discrete: ['error'],
  normal: ['error', 'galaxy', 'travel', 'page', 'evolution', 'help', 'success'],
  chatty: ['error', 'galaxy', 'travel', 'page', 'evolution', 'help', 'success', 'idle'],
}

/** Réponses directes à une action de l'utilisateur : jamais retardées */
const IMMEDIATE: EventType[] = ['error', 'success', 'travel', 'page', 'evolution', 'help']

/** Délai minimum avant un message non sollicité (galaxie, inactivité) */
const MIN_GAP_MS: Record<Level, number> = {
  discrete: 8000,
  normal: 4000,
  chatty: 1500,
}

export function isAllowed(type: EventType, s: Settings): boolean {
  if (s.muted) return false
  if (s.clippy) return true
  return ALLOWED[s.level].includes(type)
}

export function minGap(type: EventType, s: Settings): number {
  if (IMMEDIATE.includes(type) || s.clippy) return 0
  return MIN_GAP_MS[s.level]
}

/** Délai d'inactivité avant message, ou null si désactivé */
export function idleDelay(s: Settings, defaultMs: number): number | null {
  if (s.muted) return null
  if (s.clippy) return Math.min(defaultMs, 8000)
  return s.level === 'chatty' ? defaultMs : null
}
