import { Router } from 'express'
import * as controller from './mood-entries.controller.js'

export const moodEntriesRouter = Router()

moodEntriesRouter.get('/', controller.list)
moodEntriesRouter.post('/', controller.create)
moodEntriesRouter.get('/:id', controller.getOne)
moodEntriesRouter.patch('/:id', controller.update)
moodEntriesRouter.delete('/:id', controller.remove)
