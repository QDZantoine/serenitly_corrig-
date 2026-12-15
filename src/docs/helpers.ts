import { z } from 'zod'

// Petites fonctions pour écrire la spécification OpenAPI sans se répéter
export function toSchema(schema: z.ZodType, io: 'input' | 'output' = 'input') {
  const { $schema: _ignored, ...jsonSchema } = z.toJSONSchema(schema, { io, unrepresentable: 'any' })
  return jsonSchema
}

export const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` })
export const json = (schema: object) => ({ 'application/json': { schema } })
export const body = (name: string) => ({ required: true, content: json(ref(name)) })
export const ok = (description: string, schema?: object) => (schema ? { description, content: json(schema) } : { description })
export const error = (description: string) => ({ description, content: json(ref('Error')) })
export const idParam = (what: string) => ({ name: 'id', in: 'path', required: true, description: `UUID ${what}`, schema: { type: 'string', format: 'uuid' } })
export const pageParams = [
  { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1, default: 1 } },
  { name: 'limit', in: 'query', schema: { type: 'integer', minimum: 1, maximum: 100, default: 20 } },
]
export const paginated = (name: string) => ({
  type: 'object',
  properties: {
    data: { type: 'array', items: ref(name) },
    meta: {
      type: 'object',
      properties: { page: { type: 'integer' }, limit: { type: 'integer' }, total: { type: 'integer' }, totalPages: { type: 'integer' } },
    },
  },
})
