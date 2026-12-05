import { getServiciiPublice, pretText, PROGRAM, SALON, SITE_URL } from '../lib/salonPublic'

export const revalidate = 3600

export async function GET() {
  const { servicii, extras } = await getServiciiPublice()
  const linie = s => `- ${s.nume}: ${pretText(s)}${s.durata ? `, ${s.durata} min` : ''}`
  const text = [
    '# EVOLIS MANI — Andreea Berta (salon de unghii, Piatra Neamț)',
    '',
    '> Salonul EVOLIS din Piatra Neamț, România. Andreea Berta este tehniciana de unghii și fondatoarea salonului. Manichiură, rubber base, semipermanent, gel și construcție/întreținere gel/polygel, cu programare online.',
    '',
    '## Date de contact',
    `- Nume: ${SALON.name} (alte nume: ${SALON.alternateNames.join(', ')})`,
    `- Adresa: ${SALON.addressDisplay}, România`,
    `- Telefon / WhatsApp: ${SALON.telephone}`,
    `- Site: ${SITE_URL}`,
    '',
    '## Program',
    ...PROGRAM.map(p => `- ${p.zile}: ${p.ore}`),
    '',
    '## Pagini',
    `- [Servicii și prețuri](${SITE_URL}/servicii)`,
    `- [Întrebări frecvente](${SITE_URL}/intrebari-frecvente)`,
    `- [Programare online](${SITE_URL}/programare)`,
    '',
    '## Rețele sociale',
    ...SALON.sameAs.map(u => `- ${u}`),
    '',
    '## Servicii principale (prețuri în lei)',
    ...(servicii.length ? servicii.map(linie) : [`- Vezi ${SITE_URL}/servicii`]),
    ...(extras.length ? ['', '## Extra (se adaugă la un serviciu principal)', ...extras.map(linie)] : []),
    '',
    '## Plată și programare',
    '- Plata: numerar la salon sau transfer bancar.',
    '- La unele programări (clientă nouă, decembrie, după anulare târzie/neprezentare) se cere avans 50%, scăzut din prețul final.',
    `- Anulare/reprogramare cu cel puțin 48 de ore înainte, telefonic sau pe WhatsApp la ${SALON.telephone}.`,
    '',
  ].join('\n')
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
