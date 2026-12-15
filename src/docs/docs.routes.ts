import { Scalar } from '@scalar/express-api-reference'
import { Router } from 'express'
import { openApiDocument } from './openapi.js'

export const docsRouter = Router()

// La spécification brute, lisible par les machines (génération de client, Postman, tests)
docsRouter.get('/openapi.json', (_req, res) => {
  res.json(openApiDocument)
})

// La documentation interactive Scalar, lisible par les humains
docsRouter.use('/docs', Scalar({ url: '/api/openapi.json', pageTitle: 'Serenitly API' }))
