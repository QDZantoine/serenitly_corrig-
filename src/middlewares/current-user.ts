import type { Request } from 'express'
import { unauthorized } from '../lib/errors.js'

// L'utilisateur placé dans req par requireAuth. Toutes les données sont filtrées avec cet id.
export function currentUserId(req: Request): string {
  if (!req.user) throw unauthorized()
  return req.user.id
}
