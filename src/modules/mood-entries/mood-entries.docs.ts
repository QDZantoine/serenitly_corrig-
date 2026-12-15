import { body, error, idParam, ok, pageParams, paginated, ref, toSchema } from '../../docs/helpers.js'
import { createMoodEntrySchema, moodEntrySchema, updateMoodEntrySchema } from './mood-entries.schemas.js'

export const moodEntriesSchemas = {
  MoodEntry: toSchema(moodEntrySchema, 'output'),
  CreateMoodEntry: toSchema(createMoodEntrySchema),
  UpdateMoodEntry: toSchema(updateMoodEntrySchema),
}

const dateParam = (name: string, description: string) => ({ name, in: 'query', description, schema: { type: 'string', format: 'date' } })

export const moodEntriesPaths = {
  '/api/mood-entries': {
    get: {
      tags: ['Check-in'],
      summary: 'Lister les check-in (paginé, filtrable par dates)',
      parameters: [...pageParams, dateParam('from', 'Date de début incluse'), dateParam('to', 'Date de fin incluse')],
      responses: { 401: error('Jeton absent, invalide ou expiré'), 200: ok('Page de check-in', paginated('MoodEntry')), 400: error('Paramètres invalides') },
    },
    post: {
      tags: ['Check-in'],
      summary: 'Enregistrer le check-in d’une journée',
      requestBody: body('CreateMoodEntry'),
      responses: { 401: error('Jeton absent, invalide ou expiré'), 201: ok('Check-in créé', ref('MoodEntry')), 400: error('Note hors de 0 à 10 ou date invalide'), 409: error('Un check-in existe déjà ce jour-là') },
    },
  },
  '/api/mood-entries/{id}': {
    parameters: [idParam('du check-in')],
    get: { tags: ['Check-in'], summary: 'Lire un check-in', responses: { 401: error('Jeton absent, invalide ou expiré'), 200: ok('Le check-in', ref('MoodEntry')), 404: error('Check-in introuvable') } },
    patch: {
      tags: ['Check-in'],
      summary: 'Corriger les notes d’un check-in',
      requestBody: body('UpdateMoodEntry'),
      responses: { 401: error('Jeton absent, invalide ou expiré'), 200: ok('Check-in modifié', ref('MoodEntry')), 400: error('Données invalides'), 404: error('Check-in introuvable') },
    },
    delete: { tags: ['Check-in'], summary: 'Supprimer un check-in (suppression logique)', responses: { 401: error('Jeton absent, invalide ou expiré'), 204: ok('Check-in supprimé'), 404: error('Check-in introuvable') } },
  },
}
