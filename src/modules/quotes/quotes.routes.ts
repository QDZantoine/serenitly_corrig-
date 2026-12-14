import { type Request, type Response, Router } from 'express'
import { DEMO_USER_ID } from '../../lib/demo-user.js'
import { isUniqueViolation, sendError } from '../../lib/http.js'
import { prisma } from '../../lib/prisma.js'

export const quotesRouter = Router()

// Les colonnes renvoyées au client : jamais toute la ligne par défaut
const publicFields = { id: true, quoteText: true, author: true, updatedAt: true } as const

// La citation doit exister, appartenir à l'utilisatrice et ne pas être supprimée
function findQuote(id: string) {
  return prisma.favoriteQuote.findFirst({ where: { id, userId: DEMO_USER_ID, deletedAt: null }, select: publicFields })
}

// GET /api/quotes : citations favorites non supprimées
quotesRouter.get('/', async (_req: Request, res: Response) => {
  const quotes = await prisma.favoriteQuote.findMany({
    where: { userId: DEMO_USER_ID, deletedAt: null },
    select: publicFields,
    orderBy: { createdAt: 'desc' },
  })
  res.json(quotes)
})

// POST /api/quotes : l'id peut être fourni par l'app (UUID généré hors ligne)
quotesRouter.post('/', async (req: Request, res: Response) => {
  const body: unknown = req.body
  if (typeof body !== 'object' || body === null || !('quoteText' in body) || typeof body.quoteText !== 'string') {
    sendError(res, 400, 'BAD_REQUEST', 'quoteText est obligatoire')
    return
  }
  const id = 'id' in body && typeof body.id === 'string' ? body.id : crypto.randomUUID()
  const author = 'author' in body && typeof body.author === 'string' ? body.author : null

  try {
    const quote = await prisma.favoriteQuote.create({
      data: { id, userId: DEMO_USER_ID, quoteText: body.quoteText, author },
      select: publicFields,
    })
    res.status(201).location(`/api/quotes/${quote.id}`).json(quote)
  } catch (error) {
    if (isUniqueViolation(error)) {
      sendError(res, 409, 'CONFLICT', 'Cette citation est déjà en favori')
      return
    }
    throw error // Express 5 transmet l'erreur au gestionnaire d'erreurs
  }
})

// GET /api/quotes/:id
quotesRouter.get('/:id', async (req: Request<{ id: string }>, res: Response) => {
  const quote = await findQuote(req.params.id)
  if (!quote) {
    sendError(res, 404, 'NOT_FOUND', 'Citation introuvable')
    return
  }
  res.json(quote)
})

// PATCH /api/quotes/:id
quotesRouter.patch('/:id', async (req: Request<{ id: string }>, res: Response) => {
  const id = req.params.id
  if (!(await findQuote(id))) {
    sendError(res, 404, 'NOT_FOUND', 'Citation introuvable')
    return
  }
  const body: unknown = req.body
  if (typeof body !== 'object' || body === null) {
    sendError(res, 400, 'BAD_REQUEST', 'Body JSON attendu')
    return
  }
  const data: { quoteText?: string; author?: string | null } = {}
  if ('quoteText' in body && typeof body.quoteText === 'string') data.quoteText = body.quoteText
  if ('author' in body && (typeof body.author === 'string' || body.author === null)) data.author = body.author

  const quote = await prisma.favoriteQuote.update({ where: { id }, data: { ...data, updatedAt: new Date() }, select: publicFields })
  res.json(quote)
})

// DELETE /api/quotes/:id : suppression logique (deletedAt), pour que la sync propage la suppression
quotesRouter.delete('/:id', async (req: Request<{ id: string }>, res: Response) => {
  const id = req.params.id
  if (!(await findQuote(id))) {
    sendError(res, 404, 'NOT_FOUND', 'Citation introuvable')
    return
  }
  await prisma.favoriteQuote.update({ where: { id }, data: { deletedAt: new Date() } })
  res.status(204).end()
})
