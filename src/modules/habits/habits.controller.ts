import type { Request, Response } from 'express'
import { idParams, parse } from '../../lib/validation.js'
import { currentUserId } from '../../middlewares/current-user.js'
import { completionParams, completionsQuery, createHabitSchema, setCompletionSchema, updateHabitSchema } from './habits.schemas.js'
import * as service from './habits.service.js'

export async function list(req: Request, res: Response) {
  res.json(await service.list(currentUserId(req)))
}

export async function getOne(req: Request, res: Response) {
  res.json(await service.getOwned(currentUserId(req), parse(idParams, req.params).id))
}

export async function create(req: Request, res: Response) {
  const habit = await service.create(currentUserId(req), parse(createHabitSchema, req.body))
  res.status(201).location(`/api/habits/${habit.id}`).json(habit)
}

export async function update(req: Request, res: Response) {
  res.json(await service.update(currentUserId(req), parse(idParams, req.params).id, parse(updateHabitSchema, req.body)))
}

export async function remove(req: Request, res: Response) {
  await service.remove(currentUserId(req), parse(idParams, req.params).id)
  res.status(204).end()
}

export async function listCompletions(req: Request, res: Response) {
  const { id } = parse(idParams, req.params)
  res.json(await service.listCompletions(currentUserId(req), id, parse(completionsQuery, req.query)))
}

export async function setCompletion(req: Request, res: Response) {
  const { id, date } = parse(completionParams, req.params)
  const { completion, created } = await service.setCompletion(currentUserId(req), id, date, parse(setCompletionSchema, req.body))
  res.status(created ? 201 : 200).json(completion)
}
