import { Router } from 'express'
import { requireAuth } from '../../middlewares/auth.js'
import * as controller from './me.controller.js'

export const meRouter = Router()

// Toutes les routes /api/me demandent un jeton valide
meRouter.use(requireAuth)
meRouter.get('/', controller.getProfile)
meRouter.patch('/', controller.updateProfile)
meRouter.delete('/', controller.deleteAccount)
