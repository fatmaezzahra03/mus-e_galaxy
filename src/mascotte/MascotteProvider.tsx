import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { buildDraft } from './messages'
import { idleDelay, isAllowed, minGap } from './rules'
import { pickVoice, speak, useFrenchVoices, voiceSupported } from './voices'
import {
  DEFAULT_SETTINGS,
  LEVELS,
  type CharacterId,
  type EventPayload,
  type EventType,
  type Message,
  type Settings,
} from './types'

const STORAGE_KEY = 'mascotte:settings:v2'

const AUTO_HIDE_MS = 12000

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS
    const p = JSON.parse(raw) as Partial<Settings>
    const characters: CharacterId[] = ['terre', 'hibou', 'tic', 'capsule']
    return {
      level: LEVELS.includes(p.level as never) ? p.level! : DEFAULT_SETTINGS.level,
      clippy: !!p.clippy,
      muted: !!p.muted,
      minimized: !!p.minimized,
      voice: !!p.voice,
      voiceName: typeof p.voiceName === 'string' ? p.voiceName : null,
      character: characters.includes(p.character as never) ? p.character! : DEFAULT_SETTINGS.character,
    }
  } catch {
    return DEFAULT_SETTINGS
  }
}

function saveSettings(s: Settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s))
  } catch {
    /* stockage indisponible : on continue sans mémoriser */
  }
}

export interface MascotteContextValue {
  settings: Settings
  update: (patch: Partial<Settings>) => void
  message: Message | null
  dismiss: () => void
  /** Renvoie true si le message a été affiché */
  notify: (type: EventType, payload?: EventPayload) => boolean
  runAction: () => void
  /** Voix françaises disponibles, triées de la plus naturelle à la moins naturelle */
  voices: SpeechSynthesisVoice[]
  /** Lit une phrase d'essai avec la voix choisie */
  testVoice: () => void
}

export const MascotteContext = createContext<MascotteContextValue | null>(null)

interface Props {
  children: ReactNode
  /** Appelée par l'action « Visite guidée » et par la touche G */
  onGuidedTour?: () => void
  /** Inactivité avant message (niveau « bavarde »), 30 s par défaut */
  idleMs?: number
}

function isTypingTarget(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false
  const tag = el.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable
}

export function MascotteProvider({ children, onGuidedTour, idleMs = 30000 }: Props) {
  const [settings, setSettings] = useState<Settings>(loadSettings)
  const [message, setMessage] = useState<Message | null>(null)

  const settingsRef = useRef(settings)
  settingsRef.current = settings
  const tourRef = useRef(onGuidedTour)
  tourRef.current = onGuidedTour

  const lastShownAt = useRef(0)
  const lastText = useRef<string | undefined>(undefined)
  const nextId = useRef(1)
  const hideTimer = useRef<number | undefined>(undefined)

  const dismiss = useCallback(() => {
    window.clearTimeout(hideTimer.current)
    setMessage(null)
  }, [])

  const update = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch }
      saveSettings(next)
      return next
    })
    if (patch.muted) {
      window.clearTimeout(hideTimer.current)
      setMessage(null)
    }
  }, [])

  const notify = useCallback((type: EventType, payload: EventPayload = {}) => {
    const s = settingsRef.current
    if (!isAllowed(type, s)) return false
    const now = Date.now()
    if (now - lastShownAt.current < minGap(type, s)) return false

    const draft = buildDraft(type, payload, s.clippy, lastText.current)
    const action =
      draft.actionKey === 'guidedTour' && tourRef.current && draft.actionLabel
        ? { label: draft.actionLabel, run: () => tourRef.current?.() }
        : undefined

    lastShownAt.current = now
    lastText.current = draft.text
    window.clearTimeout(hideTimer.current)
    setMessage({ id: nextId.current++, text: draft.text, mood: draft.mood, action })
    if (!s.clippy) {
      hideTimer.current = window.setTimeout(() => setMessage(null), AUTO_HIDE_MS)
    }
    return true
  }, [])

  const messageRef = useRef<Message | null>(null)
  messageRef.current = message

  const runAction = useCallback(() => {
    messageRef.current?.action?.run()
    window.clearTimeout(hideTimer.current)
    setMessage(null)
  }, [])

  // Inactivité
  useEffect(() => {
    const delay = idleDelay(settings, idleMs)
    if (delay === null) return
    let timer: number | undefined
    const arm = () => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        notify('idle')
        if (settingsRef.current.clippy) arm()
      }, delay)
    }
    const events = ['pointerdown', 'pointermove', 'keydown', 'scroll'] as const
    events.forEach((e) => window.addEventListener(e, arm, { passive: true }))
    arm()
    return () => {
      window.clearTimeout(timer)
      events.forEach((e) => window.removeEventListener(e, arm))
    }
  }, [settings, idleMs, notify])

  // Raccourci G
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'g' || e.ctrlKey || e.metaKey || e.altKey) return
      if (isTypingTarget(e.target) || !tourRef.current) return
      tourRef.current()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => () => window.clearTimeout(hideTimer.current), [])

  // Voix : lit chaque nouveau message si l'option est activée
  const voices = useFrenchVoices()
  useEffect(() => {
    if (!voiceSupported) return
    if (!message || !settings.voice || settings.muted) {
      window.speechSynthesis.cancel()
      return
    }
    speak(message.text, pickVoice(voices, settings.voiceName))
    // la liste des voix peut arriver après le message : on ne relit pas pour autant
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [message, settings.voice, settings.muted])

  const testVoice = useCallback(() => {
    speak('Bonjour, je suis la Terre. Je vais te guider dans la galaxie du temps.', pickVoice(voices, settingsRef.current.voiceName))
  }, [voices])

  useEffect(() => () => { if (voiceSupported) window.speechSynthesis.cancel() }, [])

  const value = useMemo<MascotteContextValue>(
    () => ({ settings, update, message, dismiss, notify, runAction, voices, testVoice }),
    [settings, update, message, dismiss, notify, runAction, voices, testVoice],
  )

  return <MascotteContext.Provider value={value}>{children}</MascotteContext.Provider>
}
