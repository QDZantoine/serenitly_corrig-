import type { NextFunction, Request, Response } from 'express'
import { env } from '../config/env.js'
import { AppError } from '../lib/errors.js'

// Un seul endroit pour toutes les erreurs. Express 5 y envoie aussi les erreurs des fonctions async.
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  if (err instanceof AppError) {
    res.status(err.status).json({ error: { code: err.code, message: err.message, details: err.details } })
    return
  }
  // JSON invalide ou body trop gros : express.json() lève une erreur avec un statut 4xx
  if (typeof err === 'object' && err !== null && 'status' in err && typeof err.status === 'number' && err.status < 500) {
    res.status(err.status).json({ error: { code: 'BAD_REQUEST', message: 'Requête invalide' } })
    return
  }
  console.error(err)
  // Jamais de stack trace au client : elle renseigne un attaquant sur le code
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: env.NODE_ENV === 'production' ? 'Erreur interne' : String(err) } })
}

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({ error: { code: 'NOT_FOUND', message: `Route ${req.method} ${req.path} introuvable` } })
}
