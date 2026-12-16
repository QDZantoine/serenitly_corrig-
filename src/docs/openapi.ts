import { authPaths, authSchemas } from '../modules/auth/auth.docs.js'
import { catalogQuotesPaths, catalogQuotesSchemas } from '../modules/catalog-quotes/catalog-quotes.docs.js'
import { habitsPaths, habitsSchemas } from '../modules/habits/habits.docs.js'
import { mePaths, meSchemas } from '../modules/me/me.docs.js'
import { moodEntriesPaths, moodEntriesSchemas } from '../modules/mood-entries/mood-entries.docs.js'
import { quotesPaths, quotesSchemas } from '../modules/quotes/quotes.docs.js'
import { ok } from './helpers.js'

// La spécification est assemblée à partir de la doc de chaque module,
// elle-même générée depuis les schémas Zod qui valident les requêtes.
export const openApiDocument = {
  openapi: '3.1.0',
  info: {
    title: 'Serenitly API',
    version: '0.6.0',
    description: 'API de sauvegarde et de synchronisation de Serenitly, application mobile de bien-être. Projet fil rouge B3 Développement API.',
  },
  servers: [{ url: '/', description: 'Serveur courant' }],
  // Par défaut, toutes les routes demandent un jeton. Santé et authentification le désactivent (security: []).
  security: [{ bearerAuth: [] }],
  tags: [
    { name: 'Santé', description: 'État du serveur' },
    { name: 'Authentification', description: 'Inscription, connexion, jetons' },
    { name: 'Mon compte', description: 'Profil de l’utilisateur connecté' },
    { name: 'Check-in', description: 'Humeur, motivation et sommeil du jour (MoodEntry)' },
    { name: 'Habitudes', description: 'Habitudes et leur suivi jour par jour' },
    { name: 'Citations', description: 'Citations mises en favori (FavoriteQuote)' },
    { name: 'Catalogue de citations', description: 'Catalogue commun (Quote) : lecture pour tous, écriture réservée à ROLE_ADMIN' },
  ],
  components: {
    securitySchemes: {
      bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT', description: 'Access token obtenu avec /api/auth/login, valable 15 minutes' },
    },
    schemas: {
      ...authSchemas,
      ...meSchemas,
      ...moodEntriesSchemas,
      ...habitsSchemas,
      ...quotesSchemas,
      ...catalogQuotesSchemas,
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
      get: { tags: ['Santé'], summary: 'Vérifier que l’API répond', security: [], responses: { 200: ok('Le serveur fonctionne', { type: 'object', properties: { status: { type: 'string', example: 'ok' } } }) } },
    },
    ...authPaths,
    ...mePaths,
    ...moodEntriesPaths,
    ...habitsPaths,
    ...quotesPaths,
    ...catalogQuotesPaths,
  },
}
