import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { requireAuth } from '../../middlewares/auth.js'
import * as controller from './auth.controller.js'

// Contre la force brute : 20 tentatives par adresse IP et par quart d'heure, puis 429
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: { code: 'TOO_MANY_REQUESTS', message: 'Trop de tentatives, réessayez plus tard' } },
})

export const authRouter = Router()

authRouter.post('/register', authLimiter, controller.register)
authRouter.post('/login', authLimiter, controller.login)
authRouter.post('/refresh', authLimiter, controller.refresh)
authRouter.post('/logout', controller.logout)
authRouter.post('/logout-all', requireAuth, controller.logoutAll)
