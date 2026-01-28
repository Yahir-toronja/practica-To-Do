import { client } from '@/sanity/lib/client'
import { landingPageQuery } from '@/sanity/lib/queries'
import { LandingPage } from '@/sanity/lib/types'
import LandingPageClient from './LandingPageClient'

export default async function PaginaInicio() {
  // Fetch contenido de Sanity en el servidor
  const landing: LandingPage | null = await client.fetch(landingPageQuery)

  // Pasar contenido como props al Client Component
  return <LandingPageClient contenido={landing} />
}
