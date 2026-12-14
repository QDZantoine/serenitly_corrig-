import type { Response } from 'express'

// Réponses d'erreur au même format partout : { error: { code, message } }
export function sendError(res: Response, status: number, code: string, message: string): void {
  res.status(status).json({ error: { code, message } })
}

// Code d'erreur Prisma quand une contrainte d'unicité est violée
export function isUniqueViolation(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002'
}
