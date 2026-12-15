import type { Request } from 'express'
import { DEMO_USER_ID } from '../lib/demo-user.js'

// Palier S5 : si requireAuth est passé, on prend l'utilisateur du jeton.
// Sinon (routes pas encore protégées), l'utilisatrice de démonstration. Supprimé au palier S6.
export function currentUserId(req: Request): string {
  return req.user?.id ?? DEMO_USER_ID
}
