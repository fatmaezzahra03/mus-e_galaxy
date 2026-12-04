import { LIGNEES, PLANETES, planeteParAnnee } from '../data/musee'
import { href } from './router'

export function Planet({ annee }: { annee: number }) {
  const p = planeteParAnnee(annee)!
  const i = PLANETES.indexOf(p)
  const prev = PLANETES[i - 1]
  const next = PLANETES[i + 1]

  return (
    <article className="page planet-page" style={{ ['--c' as string]: p.couleur }} aria-labelledby="planete-titre">
      <header className="planet-page__head">
        <span className="planet__sphere planet-page__sphere" aria-hidden="true" />
        <div>
          <p className="planet-page__year">Planète {p.annee}</p>
          <h1 id="planete-titre">{p.nom}</h1>
          <p className="chip" data-statut={p.statut}>Époque {p.statut === 'imaginé' ? 'imaginée' : 'réelle'}</p>
          <p className="planet-page__resume">{p.resume}</p>
        </div>
      </header>

      <h2>Les machines de {p.annee}</h2>
      <ul className="cards">
        {p.machines.map((m) => (
          <li key={m.id} className="card" data-statut={p.statut}>
            <h3>{m.nom}</h3>
            <p>{m.description}</p>
            <a className="card__link" href={href.evolution(m.lignee)}>
              Évolution : {LIGNEES[m.lignee].label} →
            </a>
          </li>
        ))}
      </ul>

      <nav className="planet-page__nav" aria-label="Autres planètes">
        {prev ? <a href={href.planete(prev.annee)}>← Planète {prev.annee}</a> : <span />}
        <a href={href.galaxie}>Retour à la galaxie (Échap)</a>
        {next ? <a href={href.planete(next.annee)}>Planète {next.annee} →</a> : <span />}
      </nav>
    </article>
  )
}
