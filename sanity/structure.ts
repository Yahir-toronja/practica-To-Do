import type { StructureResolver } from 'sanity/structure'

// https://www.sanity.io/docs/structure-builder-cheat-sheet
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenido')
    .items([
      S.documentTypeListItem('landingPage').title('Landing Page'),
      S.documentTypeListItem('systemMessages').title('Mensajes del Sistema'),
      S.documentTypeListItem('appConfig').title('Configuración de la App'),
    ])
