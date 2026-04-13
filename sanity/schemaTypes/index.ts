import { type SchemaTypeDefinition } from 'sanity'
import { vehicleType } from './vehicle'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [vehicleType],
}
