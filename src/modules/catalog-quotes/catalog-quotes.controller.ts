import type { Request, Response } from 'express'
import { idParams, parse } from '../../lib/validation.js'
import { createCatalogQuoteSchema, updateCatalogQuoteSchema } from './catalog-quotes.schemas.js'
import * as service from './catalog-quotes.service.js'

export async function list(_req: Request, res: Response) {
  res.json(await service.list())
}

export async function getOne(req: Request, res: Response) {
  res.json(await service.getOne(parse(idParams, req.params).id))
}

export async function create(req: Request, res: Response) {
  const quote = await service.create(parse(createCatalogQuoteSchema, req.body))
  res.status(201).location(`/api/catalog/quotes/${quote.id}`).json(quote)
}

export async function update(req: Request, res: Response) {
  const { id } = parse(idParams, req.params)
  res.json(await service.update(id, parse(updateCatalogQuoteSchema, req.body)))
}

export async function remove(req: Request, res: Response) {
  await service.remove(parse(idParams, req.params).id)
  res.status(204).end()
}
