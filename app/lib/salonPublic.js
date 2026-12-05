// Public salon facts + read-only service list for SEO/GEO pages (JSON-LD, /servicii, /intrebari-frecvente, /llms.txt).
// Services are read from the same `servicii` table as /api/servicii. READ ONLY: no CREATE/ALTER/INSERT here.
import { neon } from '@neondatabase/serverless'

export const SITE_URL = 'https://www.andreeaberta.com'

export const SALON = {
  name: 'EVOLIS MANI — Andreea Berta',
  alternateNames: ['EVOLIS', 'Salon EVOLIS Piatra Neamț', 'Andreea Berta'],
  telephone: '+40793234142',
  telephoneDisplay: '0793 234 142',
  streetAddress: 'B-dul Dacia nr. 6, Bl. E1, Sc. A, Ap. 11',
  locality: 'Piatra Neamț',
  region: 'Neamț',
  country: 'RO',
  addressDisplay: 'B-dul Dacia nr. 6, Bl. E1, Sc. A, Ap. 11, Piatra Neamț, jud. Neamț',
  geo: { latitude: 46.9294, longitude: 26.3706 },
  founder: 'Andreea Berta',
  founderTitle: 'Tehniciană de unghii',
  sameAs: [
    'https://www.instagram.com/andreeaberta.ro',
    'https://www.tiktok.com/@andreeaberta.ro',
    'https://www.instagram.com/evolis.ro',
  ],
  paymentAccepted: 'Numerar, transfer bancar',
}

// Same values as the defaults in app/api/orar/route.js (verified live on /api/orar, 05.12.2026)
export const PROGRAM = [
  { zile: 'Luni – Vineri', ore: '09:00 – 12:00 și 13:00 – 19:00 (pauză 12:00 – 13:00)' },
  { zile: 'Sâmbătă', ore: '09:00 – 15:00' },
  { zile: 'Duminică', ore: 'închis' },
]

export const OPENING_HOURS_SPEC = [
  { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '12:00' },
  { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '13:00', closes: '19:00' },
  { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '15:00' },
]

const PER_UNGHIE = /SWAROVSKI|PER UNGHIE/i

function mapServiciu(s) {
  const pret = Number(s.pret) || 0
  const pretMax = s.pret_max != null && Number(s.pret_max) > pret ? Number(s.pret_max) : null
  return {
    nume: (s.nume || '').trim(),
    pret,
    pretMax,
    durata: Number(s.durata) || null,
    descriere: s.descriere || '',
    perUnghie: PER_UNGHIE.test(s.nume || ''),
  }
}

export function pretText(s) {
  const baza = s.pretMax ? `${s.pret}–${s.pretMax} lei` : `${s.pret} lei`
  return s.perUnghie ? `${baza} / unghie` : baza
}

export async function getServiciiPublice() {
  try {
    if (!process.env.DATABASE_URL) return { servicii: [], extras: [] }
    const sql = neon(process.env.DATABASE_URL, { fetchOptions: { next: { revalidate: 3600 } } })
    const toate = await sql`SELECT nume, pret, pret_max, durata, descriere, tip FROM servicii WHERE activ = true AND salon_id = 'evolis' ORDER BY ordine ASC, creat ASC`
    return {
      servicii: toate.filter(s => !s.tip || s.tip === 'principal').map(mapServiciu),
      extras: toate.filter(s => s.tip === 'extra').map(mapServiciu),
    }
  } catch (e) {
    console.error('getServiciiPublice', e)
    return { servicii: [], extras: [] }
  }
}

export function intervalPret(servicii) {
  if (!servicii.length) return null
  const min = Math.min(...servicii.map(s => s.pret))
  const max = Math.max(...servicii.map(s => s.pretMax || s.pret))
  return { min, max }
}

export function buildSalonJsonLd({ servicii, extras }) {
  const interval = intervalPret(servicii)
  const offer = (s) => ({
    '@type': 'Offer',
    priceCurrency: 'RON',
    ...(s.pretMax
      ? { priceSpecification: { '@type': 'PriceSpecification', minPrice: s.pret, maxPrice: s.pretMax, priceCurrency: 'RON' } }
      : { price: s.pret }),
    itemOffered: {
      '@type': 'Service',
      name: s.nume,
      ...(s.descriere ? { description: s.descriere } : {}),
    },
    ...(s.perUnghie ? { description: 'Preț pe unghie' } : {}),
  })
  return {
    '@context': 'https://schema.org',
    '@type': 'NailSalon',
    '@id': `${SITE_URL}/#salon`,
    name: SALON.name,
    alternateName: SALON.alternateNames,
    url: SITE_URL,
    telephone: SALON.telephone,
    image: [`${SITE_URL}/galerie/salon-interior.jpg`, `${SITE_URL}/galerie/receptie.jpg`],
    logo: `${SITE_URL}/icon-512.png`,
    ...(interval ? { priceRange: `${interval.min}–${interval.max} lei` } : {}),
    currenciesAccepted: 'RON',
    paymentAccepted: SALON.paymentAccepted,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SALON.streetAddress,
      addressLocality: SALON.locality,
      addressRegion: SALON.region,
      addressCountry: SALON.country,
    },
    geo: { '@type': 'GeoCoordinates', ...SALON.geo },
    areaServed: [
      { '@type': 'City', name: 'Piatra Neamț' },
      { '@type': 'AdministrativeArea', name: 'Județul Neamț' },
    ],
    openingHoursSpecification: OPENING_HOURS_SPEC,
    sameAs: SALON.sameAs,
    founder: {
      '@type': 'Person',
      name: SALON.founder,
      jobTitle: SALON.founderTitle,
      worksFor: { '@id': `${SITE_URL}/#salon` },
    },
    description: 'Salon de unghii în Piatra Neamț: manichiură, rubber base, semipermanent, gel și construcție gel/polygel, cu Andreea Berta, fondatoarea salonului EVOLIS. Programare online.',
    ...(servicii.length || extras.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Servicii și prețuri',
            url: `${SITE_URL}/servicii`,
            itemListElement: [
              ...(servicii.length ? [{ '@type': 'OfferCatalog', name: 'Servicii principale', itemListElement: servicii.map(offer) }] : []),
              ...(extras.length ? [{ '@type': 'OfferCatalog', name: 'Extra (se adaugă la un serviciu principal)', itemListElement: extras.map(offer) }] : []),
            ],
          },
        }
      : {}),
    potentialAction: {
      '@type': 'ReserveAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/programare`, actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform'] },
      result: { '@type': 'Reservation', name: 'Programare la salonul EVOLIS' },
    },
  }
}
