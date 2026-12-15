import { Router } from 'express'
import { requireAuth } from '../../middlewares/auth.js'
import * as controller from './quotes.controller.js'

// Les routes : l'URL, la méthode, le contrôleur
export const quotesRouter = Router()

// Données personnelles : jeton obligatoire, et chaque requête est filtrée sur l'utilisateur du jeton
quotesRouter.use(requireAuth)

quotesRouter.get('/', controller.list)
quotesRouter.post('/', controller.create)
quotesRouter.get('/:id', controller.getOne)
quotesRouter.patch('/:id', controller.update)
quotesRouter.delete('/:id', controller.remove)
