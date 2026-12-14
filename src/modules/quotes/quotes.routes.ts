import { type Request, type Response, Router } from 'express'
import { sendError } from '../../lib/http.js'
import { type Quote, quotes } from './quotes.store.js'

export const quotesRouter = Router()

// GET /api/quotes
quotesRouter.get('/', (_req: Request, res: Response) => {
  res.json(quotes)
})

// POST /api/quotes : 201 + en-tête Location
quotesRouter.post('/', (req: Request, res: Response) => {
  const body: unknown = req.body
  if (typeof body !== 'object' || body === null || !('quoteText' in body) || typeof body.quoteText !== 'string') {
    sendError(res, 400, 'BAD_REQUEST', 'quoteText est obligatoire')
    return
  }
  const author = 'author' in body && typeof body.author === 'string' ? body.author : null

  const quote: Quote = { id: crypto.randomUUID(), quoteText: body.quoteText, author }
  quotes.push(quote)
  res.status(201).location(`/api/quotes/${quote.id}`).json(quote)
})

// GET /api/quotes/:id
quotesRouter.get('/:id', (req: Request, res: Response) => {
  const quote = quotes.find((q) => q.id === req.params.id)
  if (!quote) {
    sendError(res, 404, 'NOT_FOUND', 'Citation introuvable')
    return
  }
  res.json(quote)
})

// PATCH /api/quotes/:id : modifie seulement les champs envoyés
quotesRouter.patch('/:id', (req: Request, res: Response) => {
  const quote = quotes.find((q) => q.id === req.params.id)
  if (!quote) {
    sendError(res, 404, 'NOT_FOUND', 'Citation introuvable')
    return
  }
  const body: unknown = req.body
  if (typeof body !== 'object' || body === null) {
    sendError(res, 400, 'BAD_REQUEST', 'Body JSON attendu')
    return
  }
  if ('quoteText' in body && typeof body.quoteText === 'string') quote.quoteText = body.quoteText
  if ('author' in body && (typeof body.author === 'string' || body.author === null)) quote.author = body.author
  res.json(quote)
})

// DELETE /api/quotes/:id : 204 sans body
quotesRouter.delete('/:id', (req: Request, res: Response) => {
  const index = quotes.findIndex((q) => q.id === req.params.id)
  if (index === -1) {
    sendError(res, 404, 'NOT_FOUND', 'Citation introuvable')
    return
  }
  quotes.splice(index, 1)
  res.status(204).end()
})
