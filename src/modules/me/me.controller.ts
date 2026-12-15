import type { Request, Response } from 'express'
import { parse } from '../../lib/validation.js'
import { currentUserId } from '../../middlewares/current-user.js'
import { updateProfileSchema } from './me.schemas.js'
import * as service from './me.service.js'

export async function getProfile(req: Request, res: Response) {
  res.json(await service.getProfile(currentUserId(req)))
}

export async function updateProfile(req: Request, res: Response) {
  res.json(await service.updateProfile(currentUserId(req), parse(updateProfileSchema, req.body)))
}
