import type { Request } from 'express'
import { DEMO_USER_ID } from '../lib/demo-user.js'

// Palier S4 : toujours l'utilisatrice de démonstration.
// Au palier S5, cette fonction lit l'utilisateur placé dans req par requireAuth.
export function currentUserId(_req: Request): string {
  return DEMO_USER_ID
}
