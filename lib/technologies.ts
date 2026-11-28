import type { TechSlug } from './soins';

export type Technologie = {
  slug: TechSlug;
  marque?: string;
  nom: string;
  type: string;
  resume: string;
  description: string[];
  points: { titre: string; texte: string }[];
  badges: string[];
  specs?: { label: string; valeur: string }[];
  soins: string[];
  image?: string;
};

export const technologies: Technologie[] = [
  {
    slug: 'duetto-mt',
    marque: 'Quanta System',
    nom: 'Duetto MT',
    type: 'Laser Alexandrite & Nd:YAG',
    resume:
      'Technologie mixte Alexandrite (755 nm) et Nd:YAG (1064 nm) pour une épilation médicale durable sur tous les types de peau.',
    description: [
      'Le Duetto MT associe deux longueurs d’onde complémentaires. L’Alexandrite (755 nm) est particulièrement efficace sur les poils des peaux claires à mates ; le Nd:YAG (1064 nm) pénètre plus profondément et convient aux peaux mates et foncées.',
      'Grâce à la Mixed Technology, les deux faisceaux peuvent être émis simultanément et dosés selon chaque phototype, pour plus d’efficacité, plus de confort et moins de risques cutanés.',
    ],
    points: [
      { titre: 'Deux longueurs d’onde', texte: '755 nm et 1064 nm, seules ou combinées.' },
      { titre: 'Tous phototypes', texte: 'Des peaux les plus claires aux plus foncées.' },
      { titre: 'Refroidissement intégré', texte: 'Un système de refroidissement cutané pour le confort de la séance.' },
    ],
    badges: ['755 nm', '1064 nm', 'Tous phototypes'],
    soins: ['epilation-laser'],
    image: '/images/salle-laser.jpg',
  },
  {
    slug: 'smartxide-punto',
    marque: 'DEKA',
    nom: 'SmartXide Punto',
    type: 'Laser CO2 fractionné',
    resume:
      'La dernière évolution des lasers CO2 de DEKA, avec technologie exclusive PSD, fonction SmartStack et mode CoolPeel.',
    description: [
      'Issu de plusieurs décennies d’expérience du pionnier des lasers CO2, le SmartXide Punto offre des niveaux maximaux d’efficacité et de possibilités de traitement pour tout type de peau.',
      'Quatre modes d’émission et la technologie exclusive PSD permettent de choisir l’impulsion adaptée à chaque type de peau et à chaque zone, pour un équilibre parfait entre résultats et période de récupération.',
    ],
    points: [
      {
        titre: 'Technologie PSD',
        texte: 'Pulse Shape Design : SmartPulse, DEKAPulse et HighPulse pour personnaliser forme, durée, énergie et puissance de chaque impulsion.',
      },
      {
        titre: 'SmartStack',
        texte: 'De 1 à 5 impulsions consécutives sur le même point pour maximiser l’efficacité tout en réduisant les effets secondaires.',
      },
      {
        titre: 'Mode CoolPeel',
        texte: 'Émission pseudo-aléatoire pour une stimulation homogène de la peau et presque aucune période de récupération.',
      },
      {
        titre: 'Scanner SCAR 3',
        texte: 'Conçu pour le remodelage des cicatrices profondes, avec un spot plus petit et une énergie réduite.',
      },
    ],
    badges: ['CO2 · 10 600 nm', 'Technologie PSD', 'SmartStack 1–5', 'CoolPeel'],
    specs: [
      { label: 'Type de laser', valeur: 'CO2 RF – PSD – 10 600 nm' },
      { label: 'Zone de scan', valeur: '15 mm × 15 mm (max)' },
      { label: 'Formes de scan', valeur: 'DOT, ligne, triangle, ellipse, hexagone, carré, anneau' },
      { label: 'Modes de scan', valeur: 'Normal – Entrelacé – SmartTrack' },
      { label: 'SmartStack', valeur: 'De 1 à 5' },
      { label: 'Modes d’émission', valeur: 'SP, DP, HP et CW' },
      { label: 'Dwell time', valeur: '100 à 2 000 µs' },
      { label: 'Espacement DOT', valeur: '0 à 2 000 µm, pas de 50 µm' },
    ],
    soins: ['laser-co2-fractionne', 'coolpeel'],
  },
  {
    slug: 'hifu',
    nom: 'HIFU',
    type: 'Ultrasons focalisés de haute intensité',
    resume: 'Un lifting médical non chirurgical qui stimule le collagène en profondeur, sans éviction sociale.',
    description: [
      'Les ultrasons focalisés atteignent les couches profondes de la peau sans abîmer la surface. Ils déclenchent une néocollagénèse progressive qui retend et raffermit les tissus.',
    ],
    points: [
      { titre: 'Action en profondeur', texte: 'Cible les couches profondes de la peau sans effraction cutanée.' },
      { titre: 'Sans éviction', texte: 'Reprise immédiate des activités.' },
    ],
    badges: ['Non invasif', 'Sans éviction'],
    soins: ['hifu'],
  },
  {
    slug: 'plexr',
    nom: 'Plexr',
    type: 'Technologie plasma',
    resume: 'L’énergie plasma pour une rétraction cutanée précise, sans incision ni cicatrice.',
    description: [
      'Le Plexr génère un micro-arc de plasma qui vaporise de manière ultra-ciblée la couche superficielle de la peau, entraînant une rétraction et un resserrement immédiats des tissus traités.',
    ],
    points: [
      { titre: 'Sans incision', texte: 'Une « chirurgie douce » sans bistouri ni points de suture.' },
      { titre: 'Précision', texte: 'Idéal pour les zones délicates comme les paupières.' },
    ],
    badges: ['Sans incision', 'Paupières'],
    soins: ['plexr'],
  },
];

export function getTechnologie(slug: TechSlug) {
  return technologies.find((t) => t.slug === slug)!;
}
