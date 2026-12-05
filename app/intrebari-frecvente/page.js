import Link from 'next/link'
import { getServiciiPublice, intervalPret, PROGRAM, SALON, SITE_URL } from '../lib/salonPublic'

export const revalidate = 3600

export const metadata = {
  title: 'Întrebări frecvente — Salon de unghii EVOLIS Piatra Neamț',
  description: 'Unde e salonul EVOLIS din Piatra Neamț, programul, cum te programezi online, prețuri, plata, avansul și anularea programării.',
  alternates: { canonical: '/intrebari-frecvente' },
  openGraph: {
    title: 'Întrebări frecvente — Salon de unghii EVOLIS Piatra Neamț',
    description: 'Adresă, program, programare online, prețuri, plată și anulare la salonul EVOLIS, Piatra Neamț.',
    url: `${SITE_URL}/intrebari-frecvente`,
    siteName: 'EVOLIS MANI — Andreea Berta',
    locale: 'ro_RO',
    type: 'website',
  },
}

const wrap = { maxWidth: 760, margin: '0 auto', padding: '40px 20px 80px', lineHeight: 1.65, color: '#1C1C1C' }
const h1 = { color: '#9B1B30', fontFamily: 'Georgia, serif', fontSize: 28, marginBottom: 8 }
const h2 = { color: '#9B1B30', fontFamily: 'Georgia, serif', fontSize: 20, marginTop: 32, marginBottom: 8 }
const muted = { color: '#666', fontSize: 14 }
const link = { color: '#9B1B30' }

function buildFaq({ servicii }) {
  const interval = intervalPret(servicii)
  const program = PROGRAM.map(p => `${p.zile}: ${p.ore}`).join('; ')
  const numeServicii = servicii.map(s => s.nume).join(', ')
  const faq = [
    {
      q: 'Unde este salonul EVOLIS?',
      a: `Salonul EVOLIS al Andreei Berta este în Piatra Neamț, pe ${SALON.addressDisplay}. Telefon: ${SALON.telephoneDisplay}.`,
    },
    {
      q: 'Care este programul salonului?',
      a: `${program}.`,
    },
    {
      q: 'Cum îmi fac o programare?',
      a: `Online, pe ${SITE_URL}/programare: alegi serviciul, ziua și ora, apoi completezi numele și telefonul. Poți suna și la ${SALON.telephoneDisplay}.`,
    },
    {
      q: 'Cât costă manichiura la salonul EVOLIS?',
      a: interval
        ? `Serviciile principale costă între ${interval.min} și ${interval.max} lei, în funcție de serviciu. Lista completă, cu prețuri și durate: ${SITE_URL}/servicii.`
        : `Lista completă, cu prețuri și durate: ${SITE_URL}/servicii.`,
    },
    ...(servicii.length
      ? [{ q: 'Ce servicii se fac la salon?', a: `${numeServicii}. Prețurile și duratele sunt pe ${SITE_URL}/servicii.` }]
      : []),
    {
      q: 'Cum se plătește?',
      a: 'Numerar la salon sau prin transfer bancar.',
    },
    {
      q: 'Trebuie să plătesc avans?',
      a: 'Avansul de 50% se cere la prima programare (clientă nouă), la programările din decembrie și după o anulare târzie sau o neprezentare. Programarea devine fermă după achitarea avansului, iar avansul se scade din prețul final.',
    },
    {
      q: 'Cum anulez sau reprogramez o programare?',
      a: `Telefonic sau pe WhatsApp, la ${SALON.telephoneDisplay}. Dacă anulezi sau reprogramezi cu cel puțin 48 de ore înainte, avansul se returnează integral sau se mută pe noua programare. Sub 48 de ore sau la neprezentare, avansul nu se mai returnează. Reprogramarea gratuită se poate face o singură dată, tot cu minimum 48 de ore înainte.`,
    },
    {
      q: 'Ce se întâmplă dacă întârzii?',
      a: 'La o întârziere de peste 10 minute, programarea se anulează automat, iar avansul se reține.',
    },
    {
      q: 'Am gel sau semipermanent făcut în alt salon. Pot veni?',
      a: 'Da. Spune-ne la programare, pentru că îndepărtarea poate cere timp în plus.',
    },
  ]
  return faq
}

export default async function IntrebariFrecvente() {
  const data = await getServiciiPublice()
  const faq = buildFaq(data)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return (
    <main style={{ minHeight: '100vh', background: 'linear-gradient(160deg, #F7EFE5 0%, #EDE0D0 100%)' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header style={{ background: 'linear-gradient(135deg, #9B1B30 0%, #7A1525 100%)', padding: '20px 40px', boxShadow: '0 4px 20px rgba(155,27,48,0.3)' }}>
        <Link href="/" style={{ color: 'white', fontSize: '20px', letterSpacing: '4px', fontFamily: 'Georgia, serif', textDecoration: 'none' }}>
          ANDREEA BERTA
        </Link>
      </header>

      <section style={wrap}>
        <h1 style={h1}>Întrebări frecvente — Salon de unghii EVOLIS Piatra Neamț</h1>
        <p style={muted}>Andreea Berta, tehniciană de unghii, fondatoarea salonului EVOLIS din Piatra Neamț.</p>
        {faq.map(f => (
          <div key={f.q}>
            <h2 style={h2}>{f.q}</h2>
            <p style={{ margin: 0 }}>{f.a}</p>
          </div>
        ))}
        <p style={{ marginTop: 40 }}>
          <Link href="/servicii" style={link}>Servicii și prețuri</Link> · <Link href="/programare" style={link}>Programare online</Link> · <Link href="/" style={link}>Pagina principală</Link>
        </p>
      </section>
    </main>
  )
}
