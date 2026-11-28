/**
 * Central configuration: every phone, address, hour and link on the site comes from here.
 */
export const site = {
  name: 'Dr Chaimae Al-Idrissi — Médecine Esthétique',
  shortName: 'Dr Chaimae',
  doctor: 'Dr Chaimae Al-Idrissi',
  tagline: 'Médecine esthétique · Lasers médicaux · Nutrition',
  description:
    'Cabinet de médecine esthétique, lasers médicaux et nutrition à Larache. Épilation laser, laser CO2, CoolPeel, HIFU, Plexr, injections, peelings, microneedling et PRP.',
  // Netlify sets URL at build time (e.g. https://drchaimae.netlify.app). NEXT_PUBLIC_SITE_URL overrides it.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? process.env.URL ?? 'https://drchaimae.netlify.app',

  address: {
    street: 'Villa 35, Lot Chaabane 1',
    city: 'Larache',
    country: 'Maroc',
    countryCode: 'MA',
    plusCode: '5V84+25 Larache',
  },
  geo: { lat: 35.1650532, lng: -6.1445029 },
  mapsUrl: 'https://maps.app.goo.gl/tAXJtiT41fc5AoLv8',
  mapsEmbedUrl: 'https://www.google.com/maps?q=35.1650532,-6.1445029&z=16&output=embed',

  phones: {
    landline: { display: '08 08 62 76 00', tel: '+212808627600' },
    mobile: { display: '06 77 85 56 25', tel: '+212677855625' },
  },
  whatsapp: {
    number: '212677855625',
    defaultMessage: 'Bonjour Dr Chaimae, je souhaite prendre rendez-vous.',
  },
  instagram: { handle: '@docchaimae', url: 'https://www.instagram.com/docchaimae/' },

  google: { rating: 4.8, reviews: 12 },

  /** Africa/Casablanca time, 24h. Days: 1 = Monday … 7 = Sunday. */
  hours: [
    { days: [1, 2, 3, 4, 5], label: 'Lundi – Vendredi', open: '10:00', close: '19:00' },
    { days: [6, 7], label: 'Samedi – Dimanche', open: null, close: null },
  ] as const,

  accessibility: [
    'Entrée accessible en fauteuil roulant',
    'Parking accessible',
    'Toilettes accessibles',
  ],
} as const;

export function waLink(message: string = site.whatsapp.defaultMessage) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: '/soins/', label: 'Nos soins' },
  { href: '/technologies/', label: 'Technologies' },
  { href: '/le-cabinet/', label: 'Le cabinet' },
  { href: '/contact/', label: 'Contact' },
] as const;
