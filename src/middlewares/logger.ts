import type { NextFunction, Request, Response } from 'express'

// Affiche méthode, URL, statut et durée de chaque requête
export function logger(req: Request, res: Response, next: NextFunction): void {
  const start = performance.now()
  res.on('finish', () => {
    const ms = Math.round(performance.now() - start)
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${ms}ms`)
  })
  next()
}
