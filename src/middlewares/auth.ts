import type { NextFunction, Request, Response } from 'express'
import { unauthorized } from '../lib/errors.js'
import { type AuthUser, verifyAccessToken } from '../lib/jwt.js'

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser
    }
  }
}

// Vérifie "Authorization: Bearer <jeton>" et place l'utilisateur dans req.user
export async function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const header = req.get('authorization')
  if (!header?.startsWith('Bearer ')) {
    throw unauthorized()
  }
  req.user = await verifyAccessToken(header.slice('Bearer '.length))
  next()
}
