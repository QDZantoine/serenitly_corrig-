import type { Request, Response } from 'express'
import { parse } from '../../lib/validation.js'
import { loginSchema, refreshSchema, registerSchema } from './auth.schemas.js'
import { currentUserId } from '../../middlewares/current-user.js'
import * as service from './auth.service.js'

export async function register(req: Request, res: Response) {
  res.status(201).json(await service.register(parse(registerSchema, req.body)))
}

export async function login(req: Request, res: Response) {
  res.json(await service.login(parse(loginSchema, req.body)))
}

export async function refresh(req: Request, res: Response) {
  res.json(await service.refresh(parse(refreshSchema, req.body).refreshToken))
}

export async function logout(req: Request, res: Response) {
  await service.logout(parse(refreshSchema, req.body).refreshToken)
  res.status(204).end()
}

// Déconnecte tous les appareils (téléphone perdu, mot de passe compromis)
export async function logoutAll(req: Request, res: Response) {
  await service.revokeAllSessions(currentUserId(req))
  res.status(204).end()
}
