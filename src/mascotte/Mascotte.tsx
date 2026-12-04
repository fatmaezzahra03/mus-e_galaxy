import { useEffect, useId, useState } from 'react'
import { CHARACTER_IDS, Character, characterLabel } from './characters'
import { useMascotte } from './useMascotte'
import { isNatural, voiceSupported } from './voices'
import { LEVELS, type CharacterId, type Level } from './types'
import './mascotte.css'

const LEVEL_LABELS: Record<Level, string> = {
  discrete: 'Discrète',
  normal: 'Normale',
  chatty: 'Bavarde',
}

export function Mascotte() {
  const { settings, update, message, dismiss, runAction, voices, testVoice } = useMascotte()
  const voiceSelectId = useId()
  const [panelOpen, setPanelOpen] = useState(false)
  const panelId = useId()
  const levelId = useId()
  const name = characterLabel(settings.character)
  const mood = message?.mood ?? 'neutral'

  return (
    <aside className="mascotte" aria-label={`Assistant ${name}`} data-minimized={settings.minimized}>
      {/* Zone vocale : annoncée par les lecteurs d'écran, jamais volée au focus */}
      <div className="mascotte__live" role="status" aria-live="polite" aria-atomic="true">
        {message && !settings.muted && (
          <div className="mascotte__bubble" data-mood={message.mood} data-testid="mascotte-bubble">
            <button type="button" className="mascotte__close" aria-label="Fermer le message" onClick={dismiss}>
              ×
            </button>
            <p>
              <span className="mascotte__sr">{message.text}</span>
              <Typewriter key={message.id} text={message.text} />
            </p>
            {message.action && (
              <button type="button" className="mascotte__link" onClick={runAction}>
                {message.action.label} →
              </button>
            )}
          </div>
        )}
      </div>

      {panelOpen && (
        <div className="mascotte__panel" id={panelId} role="group" aria-label="Réglages de la mascotte">
          <label htmlFor={levelId} className="mascotte__row">
            <span>
              Fréquence : <strong>{LEVEL_LABELS[settings.level]}</strong>
            </span>
            <input
              id={levelId}
              type="range"
              min={0}
              max={2}
              step={1}
              value={LEVELS.indexOf(settings.level)}
              disabled={settings.clippy}
              aria-valuetext={LEVEL_LABELS[settings.level]}
              onChange={(e) => update({ level: LEVELS[Number(e.target.value)] })}
            />
            <span className="mascotte__ends" aria-hidden="true">
              <span>discrète</span>
              <span>bavarde</span>
            </span>
          </label>

          <label className="mascotte__row mascotte__row--inline">
            <input
              type="checkbox"
              checked={settings.clippy}
              onChange={(e) => update({ clippy: e.target.checked })}
            />
            <span>Mode Clippy (insistant)</span>
          </label>

          <label className="mascotte__row mascotte__row--inline">
            <input
              type="checkbox"
              checked={settings.muted}
              onChange={(e) => update({ muted: e.target.checked })}
            />
            <span>Me taire</span>
          </label>

          {voiceSupported && (
            <label className="mascotte__row mascotte__row--inline">
              <input
                type="checkbox"
                checked={settings.voice}
                disabled={settings.muted}
                onChange={(e) => update({ voice: e.target.checked })}
              />
              <span>Lire les messages à voix haute</span>
            </label>
          )}

          {voiceSupported && settings.voice && !settings.muted && (
            <div className="mascotte__row">
              <label htmlFor={voiceSelectId}>Voix</label>
              <select
                id={voiceSelectId}
                value={settings.voiceName ?? ''}
                onChange={(e) => update({ voiceName: e.target.value || null })}
              >
                <option value="">Automatique (la plus naturelle)</option>
                {voices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {isNatural(v) ? '★ ' : ''}{v.name}
                  </option>
                ))}
              </select>
              {voices.length === 0 && (
                <span className="mascotte__note">Aucune voix française trouvée sur cet appareil.</span>
              )}
              <button type="button" className="mascotte__btn" onClick={testVoice}>
                Tester la voix
              </button>
            </div>
          )}

          <label className="mascotte__row">
            <span>Personnage</span>
            <select
              value={settings.character}
              onChange={(e) => update({ character: e.target.value as CharacterId })}
            >
              {CHARACTER_IDS.map((id) => (
                <option key={id} value={id}>
                  {characterLabel(id)}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      <div className="mascotte__dock">
        {!settings.minimized && (
          <div className={`mascotte__figure mascotte__figure--${mood} mascotte__figure--${settings.character}`} data-testid="mascotte-figure">
            <Character
              id={settings.character}
              mood={settings.muted ? 'sleepy' : mood}
              speaking={!!message && !settings.muted}
            />
          </div>
        )}
        <div className="mascotte__controls">
          <button
            type="button"
            className="mascotte__btn"
            aria-expanded={panelOpen}
            aria-controls={panelOpen ? panelId : undefined}
            onClick={() => setPanelOpen((o) => !o)}
          >
            Réglages
          </button>
          <button
            type="button"
            className="mascotte__btn"
            aria-pressed={settings.minimized}
            onClick={() => update({ minimized: !settings.minimized })}
          >
            {settings.minimized ? `Afficher ${name}` : 'Réduire'}
          </button>
        </div>
      </div>
    </aside>
  )
}

/** Texte qui s'écrit lettre par lettre (affiché d'un coup si animations réduites). Masqué aux lecteurs d'écran. */
function Typewriter({ text }: { text: string }) {
  const reduce =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [n, setN] = useState(reduce ? text.length : 0)
  useEffect(() => {
    if (reduce) return
    const t = window.setInterval(() => {
      setN((v) => {
        if (v >= text.length) {
          window.clearInterval(t)
          return v
        }
        return v + 1
      })
    }, 22)
    return () => window.clearInterval(t)
  }, [text, reduce])
  return (
    <span aria-hidden="true" onClick={() => setN(text.length)}>
      {text.slice(0, n)}
      {n < text.length && <span className="mascotte__caret">▍</span>}
    </span>
  )
}
