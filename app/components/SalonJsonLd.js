// Server component: NailSalon JSON-LD with real services/prices (read-only, revalidated hourly)
import { getServiciiPublice, buildSalonJsonLd } from '../lib/salonPublic'

export default async function SalonJsonLd() {
  const data = await getServiciiPublice()
  const jsonLd = buildSalonJsonLd(data)
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
}
