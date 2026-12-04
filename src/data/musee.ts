/**
 * Données du Musée Galaxy — reprises du serveur MCP « Musée Galaxy » de l'équipe.
 * Pour rester synchronisé avec le site de l'équipe, mettre à jour ce fichier.
 */

export type Lignee = 'telephone' | 'ia' | 'espace' | 'realite-virtuelle' | 'transport'

export interface Machine {
  id: string
  nom: string
  lignee: Lignee
  description: string
}

export interface Planete {
  annee: number
  nom: string
  statut: 'réel' | 'imaginé'
  resume: string
  couleur: string
  machines: Machine[]
}

export const LIGNEES: Record<Lignee, { label: string; titre: string }> = {
  telephone: { label: 'Téléphone', titre: 'Le téléphone : du smartphone à l’interface neuronale' },
  ia: { label: 'IA', titre: 'L’intelligence artificielle : de la recherche vocale à la collaboratrice scientifique' },
  espace: { label: 'Espace', titre: 'L’espace : de la première fusée privée à Mars' },
  'realite-virtuelle': { label: 'Réalité virtuelle', titre: 'La réalité virtuelle : du casque aux mondes immersifs' },
  transport: { label: 'Transport', titre: 'Le transport : de la voiture électrique au taxi volant' },
}

export const PLANETES: Planete[] = [
  {
    annee: 2008,
    nom: 'L’éveil mobile',
    statut: 'réel',
    resume: 'Le monde entre dans la poche : smartphones, boutiques d’applications et premières fusées privées.',
    couleur: '#5b8def',
    machines: [
      { id: 'iphone-3g', nom: 'iPhone 3G et App Store', lignee: 'telephone', description: 'Lancement de l’App Store : chacun peut installer des applications sur son téléphone.' },
      { id: 'htc-dream', nom: 'HTC Dream (T-Mobile G1)', lignee: 'telephone', description: 'Premier téléphone sous Android, le système qui équipera la majorité des smartphones.' },
      { id: 'recherche-vocale', nom: 'Recherche vocale sur mobile', lignee: 'ia', description: 'Google permet de chercher sur le web en parlant à son téléphone.' },
      { id: 'falcon-1', nom: 'Falcon 1', lignee: 'espace', description: 'Première fusée à carburant liquide développée par une entreprise privée à atteindre l’orbite.' },
      { id: 'tesla-roadster', nom: 'Tesla Roadster', lignee: 'transport', description: 'Premières livraisons d’une voiture de sport 100 % électrique à batteries lithium-ion.' },
    ],
  },
  {
    annee: 2016,
    nom: 'Les machines apprennent',
    statut: 'réel',
    resume: 'L’IA bat l’humain au go, la réalité virtuelle arrive à la maison, les fusées reviennent se poser.',
    couleur: '#3fbf9a',
    machines: [
      { id: 'assistant-vocal', nom: 'Smartphone + assistant vocal', lignee: 'telephone', description: 'Le téléphone devient un assistant qu’on interroge à la voix (Google Assistant lancé en 2016).' },
      { id: 'alphago', nom: 'AlphaGo', lignee: 'ia', description: 'L’IA de DeepMind bat le champion Lee Sedol au jeu de go (4 victoires à 1).' },
      { id: 'falcon-9', nom: 'Falcon 9 réutilisable', lignee: 'espace', description: 'Premier atterrissage d’un premier étage de fusée sur une barge en mer.' },
      { id: 'oculus-vive', nom: 'Oculus Rift et HTC Vive', lignee: 'realite-virtuelle', description: 'Les premiers casques de réalité virtuelle grand public arrivent dans les foyers.' },
      { id: 'aide-conduite', nom: 'Aide à la conduite', lignee: 'transport', description: 'Les voitures électriques gagnent des systèmes qui assistent le conducteur sur autoroute.' },
    ],
  },
  {
    annee: 2025,
    nom: 'L’ère des agents',
    statut: 'réel',
    resume: 'L’IA générative devient un collègue : elle écrit, code et utilise des outils. Les taxis roulent sans chauffeur.',
    couleur: '#f0a64b',
    machines: [
      { id: 'smartphone-ia', nom: 'Smartphone à IA embarquée', lignee: 'telephone', description: 'Le téléphone résume, traduit et retouche des photos grâce à l’IA intégrée.' },
      { id: 'agents-ia', nom: 'Agents IA', lignee: 'ia', description: 'Les IA utilisent des outils et des sites, notamment via le protocole MCP (lancé fin 2024).' },
      { id: 'starship', nom: 'Starship', lignee: 'espace', description: 'Vols d’essai de la plus grande fusée jamais construite, conçue pour être entièrement réutilisable.' },
      { id: 'realite-mixte', nom: 'Casques de réalité mixte', lignee: 'realite-virtuelle', description: 'Les casques mélangent monde réel et objets virtuels (Apple Vision Pro, Meta Quest 3).' },
      { id: 'robotaxis', nom: 'Robotaxis', lignee: 'transport', description: 'Des taxis sans conducteur transportent des passagers dans plusieurs villes américaines (Waymo).' },
    ],
  },
  {
    annee: 2035,
    nom: 'Le compagnon numérique',
    statut: 'imaginé',
    resume: 'Époque imaginée : l’IA devient personnelle et se porte sur soi.',
    couleur: '#b07cf0',
    machines: [
      { id: 'lunettes', nom: 'Lunettes assistantes', lignee: 'telephone', description: 'Des lunettes affichent informations et traductions en direct, le téléphone disparaît de la poche.' },
      { id: 'ia-personnelle', nom: 'IA personnelle', lignee: 'ia', description: 'Chacun a une IA qui connaît ses besoins et gère ses tâches du quotidien.' },
      { id: 'base-lunaire', nom: 'Base lunaire', lignee: 'espace', description: 'Des équipes vivent par rotation dans une base installée sur la Lune.' },
      { id: 'ra-quotidienne', nom: 'Réalité augmentée quotidienne', lignee: 'realite-virtuelle', description: 'Les objets virtuels font partie du décor de tous les jours.' },
      { id: 'navettes', nom: 'Transport autonome partagé', lignee: 'transport', description: 'Des navettes autonomes remplacent une grande partie des voitures en ville.' },
    ],
  },
  {
    annee: 2046,
    nom: 'L’humain augmenté',
    statut: 'imaginé',
    resume: 'Époque imaginée : la frontière entre l’humain et la machine s’efface.',
    couleur: '#e5677f',
    machines: [
      { id: 'interface-neuronale', nom: 'Interface cerveau-machine', lignee: 'telephone', description: 'On communique et on commande ses appareils par la pensée.' },
      { id: 'ia-scientifique', nom: 'IA collaboratrice scientifique', lignee: 'ia', description: 'Des IA mènent des recherches avec les scientifiques et accélèrent les découvertes.' },
      { id: 'base-mars', nom: 'Base sur Mars', lignee: 'espace', description: 'Les premiers habitants vivent sur Mars dans des habitats imprimés en 3D.' },
      { id: 'mondes-immersifs', nom: 'Mondes immersifs', lignee: 'realite-virtuelle', description: 'Des univers virtuels où l’on se retrouve, apprend et travaille comme en vrai.' },
      { id: 'taxis-volants', nom: 'Taxis volants autonomes', lignee: 'transport', description: 'Des drones taxis relient les villes sans pilote.' },
    ],
  },
]

export const planeteParAnnee = (annee: number) => PLANETES.find((p) => p.annee === annee)

/** Comparaison sans accents ni majuscules */
export const normaliser = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

export function rechercher(mot: string) {
  const q = normaliser(mot.trim())
  if (!q) return []
  return PLANETES.flatMap((p) =>
    p.machines
      .filter((m) => normaliser(`${m.nom} ${m.description} ${LIGNEES[m.lignee].label}`).includes(q))
      .map((m) => ({ planete: p, machine: m })),
  )
}

export function evolution(lignee: Lignee) {
  return PLANETES.flatMap((p) => p.machines.filter((m) => m.lignee === lignee).map((m) => ({ planete: p, machine: m })))
}
