import type { Request, Response } from 'express'
import { currentUserId } from '../../middlewares/current-user.js'
import { idParams, parse } from '../../lib/validation.js'
import { createQuoteSchema, updateQuoteSchema } from './quotes.schemas.js'
import * as service from './quotes.service.js'

// Le contrôleur lit la requête, valide, appelle le service et choisit le code HTTP
export async function list(req: Request, res: Response) {
  res.json(await service.list(currentUserId(req)))
}

export async function getOne(req: Request, res: Response) {
  const { id } = parse(idParams, req.params)
  res.json(await service.getOwned(currentUserId(req), id))
}

export async function create(req: Request, res: Response) {
  const quote = await service.create(currentUserId(req), parse(createQuoteSchema, req.body))
  res.status(201).location(`/api/quotes/${quote.id}`).json(quote)
}

export async function update(req: Request, res: Response) {
  const { id } = parse(idParams, req.params)
  res.json(await service.update(currentUserId(req), id, parse(updateQuoteSchema, req.body)))
}

export async function remove(req: Request, res: Response) {
  const { id } = parse(idParams, req.params)
  await service.remove(currentUserId(req), id)
  res.status(204).end()
}
