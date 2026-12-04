import { useId, useState, type FormEvent } from 'react'
import { useMascotte } from '../mascotte'

interface Entree {
  nom: string
  message: string
  date: string
}

const KEY = 'musee:livre-dor'
const MAX = 300

function charger(): Entree[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]') as Entree[]
  } catch {
    return []
  }
}

export function Guestbook() {
  const { notify } = useMascotte()
  const id = useId()
  const [entrees, setEntrees] = useState<Entree[]>(charger)
  const [nom, setNom] = useState('')
  const [message, setMessage] = useState('')
  const [err, setErr] = useState<{ nom?: boolean; message?: boolean }>({})

  const signer = (e: FormEvent) => {
    e.preventDefault()
    const next = { nom: !nom.trim(), message: !message.trim() }
    setErr(next)
    if (next.nom) return notify('error', { field: 'nom' })
    if (next.message) return notify('error', { field: 'message' })
    const liste = [{ nom: nom.trim(), message: message.trim(), date: new Date().toLocaleDateString('fr-FR') }, ...entrees].slice(0, 50)
    setEntrees(liste)
    try {
      localStorage.setItem(KEY, JSON.stringify(liste))
    } catch {
      /* stockage indisponible */
    }
    setNom('')
    setMessage('')
    notify('success', { kind: 'livre' })
  }

  return (
    <article className="page" aria-labelledby="livre-titre">
      <h1 id="livre-titre">Livre d’or</h1>
      <p>Laisse un message pour les voyageurs de 2046.</p>
      <form className="form" onSubmit={signer} noValidate>
        <label htmlFor={`${id}-nom`}>Nom</label>
        <input id={`${id}-nom`} value={nom} onChange={(e) => setNom(e.target.value)} aria-invalid={!!err.nom} />
        {err.nom && <p className="form__error">Indique ton nom.</p>}
        <label htmlFor={`${id}-msg`}>Message</label>
        <textarea
          id={`${id}-msg`}
          value={message}
          maxLength={MAX}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={!!err.message}
          aria-describedby={`${id}-count`}
        />
        <p id={`${id}-count`} className="form__count">{message.length} / {MAX}</p>
        {err.message && <p className="form__error">Écris un message.</p>}
        <button type="submit">Signer</button>
      </form>

      {entrees.length > 0 && (
        <section aria-labelledby="livre-liste">
          <h2 id="livre-liste">Messages des voyageurs</h2>
          <ul className="entries">
            {entrees.map((x, i) => (
              <li key={i}>
                <p>{x.message}</p>
                <p className="card__meta">{x.nom} · {x.date}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
