import { z } from 'zod'

export const habitSchema = z.object({ id: z.uuid(), name: z.string(), updatedAt: z.iso.datetime() }).meta({ description: 'Habitude à suivre' })
export const createHabitSchema = z.object({ id: z.uuid().optional(), name: z.string().trim().min(1).max(100) })
export const updateHabitSchema = createHabitSchema.omit({ id: true })

export const completionSchema = z
  .object({ id: z.uuid(), habitId: z.uuid(), date: z.iso.date(), isCompleted: z.boolean(), updatedAt: z.iso.datetime() })
  .meta({ description: 'Suivi d’une habitude pour un jour' })
// PUT : on fixe l'état d'un jour, qu'il existe déjà ou non (idempotent)
export const setCompletionSchema = z.object({ id: z.uuid().optional(), isCompleted: z.boolean() })
export const completionParams = z.object({ id: z.uuid(), date: z.iso.date() })
export const completionsQuery = z.object({ from: z.iso.date().optional(), to: z.iso.date().optional() })

export type CreateHabitInput = z.infer<typeof createHabitSchema>
export type UpdateHabitInput = z.infer<typeof updateHabitSchema>
export type SetCompletionInput = z.infer<typeof setCompletionSchema>
export type CompletionsQuery = z.infer<typeof completionsQuery>
