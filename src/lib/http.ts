import type { Response } from 'express'

// Réponses d'erreur au même format partout : { error: { code, message } }
export function sendError(res: Response, status: number, code: string, message: string): void {
  res.status(status).json({ error: { code, message } })
}
