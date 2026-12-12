// Mesajul pentru butonul „Cere review” din admin (secțiunea SMS-uri).
// Ca să schimbi textul sau linkul Google, modifici DOAR aici.
export const REVIEW_TEXT =
  'Suntem recunoscători că ne-ai ales pe noi și ne-ar ajuta mult un review sincer din partea ta ❤️💅🏼 https://g.page/r/CZ_CiMNpimEOEBE/review'

// Link WhatsApp (wa.me/<numar fara +>) cu mesajul de review gata scris.
// Numarul local RO (0xxx) -> prefixTara + rest; numarul cu cod de tara ramane ca atare.
export function linkCereReview(telefon, prefixTara = '40') {
  const d = String(telefon || '').replace(/\D/g, '').replace(/^00/, '')
  const international = d.startsWith('0') ? prefixTara + d.slice(1) : d
  return `https://wa.me/${international}?text=${encodeURIComponent(REVIEW_TEXT)}`
}
