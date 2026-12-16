import type { NextFunction, Request, Response } from 'express'
import { forbidden, unauthorized } from '../lib/errors.js'
import { type AuthUser, verifyAccessToken } from '../lib/jwt.js'
import { prisma } from '../lib/prisma.js'
import { currentUserId } from './current-user.js'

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

// À placer après requireAuth. Le rôle est relu en base à chaque requête (le jeton ne contient
// que l'id) : retirer ROLE_ADMIN à quelqu'un prend effet tout de suite.
export async function requireAdmin(req: Request, _res: Response, next: NextFunction) {
  const user = await prisma.user.findFirst({ where: { id: currentUserId(req), deletedAt: null }, select: { roles: true } })
  const roles = Array.isArray(user?.roles) ? user.roles : []
  if (!roles.includes('ROLE_ADMIN')) throw forbidden('Réservé aux administrateurs')
  next()
}
