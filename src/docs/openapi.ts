import { moodEntriesPaths, moodEntriesSchemas } from '../modules/mood-entries/mood-entries.docs.js'
import { quotesPaths, quotesSchemas } from '../modules/quotes/quotes.docs.js'
import { ok } from './helpers.js'

// La spécification est assemblée à partir de la doc de chaque module,
// elle-même générée depuis les schémas Zod qui valident les requêtes.
export const openApiDocument = {
  openapi: '3.1.0',
  info: {
    title: 'Serenitly API',
    version: '0.4.0',
    description: 'API de sauvegarde et de synchronisation de Serenitly, application mobile de bien-être. Projet fil rouge B3 Développement API.',
  },
  servers: [{ url: '/', description: 'Serveur courant' }],
  tags: [
    { name: 'Santé', description: 'État du serveur' },
    { name: 'Check-in', description: 'Humeur, motivation et sommeil du jour (MoodEntry)' },
    { name: 'Citations', description: 'Citations mises en favori (FavoriteQuote)' },
  ],
  components: {
    schemas: {
      ...moodEntriesSchemas,
      ...quotesSchemas,
      Error: {
        type: 'object',
        properties: {
          error: {
            type: 'object',
            properties: { code: { type: 'string', example: 'NOT_FOUND' }, message: { type: 'string' }, details: {} },
            required: ['code', 'message'],
          },
        },
        required: ['error'],
      },
    },
  },
  paths: {
    '/api/health': {
      get: { tags: ['Santé'], summary: 'Vérifier que l’API répond', responses: { 200: ok('Le serveur fonctionne', { type: 'object', properties: { status: { type: 'string', example: 'ok' } } }) } },
    },
    ...moodEntriesPaths,
    ...quotesPaths,
  },
}
