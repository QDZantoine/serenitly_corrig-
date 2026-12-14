import type { NextFunction, Request, Response } from 'express'

// Version simple : complétée au jour 3 avec AppError et Zod.
// Un middleware à 4 paramètres est un gestionnaire d'erreurs, déclaré en dernier.
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  // JSON invalide dans le body : express.json() lève une erreur avec status 400
  if (typeof err === 'object' && err !== null && 'status' in err && err.status === 400) {
    res.status(400).json({ error: { code: 'BAD_REQUEST', message: 'JSON invalide' } })
    return
  }
  console.error(err)
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Erreur interne' } })
}
