import { Router } from 'express'
import { requireAuth } from '../../middlewares/auth.js'
import * as controller from './habits.controller.js'

export const habitsRouter = Router()

habitsRouter.use(requireAuth)
habitsRouter.get('/', controller.list)
habitsRouter.post('/', controller.create)
habitsRouter.get('/:id', controller.getOne)
habitsRouter.patch('/:id', controller.update)
habitsRouter.delete('/:id', controller.remove)
// Suivi jour par jour : PUT /api/habits/:id/completions/2026-12-17 { isCompleted: true }
habitsRouter.get('/:id/completions', controller.listCompletions)
habitsRouter.put('/:id/completions/:date', controller.setCompletion)
