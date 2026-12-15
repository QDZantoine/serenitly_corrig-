import { Router } from 'express'
import { requireAuth } from '../../middlewares/auth.js'
import * as controller from './mood-entries.controller.js'

export const moodEntriesRouter = Router()

// Données personnelles : jeton obligatoire, et chaque requête est filtrée sur l'utilisateur du jeton
moodEntriesRouter.use(requireAuth)

moodEntriesRouter.get('/', controller.list)
moodEntriesRouter.post('/', controller.create)
moodEntriesRouter.get('/:id', controller.getOne)
moodEntriesRouter.patch('/:id', controller.update)
moodEntriesRouter.delete('/:id', controller.remove)
