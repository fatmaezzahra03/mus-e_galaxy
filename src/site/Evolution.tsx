import { evolution, LIGNEES, type Lignee } from '../data/musee'
import { href } from './router'

export function Evolution({ lignee }: { lignee: Lignee }) {
  const etapes = evolution(lignee)
  return (
    <article className="page" aria-labelledby="evo-titre">
      <h1 id="evo-titre">{LIGNEES[lignee].titre}</h1>
      <nav aria-label="Lignées" className="chips">
        {(Object.keys(LIGNEES) as Lignee[]).map((l) => (
          <a key={l} href={href.evolution(l)} className="chip chip--link" aria-current={l === lignee ? 'page' : undefined}>
            {LIGNEES[l].label}
          </a>
        ))}
      </nav>
      <ol className="timeline">
        {etapes.map(({ planete, machine }) => (
          <li key={machine.id} className="timeline__step" data-statut={planete.statut} style={{ ['--c' as string]: planete.couleur }}>
            <a className="timeline__year" href={href.planete(planete.annee)}>
              {planete.annee}
            </a>
            <div>
              <h2>
                {machine.nom}
                {planete.statut === 'imaginé' && <span className="chip" data-statut="imaginé">Imaginé</span>}
              </h2>
              <p>{machine.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  )
}
