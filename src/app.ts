import express from 'express'
import { docsRouter } from './docs/docs.routes.js'
import { errorHandler } from './middlewares/error-handler.js'
import { logger } from './middlewares/logger.js'
import { quotesRouter } from './modules/quotes/quotes.routes.js'

// L'application est créée dans une fonction : les tests du jour 5 l'utilisent sans ouvrir de port.
export function createApp() {
  const app = express()
  app.use(express.json())
  app.use(logger)

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' })
  })
  app.use('/api', docsRouter) // /api/docs et /api/openapi.json
  app.use('/api/quotes', quotesRouter)

  app.use(errorHandler)
  return app
}
