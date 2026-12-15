import { body, error, idParam, ok, ref, toSchema } from '../../docs/helpers.js'
import { completionSchema, createHabitSchema, habitSchema, setCompletionSchema, updateHabitSchema } from './habits.schemas.js'

export const habitsSchemas = {
  Habit: toSchema(habitSchema, 'output'),
  CreateHabit: toSchema(createHabitSchema),
  UpdateHabit: toSchema(updateHabitSchema),
  HabitCompletion: toSchema(completionSchema, 'output'),
  SetCompletion: toSchema(setCompletionSchema),
}

const unauthorized = error('Jeton absent, invalide ou expiré')
const notFound = error('Habitude introuvable')
const dateQuery = (name: string) => ({ name, in: 'query', schema: { type: 'string', format: 'date' } })

export const habitsPaths = {
  '/api/habits': {
    get: { tags: ['Habitudes'], summary: 'Lister mes habitudes', responses: { 200: ok('Habitudes', { type: 'array', items: ref('Habit') }), 401: unauthorized } },
    post: { tags: ['Habitudes'], summary: 'Créer une habitude', requestBody: body('CreateHabit'), responses: { 201: ok('Habitude créée', ref('Habit')), 400: error('Données invalides'), 401: unauthorized } },
  },
  '/api/habits/{id}': {
    parameters: [idParam('de l’habitude')],
    get: { tags: ['Habitudes'], summary: 'Lire une habitude', responses: { 200: ok('L’habitude', ref('Habit')), 401: unauthorized, 404: notFound } },
    patch: { tags: ['Habitudes'], summary: 'Renommer une habitude', requestBody: body('UpdateHabit'), responses: { 200: ok('Habitude modifiée', ref('Habit')), 400: error('Données invalides'), 401: unauthorized, 404: notFound } },
    delete: { tags: ['Habitudes'], summary: 'Supprimer une habitude (suppression logique)', responses: { 204: ok('Habitude supprimée'), 401: unauthorized, 404: notFound } },
  },
  '/api/habits/{id}/completions': {
    parameters: [idParam('de l’habitude')],
    get: {
      tags: ['Habitudes'],
      summary: 'Lister les suivis d’une habitude',
      parameters: [dateQuery('from'), dateQuery('to')],
      responses: { 200: ok('Suivis', { type: 'array', items: ref('HabitCompletion') }), 401: unauthorized, 404: notFound },
    },
  },
  '/api/habits/{id}/completions/{date}': {
    parameters: [idParam('de l’habitude'), { name: 'date', in: 'path', required: true, schema: { type: 'string', format: 'date' } }],
    put: {
      tags: ['Habitudes'],
      summary: 'Cocher ou décocher une habitude pour un jour',
      description: 'Idempotent : un seul suivi par habitude et par jour. 201 s’il est créé, 200 s’il existait.',
      requestBody: body('SetCompletion'),
      responses: { 200: ok('Suivi modifié', ref('HabitCompletion')), 201: ok('Suivi créé', ref('HabitCompletion')), 400: error('Données invalides'), 401: unauthorized, 404: notFound },
    },
  },
}
