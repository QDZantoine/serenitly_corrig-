import { z } from 'zod'

export const catalogQuoteSchema = z
  .object({
    id: z.uuid(),
    quoteText: z.string().meta({ example: 'Le bonheur est parfois caché dans l’inconnu.' }),
    author: z.string().nullable().meta({ example: 'Victor Hugo' }),
    updatedAt: z.iso.datetime(),
  })
  .meta({ description: 'Citation du catalogue commun' })

export const createCatalogQuoteSchema = z.object({
  quoteText: z.string().trim().min(1).max(500),
  author: z.string().trim().max(100).nullable().optional(),
})

export const updateCatalogQuoteSchema = createCatalogQuoteSchema.partial()

export type CreateCatalogQuoteInput = z.infer<typeof createCatalogQuoteSchema>
export type UpdateCatalogQuoteInput = z.infer<typeof updateCatalogQuoteSchema>
