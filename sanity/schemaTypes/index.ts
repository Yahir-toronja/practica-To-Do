import { type SchemaTypeDefinition } from 'sanity'
import { landingPageType } from './landingPageType'
import { systemMessagesType } from './systemMessagesType'
import { appConfigType } from './appConfigType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [landingPageType, systemMessagesType, appConfigType],
}
