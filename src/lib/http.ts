import type { Response } from 'express'
import { z } from 'zod'

// Réponses d'erreur au même format partout : { error: { code, message, details? } }
export function sendError(res: Response, status: number, code: string, message: string, details?: unknown): void {
  res.status(status).json({ error: { code, message, details } })
}

// Valide une donnée avec un schéma Zod : renvoie la donnée typée, ou envoie une 400 et renvoie null
export function validate<T extends z.ZodType>(schema: T, data: unknown, res: Response): z.output<T> | null {
  const result = schema.safeParse(data)
  if (!result.success) {
    sendError(res, 400, 'BAD_REQUEST', 'Données invalides', z.flattenError(result.error))
    return null
  }
  return result.data
}

// Code d'erreur Prisma quand une contrainte d'unicité est violée
export function isUniqueViolation(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === 'P2002'
}
