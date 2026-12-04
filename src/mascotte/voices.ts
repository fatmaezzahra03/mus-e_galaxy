import { useEffect, useState } from 'react'

export const voiceSupported =
  typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window

/** Plus le score est haut, plus la voix est naturelle (voix neuronales Edge, voix Google…) */
export function voiceScore(v: SpeechSynthesisVoice): number {
  const n = v.name.toLowerCase()
  let s = 0
  if (n.includes('natural') || n.includes('neural')) s += 100
  if (n.includes('online')) s += 60
  if (n.includes('google')) s += 50
  if (v.lang.toLowerCase() === 'fr-fr') s += 10
  if (!v.localService) s += 5
  return s
}

export const isNatural = (v: SpeechSynthesisVoice) => voiceScore(v) >= 50

/** Voix françaises disponibles, de la plus naturelle à la moins naturelle */
export function useFrenchVoices(): SpeechSynthesisVoice[] {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  useEffect(() => {
    if (!voiceSupported) return
    const synth = window.speechSynthesis
    const load = () =>
      setVoices(
        synth
          .getVoices()
          .filter((v) => v.lang.toLowerCase().startsWith('fr'))
          .sort((a, b) => voiceScore(b) - voiceScore(a)),
      )
    load()
    synth.addEventListener('voiceschanged', load)
    return () => synth.removeEventListener('voiceschanged', load)
  }, [])
  return voices
}

/** Voix choisie par l'utilisateur, sinon la plus naturelle */
export function pickVoice(voices: SpeechSynthesisVoice[], name: string | null) {
  return (name && voices.find((v) => v.name === name)) || voices[0]
}

export function speak(text: string, voice?: SpeechSynthesisVoice) {
  if (!voiceSupported) return
  const synth = window.speechSynthesis
  synth.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = voice?.lang ?? 'fr-FR'
  if (voice) u.voice = voice
  u.rate = 1
  synth.speak(u)
}
