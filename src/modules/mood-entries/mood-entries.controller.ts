import type { Request, Response } from 'express'
import { idParams, parse } from '../../lib/validation.js'
import { currentUserId } from '../../middlewares/current-user.js'
import { createMoodEntrySchema, listMoodEntriesQuery, updateMoodEntrySchema } from './mood-entries.schemas.js'
import * as service from './mood-entries.service.js'

export async function list(req: Request, res: Response) {
  res.json(await service.list(currentUserId(req), parse(listMoodEntriesQuery, req.query)))
}

export async function getOne(req: Request, res: Response) {
  const { id } = parse(idParams, req.params)
  res.json(await service.getOwned(currentUserId(req), id))
}

export async function create(req: Request, res: Response) {
  const entry = await service.create(currentUserId(req), parse(createMoodEntrySchema, req.body))
  res.status(201).location(`/api/mood-entries/${entry.id}`).json(entry)
}

export async function update(req: Request, res: Response) {
  const { id } = parse(idParams, req.params)
  res.json(await service.update(currentUserId(req), id, parse(updateMoodEntrySchema, req.body)))
}

export async function remove(req: Request, res: Response) {
  const { id } = parse(idParams, req.params)
  await service.remove(currentUserId(req), id)
  res.status(204).end()
}
