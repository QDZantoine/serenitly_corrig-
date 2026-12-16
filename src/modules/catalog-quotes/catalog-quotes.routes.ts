import { Router } from 'express'
import { requireAdmin, requireAuth } from '../../middlewares/auth.js'
import * as controller from './catalog-quotes.controller.js'

// Lecture : tout utilisateur connecté. Écriture : administrateurs seulement.
export const catalogQuotesRouter = Router()

catalogQuotesRouter.use(requireAuth)

catalogQuotesRouter.get('/', controller.list)
catalogQuotesRouter.get('/:id', controller.getOne)
catalogQuotesRouter.post('/', requireAdmin, controller.create)
catalogQuotesRouter.patch('/:id', requireAdmin, controller.update)
catalogQuotesRouter.delete('/:id', requireAdmin, controller.remove)
