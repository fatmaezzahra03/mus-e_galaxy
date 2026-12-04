import type { CharacterId, Mood } from './types'
import { Earth } from './Earth'

interface FaceProps {
  mood: Mood
  lx: number
  rx: number
  ey: number
  my: number
  mw?: number
  color?: string
}

function Face({ mood, lx, rx, ey, my, mw = 14, color = '#2C2C2A' }: FaceProps) {
  const mx = (lx + rx) / 2
  const eye = (cx: number) => {
    if (mood === 'happy')
      return <path d={`M${cx - 6} ${ey + 2} Q${cx} ${ey - 7} ${cx + 6} ${ey + 2}`} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
    if (mood === 'sleepy')
      return <path d={`M${cx - 6} ${ey} L${cx + 6} ${ey}`} stroke={color} strokeWidth="3" strokeLinecap="round" />
    const r = mood === 'alert' ? 7 : 5
    return (
      <>
        <circle cx={cx} cy={ey} r={r} fill={color} />
        <circle cx={cx + 1.5} cy={ey - 2} r="1.8" fill="#fff" />
      </>
    )
  }
  const mouth =
    mood === 'happy' ? `M${mx - mw / 2} ${my} Q${mx} ${my + 12} ${mx + mw / 2} ${my}`
    : mood === 'alert' ? `M${mx - 5} ${my + 4} Q${mx} ${my - 2} ${mx + 5} ${my + 4}`
    : mood === 'sleepy' ? `M${mx - 5} ${my + 2} L${mx + 5} ${my + 2}`
    : `M${mx - mw / 2} ${my} Q${mx} ${my + 6} ${mx + mw / 2} ${my}`
  return (
    <g>
      {eye(lx)}
      {eye(rx)}
      {mood === 'alert' && (
        <path d={`M${lx - 8} ${ey - 11} L${lx + 6} ${ey - 8} M${rx + 8} ${ey - 11} L${rx - 6} ${ey - 8}`} stroke={color} strokeWidth="3" strokeLinecap="round" />
      )}
      <path d={mouth} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

function Hibou({ mood }: { mood: Mood }) {
  const big = mood === 'sleepy' ? 0 : 1
  return (
    <>
      <path d="M32 40 L38 18 L52 36 Z" fill="#8B6B4A" />
      <path d="M88 40 L82 18 L68 36 Z" fill="#8B6B4A" />
      <ellipse cx="60" cy="68" rx="38" ry="44" fill="#8B6B4A" />
      <ellipse cx="60" cy="82" rx="24" ry="30" fill="#D9C3A0" />
      <circle cx="46" cy="56" r="13" fill="#fff" />
      <circle cx="74" cy="56" r="13" fill="#fff" />
      {big ? (
        <>
          <circle cx="46" cy="58" r={mood === 'alert' ? 8 : 6} fill="#2C2C2A" />
          <circle cx="74" cy="58" r={mood === 'alert' ? 8 : 6} fill="#2C2C2A" />
          <circle cx="48" cy="55" r="2" fill="#fff" />
          <circle cx="76" cy="55" r="2" fill="#fff" />
        </>
      ) : (
        <path d="M38 58 L54 58 M66 58 L82 58" stroke="#2C2C2A" strokeWidth="3" strokeLinecap="round" />
      )}
      {mood === 'happy' && (
        <>
          <path d="M38 62 Q46 52 54 62" fill="none" stroke="#2C2C2A" strokeWidth="3" strokeLinecap="round" />
          <path d="M66 62 Q74 52 82 62" fill="none" stroke="#2C2C2A" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      <path d="M54 68 L66 68 L60 80 Z" fill="#E8A33D" />
      <path d="M22 80 Q10 92 18 114 Q30 104 34 90 Z" fill="#6E5238" />
      <path d="M98 80 Q110 92 102 114 Q90 104 86 90 Z" fill="#6E5238" />
      <path d="M50 110 L50 116 M70 110 L70 116" stroke="#E8A33D" strokeWidth="4" strokeLinecap="round" />
      <path d="M40 30 L80 30 L60 18 Z" fill="#2C2C2A" />
      <rect x="38" y="29" width="44" height="4" rx="2" fill="#2C2C2A" />
    </>
  )
}

function Tic({ mood }: { mood: Mood }) {
  return (
    <>
      <path d="M32 24 L24 10 M88 24 L96 10" stroke="#534AB7" strokeWidth="4" strokeLinecap="round" />
      <circle cx="22" cy="8" r="7" fill="#AFA9EC" />
      <circle cx="98" cy="8" r="7" fill="#AFA9EC" />
      <circle cx="60" cy="62" r="46" fill="#EEEDFE" stroke="#534AB7" strokeWidth="4" />
      <circle cx="60" cy="62" r="36" fill="#fff" />
      <path d="M60 30 L60 35 M60 89 L60 94 M28 62 L33 62 M87 62 L92 62" stroke="#534AB7" strokeWidth="3" strokeLinecap="round" />
      <path d="M60 62 L60 42 M60 62 L74 70" stroke="#3C3489" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
      <Face mood={mood} lx={47} rx={73} ey={58} my={76} color="#2C2C2A" />
      <path d="M44 106 L40 118 M76 106 L80 118" stroke="#534AB7" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="38" cy="119" rx="10" ry="4" fill="#534AB7" />
      <ellipse cx="82" cy="119" rx="10" ry="4" fill="#534AB7" />
    </>
  )
}

function Capsule({ mood }: { mood: Mood }) {
  return (
    <>
      <rect x="28" y="10" width="64" height="104" rx="32" fill="#B5D4F4" stroke="#185FA5" strokeWidth="4" />
      <rect x="28" y="50" width="64" height="8" fill="#185FA5" />
      <rect x="38" y="18" width="44" height="26" rx="13" fill="#E6F1FB" />
      <Face mood={mood} lx={46} rx={74} ey={78} my={92} color="#2C2C2A" />
      <circle cx="60" cy="67" r="3" fill="#185FA5" />
      <rect x="12" y="76" width="12" height="6" rx="3" fill="#185FA5" />
      <rect x="96" y="76" width="12" height="6" rx="3" fill="#185FA5" />
      <path d="M46 114 L42 124 M74 114 L78 124" stroke="#185FA5" strokeWidth="5" strokeLinecap="round" />
    </>
  )
}

const CHARACTERS: Record<Exclude<CharacterId, 'terre'>, { label: string; body: (p: { mood: Mood }) => JSX.Element }> = {
  hibou: { label: 'Hibou-gardien', body: Hibou },
  tic: { label: 'Horloge Tic', body: Tic },
  capsule: { label: 'Capsule', body: Capsule },
}

const LABELS: Record<CharacterId, string> = {
  terre: 'Terre de nuit',
  hibou: CHARACTERS.hibou.label,
  tic: CHARACTERS.tic.label,
  capsule: CHARACTERS.capsule.label,
}

export const CHARACTER_IDS = Object.keys(LABELS) as CharacterId[]
export const characterLabel = (id: CharacterId) => LABELS[id]

export function Character({ id, mood, speaking }: { id: CharacterId; mood: Mood; speaking: boolean }) {
  if (id === 'terre') return <Earth mood={mood} speaking={speaking} />
  const Body = CHARACTERS[id].body
  return (
    <svg viewBox="0 0 120 130" width="100%" height="100%" aria-hidden="true" focusable="false">
      <Body mood={mood} />
    </svg>
  )
}
