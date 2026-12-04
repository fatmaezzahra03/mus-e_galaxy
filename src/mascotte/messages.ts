import type { EventPayload, EventType, Mood } from './types'

/* =====================================================================
 * PAROLES DE LA MASCOTTE — à modifier ici uniquement.
 * {lieu} {periode} {count} {field} {query} sont remplacés automatiquement.
 * Plusieurs phrases dans une liste = la mascotte varie (jamais 2 fois de suite la même).
 * ===================================================================== */
export const TEXTS = {
  galaxy: [
    'Bienvenue dans le Musée Galaxy ! Chaque planète est une année : clique sur l’une d’elles pour voyager dans le temps.',
  ],
  travel: [
    'Décollage vers {periode}… Accroche-toi !',
    'Cap sur la planète {periode}. Moteurs temporels allumés.',
  ],
  page: [
    'Planète {periode}, « {lieu} » : {count} machines. Clique sur une lignée pour suivre son évolution.',
    'Atterrissage réussi en {periode}. {count} machines t’attendent.',
  ],
  imagineSuffix: ' Attention : cette époque est imaginée, c’est notre vision du futur.',
  evolution: [
    '{lieu} : {count} étapes, de {periode}. Les étapes en pointillés sont imaginées.',
  ],
  help: [
    'Astuce : flèches ← → pour changer de planète, Entrée pour atterrir, Échap pour revenir à la galaxie.',
  ],
  errorField: ['Il manque {field}. Remplis ce champ puis réessaie.'],
  errorSearch: ['Aucune machine ne correspond à « {query} ». Essaie « fusée », « IA » ou « téléphone ».'],
  errorQuiz: ['Presque ! Indice : regarde l’année des planètes sur la galaxie.'],
  errorOther: ['Une erreur est survenue. Vérifie les champs en rouge.'],
  successQuiz: ['Bonne réponse ! Tu connais bien ta galaxie.'],
  successLivre: ['Merci ! Ton message voyagera jusqu’en 2046.'],
  successTour: ['Tour de la galaxie terminé ! Tu gagnes le badge Voyageur du temps.'],
  successOther: ['Mission réussie !'],
  idle: ['Perdu dans l’espace ? Appuie sur G pour un voyage guidé, de 2008 à 2046.'],
  idleClippy: [
    'Allô la Terre ? Tu es toujours là ?',
    'Hé ! Tu veux voyager ? Vraiment ? Sûr ?',
    'Ça fait un moment… Appuie sur G, c’est génial !',
  ],
}

/** Noms lisibles des champs de formulaire */
export const FIELD_LABELS: Record<string, string> = {
  nom: 'ton nom',
  message: 'ton message',
  reponse: 'une réponse',
  mot: 'un mot-clé',
}

/* ===================================================================== */

export interface Draft {
  text: string
  mood: Mood
  actionLabel?: string
  actionKey?: 'guidedTour'
}

function fill(template: string, p: EventPayload): string {
  const field = p.field ? FIELD_LABELS[p.field] ?? p.field : ''
  return template
    .replace(/\{lieu\}/g, p.lieu ?? 'cette planète')
    .replace(/\{periode\}/g, p.periode ?? 'une autre époque')
    .replace(/\{count\}/g, String(p.count ?? 0))
    .replace(/\{field\}/g, field)
    .replace(/\{query\}/g, p.query ?? '')
}

function pick(list: string[], p: EventPayload, last?: string): string {
  const filled = list.map((t) => fill(t, p))
  const choices = filled.length > 1 ? filled.filter((t) => t !== last) : filled
  return choices[Math.floor(Math.random() * choices.length)]
}

const TOUR = { actionLabel: 'Voyage guidé', actionKey: 'guidedTour' as const }

export function buildDraft(type: EventType, p: EventPayload, clippy: boolean, last?: string): Draft {
  switch (type) {
    case 'galaxy':
      return { text: pick(TEXTS.galaxy, p, last), mood: 'happy', ...TOUR }
    case 'travel':
      return { text: pick(TEXTS.travel, p, last), mood: 'happy' }
    case 'page':
      return { text: pick(TEXTS.page, p, last) + (p.imagine ? TEXTS.imagineSuffix : ''), mood: 'neutral' }
    case 'evolution':
      return { text: pick(TEXTS.evolution, p, last), mood: 'neutral' }
    case 'help':
      return { text: pick(TEXTS.help, p, last), mood: 'neutral' }
    case 'error': {
      const list =
        p.query !== undefined ? TEXTS.errorSearch
        : p.kind === 'quiz' ? TEXTS.errorQuiz
        : p.field ? TEXTS.errorField
        : TEXTS.errorOther
      return { text: pick(list, p, last), mood: 'alert' }
    }
    case 'success': {
      const list =
        p.kind === 'quiz' ? TEXTS.successQuiz
        : p.kind === 'livre' ? TEXTS.successLivre
        : p.kind === 'tour' ? TEXTS.successTour
        : TEXTS.successOther
      return { text: pick(list, p, last), mood: 'happy' }
    }
    case 'idle':
      return clippy
        ? { text: pick(TEXTS.idleClippy, p, last), mood: 'alert', ...TOUR }
        : { text: pick(TEXTS.idle, p, last), mood: 'sleepy', ...TOUR }
  }
}
