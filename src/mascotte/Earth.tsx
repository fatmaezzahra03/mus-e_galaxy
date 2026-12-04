import type { Mood } from './types'
import './earth.css'

interface Props {
  mood: Mood
  /** true quand une bulle est affichée : les lumières des villes s'intensifient */
  speaking: boolean
}

/**
 * Terre vue de nuit qui tourne.
 * Texture : public/earth-night.jpg si présente, sinon public/earth-night-fallback.jpg.
 */
export function Earth({ mood, speaking }: Props) {
  return (
    <div className="earth" data-mood={mood} data-speaking={speaking} aria-hidden="true">
      <div className="earth__map" />
      <div className="earth__shade" />
    </div>
  )
}
