import { Router } from 'express'
import * as controller from './quotes.controller.js'

// Les routes : l'URL, la méthode, le contrôleur
export const quotesRouter = Router()

quotesRouter.get('/', controller.list)
quotesRouter.post('/', controller.create)
quotesRouter.get('/:id', controller.getOne)
quotesRouter.patch('/:id', controller.update)
quotesRouter.delete('/:id', controller.remove)
