# Musée Galaxy + mascotte Terre

Site du Musée (thème galaxie : chaque planète est une année, de 2008 à 2046) avec la mascotte d'interface intégrée.
Les données (`src/data/musee.ts`) reprennent celles du serveur « Musée Galaxy » de l'équipe.

## Pages
| Page | Adresse |
|---|---|
| Galaxie (5 planètes, transition au clic) | `#/` |
| Planète : les 5 machines de l'année | `#/planete/2016` |
| Évolution d'une lignée (téléphone, IA, espace, réalité virtuelle, transport) | `#/evolution/ia` |
| Recherche (sans accents ni majuscules) | `#/recherche` |
| Quiz (5 questions) | `#/quiz` |
| Livre d'or (gardé dans le navigateur) | `#/livre-dor` |

Clavier : Tab, flèches ← → entre les planètes, Entrée, Échap = retour à la galaxie, G = voyage guidé.

# Mascotte d'interface

Module React + TypeScript, sans dépendance. Aucune IA : des règles contextuelles.

## Lancer la démo
```
npm install
npm run dev      # http://localhost:5173
npm run build    # vérifie les types + build
```

## Intégrer au site du Musée (3 étapes)
1. Copier le dossier `src/mascotte/`.
2. Dans le layout :
```tsx
import { MascotteProvider, Mascotte } from './mascotte'

<MascotteProvider onGuidedTour={() => navigate('/visite')}>
  <App />
  <Mascotte />
</MascotteProvider>
```
3. Prévenir la mascotte depuis n'importe quel composant :
```tsx
const { notify } = useMascotte()
notify('galaxy')                                                    // arrivée dans la galaxie
notify('travel', { lieu: 'Planète Horizon', periode: '2026-2035' }) // clic sur une planète (transition)
notify('page', { lieu: 'Planète Horizon', periode: '2026-2035', count: 5 }) // arrivée sur la planète
notify('help')                                                      // astuce clavier
notify('error', { field: 'nom' })                                   // champ manquant
notify('error', { query: 'téléportation' })                         // recherche sans résultat
notify('success', { kind: 'quiz' })                                 // 'quiz' | 'livre' | 'tour'
```

## Modifier les paroles
Tout est dans `src/mascotte/messages.ts`, objet `TEXTS`, en haut du fichier.
`{lieu}`, `{periode}`, `{count}`, `{field}`, `{query}` sont remplacés automatiquement.
L'inactivité est détectée automatiquement (`idleMs`, 30 s par défaut).

## Les 5 exigences
| Exigence | Où |
|---|---|
| Mascotte originale | `characters.tsx` : 3 personnages SVG (Hibou-gardien, Horloge Tic, Capsule), 4 humeurs |
| 3 situations de contexte | galaxie, transition, arrivée sur planète, astuce clavier, erreur, réussite, inactivité |
| Aide utile | Erreur : nomme le champ manquant ou propose un autre mot. Astuce clavier (flèches, Entrée, Échap). Inactivité : touche **G** (voyage guidé) avec bouton |
| Contrôle utilisateur | Panneau « Réglages » : curseur discrète ↔ bavarde, « Me taire », « Réduire », mode Clippy. Mémorisé dans `localStorage` |
| Voix (option) | « Lire les messages à voix haute » dans Réglages, coupée par défaut, synthèse vocale du navigateur, sans API. Choix automatique de la voix française la plus naturelle (voix « Natural » d'Edge, puis Google), ou choix manuel + bouton « Tester la voix » (`voices.ts`). Meilleur rendu dans Microsoft Edge |
| Accessibilité | Tout au clavier, messages dans une zone `aria-live="polite"`, texte (pas de son), `prefers-reduced-motion` |

## Personnage par défaut : Terre de nuit
Une Terre vue de nuit qui tourne (`Earth.tsx`, `earth.css`). Ses humeurs passent par l'atmosphère :
bleue (calme), dorée (réussite), rouge qui pulse (erreur), sombre et arrêtée (muette).
Les lumières des villes s'intensifient quand elle parle. La rotation s'arrête avec `prefers-reduced-motion`.

Texture :
- `public/earth-night.jpg` : vraie carte de la Terre de nuit (image d'origine NASA, reprise du dépôt
  three.js `examples/textures/planets/earth_lights_2048.png`, licence MIT pour le dépôt). Vérifier la licence avant rendu final.
- `public/earth-night-fallback.jpg` : texture de secours générée, utilisée si la première manque.
- Taille de la planète : variable `--size` dans `earth.css` (120 px).

## Niveaux
| Niveau | Elle parle pour |
|---|---|
| Discrète | erreurs seulement |
| Normale | erreurs, galaxie, transition, arrivée sur planète, astuce, réussite |
| Bavarde | tout + inactivité |
| Mode Clippy | tout, sans délai, inactivité toutes les 8 s |

Les règles sont dans `rules.ts`, les textes dans `messages.ts`.

## Données personnelles
Seuls les réglages (niveau, personnage, réduit/muet) sont stockés, en local, jamais envoyés.
