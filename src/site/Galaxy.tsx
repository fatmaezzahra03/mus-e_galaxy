import { useRef, type KeyboardEvent } from 'react'
import { PLANETES } from '../data/musee'
import { useMascotte } from '../mascotte'

interface Props {
  onTravel: (annee: number) => void
  traveling: boolean
  visited: Set<number>
}

export function Galaxy({ onTravel, traveling, visited }: Props) {
  const { notify } = useMascotte()
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const helpShown = useRef(false)
  const keyboard = useRef(false)

  const onKey = (e: KeyboardEvent<HTMLUListElement>) => {
    if (e.key === 'Tab') keyboard.current = true
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const i = refs.current.findIndex((b) => b === document.activeElement)
    const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + PLANETES.length) % PLANETES.length
    refs.current[n]?.focus()
  }

  // Astuce clavier : une seule fois, pour quelqu'un qui navigue au clavier
  const onFocus = () => {
    if (!helpShown.current && (keyboard.current || document.activeElement?.matches(':focus-visible'))) {
      helpShown.current = notify('help')
    }
  }

  return (
    <section aria-labelledby="galaxie-titre" className="galaxy">
      <h1 id="galaxie-titre">La galaxie du temps</h1>
      <p className="galaxy__intro">
        Chaque planète est une année. De 2008 à 2046, suis l’évolution des technologies, du réel jusqu’au futur imaginé.
      </p>
      <div className="galaxy__space">
        <svg className="galaxy__orbit" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 140 C 200 40, 400 40, 500 100 S 800 170, 1000 60" fill="none" />
        </svg>
        <ul className="galaxy__planets" onKeyDown={onKey} onFocus={onFocus} aria-label="Planètes, de 2008 à 2046">
          {PLANETES.map((p, i) => (
            <li key={p.annee} className={`galaxy__item galaxy__item--${i % 2 ? 'low' : 'high'}`}>
              <button
                type="button"
                ref={(el) => (refs.current[i] = el)}
                className="planet"
                data-statut={p.statut}
                style={{ ['--c' as string]: p.couleur, ['--s' as string]: `${74 + i * 10}px` }}
                onClick={() => onTravel(p.annee)}
                disabled={traveling}
                aria-label={`Planète ${p.annee}, ${p.nom}, époque ${p.statut}${visited.has(p.annee) ? ', visitée' : ''}`}
              >
                <span className="planet__sphere" aria-hidden="true" />
                <span className="planet__year">{p.annee}</span>
                <span className="planet__name">{p.nom}</span>
                <span className="planet__badge">{p.statut === 'imaginé' ? 'Imaginé' : 'Réel'}{visited.has(p.annee) ? ' · visitée' : ''}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
