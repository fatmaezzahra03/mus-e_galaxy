import { useId, useState, type FormEvent } from 'react'
import { LIGNEES, rechercher } from '../data/musee'
import { useMascotte } from '../mascotte'
import { href } from './router'

export function Search() {
  const { notify } = useMascotte()
  const id = useId()
  const [q, setQ] = useState('')
  const [results, setResults] = useState<ReturnType<typeof rechercher> | null>(null)
  const [empty, setEmpty] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!q.trim()) {
      setEmpty(true)
      notify('error', { field: 'mot' })
      return
    }
    const r = rechercher(q)
    setResults(r)
    if (r.length === 0) notify('error', { query: q.trim() })
  }

  return (
    <article className="page" aria-labelledby="rech-titre">
      <h1 id="rech-titre">Rechercher une machine</h1>
      <form className="search" role="search" onSubmit={submit} noValidate>
        <label htmlFor={id}>Mot-clé (fusée, IA, téléphone…)</label>
        <div className="search__row">
          <input
            id={id}
            value={q}
            onChange={(e) => { setQ(e.target.value); setEmpty(false) }}
            aria-invalid={empty}
            aria-describedby={empty ? `${id}-err` : undefined}
          />
          <button type="submit">Chercher</button>
        </div>
        {empty && <p id={`${id}-err`} className="form__error">Écris un mot avant de chercher.</p>}
      </form>

      {results && (
        <section aria-live="polite">
          <h2>{results.length} résultat{results.length > 1 ? 's' : ''}</h2>
          <ul className="cards">
            {results.map(({ planete, machine }) => (
              <li key={machine.id} className="card" data-statut={planete.statut}>
                <h3>{machine.nom}</h3>
                <p>{machine.description}</p>
                <p className="card__meta">
                  <a href={href.planete(planete.annee)}>Planète {planete.annee}</a> · {LIGNEES[machine.lignee].label}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
