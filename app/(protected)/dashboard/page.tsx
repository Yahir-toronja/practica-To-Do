import { client } from '@/sanity/lib/client'
import { systemMessagesQuery, appConfigQuery } from '@/sanity/lib/queries'
import { SystemMessages, AppConfig } from '@/sanity/lib/types'
import DashboardClient from './DashboardClient'

export default async function DashboardPage() {
    // Fetch contenido de Sanity en el servidor
    const [mensajes, config] = await Promise.all([
        client.fetch<SystemMessages | null>(systemMessagesQuery),
        client.fetch<AppConfig | null>(appConfigQuery),
    ])

    return <DashboardClient mensajes={mensajes} config={config} />
}
