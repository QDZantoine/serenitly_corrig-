import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import { env } from './config/env.js'
import { docsRouter } from './docs/docs.routes.js'
import { errorHandler, notFoundHandler } from './middlewares/error-handler.js'
import { logger } from './middlewares/logger.js'
import { authRouter } from './modules/auth/auth.routes.js'
import { catalogQuotesRouter } from './modules/catalog-quotes/catalog-quotes.routes.js'
import { habitsRouter } from './modules/habits/habits.routes.js'
import { meRouter } from './modules/me/me.routes.js'
import { moodEntriesRouter } from './modules/mood-entries/mood-entries.routes.js'
import { quotesRouter } from './modules/quotes/quotes.routes.js'

// L'application est créée dans une fonction : les tests l'utilisent sans ouvrir de port.
export function createApp() {
  const app = express()
  app.use(logger)

  // Documentation montée AVANT Helmet : sa politique de sécurité (CSP) bloquerait
  // le script de Scalar chargé depuis un CDN.
  app.use('/api', docsRouter)

  app.use(helmet())
  // CORS ne concerne que les navigateurs : l'app Flutter n'envoie pas d'en-tête Origin
  app.use(cors({ origin: env.CORS_ORIGINS }))
  app.use(express.json({ limit: '100kb' }))

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' })
  })
  app.use('/api/auth', authRouter)
  app.use('/api/me', meRouter)
  app.use('/api/mood-entries', moodEntriesRouter)
  app.use('/api/habits', habitsRouter)
  app.use('/api/quotes', quotesRouter)
  app.use('/api/catalog/quotes', catalogQuotesRouter)

  app.use(notFoundHandler)
  app.use(errorHandler)
  return app
}
