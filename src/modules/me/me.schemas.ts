import { z } from 'zod'

export const profileSchema = z.object({
  id: z.uuid(),
  email: z.email(),
  nickname: z.string().nullable(),
  healthConsentAt: z.iso.datetime().nullable(),
  createdAt: z.iso.datetime(),
})

export const updateProfileSchema = z.object({ nickname: z.string().trim().min(1).max(50).nullable() })

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>
