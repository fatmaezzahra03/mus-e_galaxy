import { useMemo, useState, type FormEvent } from 'react'
import { PLANETES, type Machine } from '../data/musee'
import { useMascotte } from '../mascotte'

interface Question {
  machine: Machine
  bonne: number
  choix: number[]
}

/** 5 questions : « Sur quelle planète se trouve cette machine ? » */
function creerQuiz(): Question[] {
  const toutes = PLANETES.flatMap((p) => p.machines.map((m) => ({ m, annee: p.annee })))
  const melange = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5)
  return melange(toutes)
    .slice(0, 5)
    .map(({ m, annee }) => {
      const autres = melange(PLANETES.map((p) => p.annee).filter((a) => a !== annee)).slice(0, 2)
      return { machine: m, bonne: annee, choix: melange([annee, ...autres]) }
    })
}

export function Quiz() {
  const { notify } = useMascotte()
  const [questions, setQuestions] = useState(creerQuiz)
  const [index, setIndex] = useState(0)
  const [choix, setChoix] = useState<number | null>(null)
  const [verdict, setVerdict] = useState<'bon' | 'faux' | null>(null)
  const [erreur, setErreur] = useState(false)
  const [score, setScore] = useState(0)
  const q = questions[index]
  const fini = index >= questions.length
  const name = useMemo(() => `q-${Math.random().toString(36).slice(2)}`, [index])

  const valider = (e: FormEvent) => {
    e.preventDefault()
    if (choix === null) {
      setErreur(true)
      notify('error', { field: 'reponse' })
      return
    }
    const ok = choix === q.bonne
    setVerdict(ok ? 'bon' : 'faux')
    if (ok) {
      setScore((s) => s + 1)
      notify('success', { kind: 'quiz' })
    } else {
      notify('error', { kind: 'quiz' })
    }
  }

  const suivante = () => {
    setIndex((i) => i + 1)
    setChoix(null)
    setVerdict(null)
  }

  const recommencer = () => {
    setQuestions(creerQuiz())
    setIndex(0)
    setScore(0)
    setChoix(null)
    setVerdict(null)
  }

  return (
    <article className="page quiz" aria-labelledby="quiz-titre">
      <h1 id="quiz-titre">Quiz de la galaxie</h1>
      {fini ? (
        <div className="quiz__end">
          <p>Score : {score} / {questions.length}</p>
          <button type="button" onClick={recommencer}>Recommencer</button>
        </div>
      ) : (
        <form onSubmit={valider} noValidate>
          <p className="quiz__progress">Question {index + 1} / {questions.length}</p>
          <fieldset aria-describedby={erreur ? 'quiz-err' : undefined}>
            <legend>
              Sur quelle planète se trouve <strong>{q.machine.nom}</strong> ?
            </legend>
            {q.choix.map((a) => (
              <label key={a} className="quiz__option" data-etat={verdict && (a === q.bonne ? 'bon' : a === choix ? 'faux' : '')}>
                <input
                  type="radio"
                  name={name}
                  value={a}
                  checked={choix === a}
                  disabled={verdict !== null}
                  onChange={() => { setChoix(a); setErreur(false) }}
                />
                Planète {a}
              </label>
            ))}
          </fieldset>
          {erreur && <p id="quiz-err" className="form__error">Choisis une réponse d’abord.</p>}
          {verdict && (
            <p className="quiz__verdict" role="status">
              {verdict === 'bon' ? 'Bonne réponse !' : `Raté : c’était la planète ${q.bonne}.`} {q.machine.description}
            </p>
          )}
          {verdict ? (
            <button type="button" onClick={suivante}>{index + 1 < questions.length ? 'Question suivante' : 'Voir mon score'}</button>
          ) : (
            <button type="submit">Valider</button>
          )}
        </form>
      )}
    </article>
  )
}
