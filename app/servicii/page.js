import Link from 'next/link'
import { getServiciiPublice, pretText, PROGRAM, SALON, SITE_URL } from '../lib/salonPublic'

export const revalidate = 3600

export const metadata = {
  title: 'Servicii și prețuri manichiură în Piatra Neamț — Salon EVOLIS',
  description: 'Prețurile la salonul EVOLIS din Piatra Neamț (B-dul Dacia nr. 6): manichiură clasică, rubber base, semipermanent, gel, construcție și întreținere gel/polygel, cu Andreea Berta. Programare online.',
  alternates: { canonical: '/servicii' },
  openGraph: {
    title: 'Servicii și prețuri manichiură în Piatra Neamț — Salon EVOLIS',
    description: 'Lista serviciilor, prețurilor și duratelor la salonul EVOLIS, Piatra Neamț.',
    url: `${SITE_URL}/servicii`,
    siteName: 'EVOLIS MANI — Andreea Berta',
    locale: 'ro_RO',
    type: 'website',
  },
}

const wrap = { maxWidth: 760, margin: '0 auto', padding: '40px 20px 80px', lineHeight: 1.65, color: '#1C1C1C' }
const h1 = { color: '#9B1B30', fontFamily: 'Georgia, serif', fontSize: 28, marginBottom: 8 }
const h2 = { color: '#9B1B30', fontFamily: 'Georgia, serif', fontSize: 22, marginTop: 36, marginBottom: 12 }
const muted = { color: '#666', fontSize: 14 }
const row = { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, padding: '12px 0', borderBottom: '1px solid #F0E8DF' }
const btn = { display: 'inline-block', background: 'linear-gradient(135deg, #9B1B30 0%, #7A1525 100%)', color: 'white', padding: '14px 32px', borderRadius: 50, textDecoration: 'none', letterSpacing: 2, fontSize: 14 }

function Lista({ items }) {
  return (
    <div>
      {items.map(s => (
        <div key={s.nume} style={row}>
          <div>
            <p style={{ margin: 0, fontSize: 16 }}>{s.nume}</p>
            {s.durata ? <p style={{ ...muted, margin: 0 }}>{s.durata} min</p> : null}
            {s.descriere ? <p style={{ ...muted, margin: '4px 0 0' }}>{s.descriere}</p> : null}
          </div>
          <p style={{ margin: 0, color: '#9B1B30', fontWeight: 'bold', whiteSpace: 'nowrap' }}>{pretText(s)}</p>
        </div>
      ))}
    </div>
  )
}

export default async function Servicii() {
  const { servicii, extras } = await getServiciiPublice()
  return (
    <main style={{ minHeight: '100vh', background: 'linear-gradient(160deg, #F7EFE5 0%, #EDE0D0 100%)' }}>
      <header style={{ background: 'linear-gradient(135deg, #9B1B30 0%, #7A1525 100%)', padding: '20px 40px', boxShadow: '0 4px 20px rgba(155,27,48,0.3)' }}>
        <Link href="/" style={{ color: 'white', fontSize: '20px', letterSpacing: '4px', fontFamily: 'Georgia, serif', textDecoration: 'none' }}>
          ANDREEA BERTA
        </Link>
      </header>

      <section style={wrap}>
        <h1 style={h1}>Servicii și prețuri manichiură în Piatra Neamț — Salon EVOLIS</h1>
        <p style={muted}>Salonul EVOLIS, Andreea Berta (tehniciană de unghii, fondatoarea salonului) · {SALON.addressDisplay}</p>

        <h2 style={h2}>Servicii principale</h2>
        {servicii.length ? <Lista items={servicii} /> : (
          <p>Lista de servicii se încarcă din programare: <Link href="/programare" style={{ color: '#9B1B30' }}>vezi serviciile și prețurile aici</Link>.</p>
        )}

        {extras.length > 0 && (
          <>
            <h2 style={h2}>Extra (se adaugă la un serviciu principal)</h2>
            <Lista items={extras} />
          </>
        )}

        <h2 style={h2}>Unde și când</h2>
        <p style={{ margin: '0 0 8px' }}><strong>Adresa:</strong> {SALON.addressDisplay}</p>
        <p style={{ margin: '0 0 8px' }}><strong>Telefon / WhatsApp:</strong> <a href={`tel:${SALON.telephone}`} style={{ color: '#9B1B30' }}>{SALON.telephoneDisplay}</a></p>
        <p style={{ margin: '0 0 4px' }}><strong>Program:</strong></p>
        <ul style={{ marginTop: 0 }}>
          {PROGRAM.map(p => <li key={p.zile}>{p.zile}: {p.ore}</li>)}
        </ul>
        <p style={muted}>Plata: numerar la salon sau transfer bancar. Detalii despre avans și anulare: <Link href="/intrebari-frecvente" style={{ color: '#9B1B30' }}>întrebări frecvente</Link>.</p>

        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <Link href="/programare" style={btn}>PROGRAMEAZĂ-TE ONLINE</Link>
        </div>
      </section>
    </main>
  )
}
