import { z } from 'zod'
import { paginationQuery } from '../../lib/validation.js'

const score = z.number().int().min(0).max(10)

export const moodEntrySchema = z
  .object({
    id: z.uuid(),
    date: z.iso.date().meta({ example: '2026-12-15' }),
    mood: score,
    motivation: score,
    sleep: score,
    updatedAt: z.iso.datetime(),
  })
  .meta({ description: 'Check-in d’une journée : humeur, motivation et sommeil notés de 0 à 10' })

export const createMoodEntrySchema = z.object({
  id: z.uuid().optional().meta({ description: 'UUID généré par l’app. Généré par le serveur s’il est absent.' }),
  date: z.iso.date(),
  mood: score,
  motivation: score,
  sleep: score,
})

export const updateMoodEntrySchema = createMoodEntrySchema.omit({ id: true, date: true }).partial()

export const listMoodEntriesQuery = paginationQuery.extend({
  from: z.iso.date().optional(),
  to: z.iso.date().optional(),
})

export type CreateMoodEntryInput = z.infer<typeof createMoodEntrySchema>
export type UpdateMoodEntryInput = z.infer<typeof updateMoodEntrySchema>
export type ListMoodEntriesQuery = z.output<typeof listMoodEntriesQuery>
