import { z } from 'zod'
import { createQuoteSchema, quoteSchema, updateQuoteSchema } from '../modules/quotes/quotes.schemas.js'

// La documentation est générée à partir des mêmes schémas Zod que la validation :
// impossible que la doc et le code divergent sur le format des données.
function toSchema(schema: z.ZodType, io: 'input' | 'output') {
  const { $schema: _ignored, ...jsonSchema } = z.toJSONSchema(schema, { io, unrepresentable: 'any' })
  return jsonSchema
}

const json = (ref: string) => ({ 'application/json': { schema: { $ref: `#/components/schemas/${ref}` } } })
const error = (description: string) => ({ description, content: json('Error') })
const idParam = { name: 'id', in: 'path', required: true, description: 'UUID de la citation', schema: { type: 'string', format: 'uuid' } }

export const openApiDocument = {
  openapi: '3.1.0',
  info: {
    title: 'Serenitly API',
    version: '0.3.0',
    description:
      'API de sauvegarde et de synchronisation de Serenitly, application mobile de bien-être. ' +
      'Projet fil rouge B3 Développement API. Jusqu’au jour 4, toutes les données appartiennent à l’utilisatrice de démonstration.',
  },
  servers: [{ url: '/', description: 'Serveur courant' }],
  tags: [
    { name: 'Santé', description: 'État du serveur' },
    { name: 'Citations', description: 'Citations mises en favori (FavoriteQuote)' },
  ],
  components: {
    schemas: {
      Quote: toSchema(quoteSchema, 'output'),
      CreateQuote: toSchema(createQuoteSchema, 'input'),
      UpdateQuote: toSchema(updateQuoteSchema, 'input'),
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
      get: {
        tags: ['Santé'],
        summary: 'Vérifier que l’API répond',
        responses: {
          200: {
            description: 'Le serveur fonctionne',
            content: { 'application/json': { schema: { type: 'object', properties: { status: { type: 'string', example: 'ok' } } } } },
          },
        },
      },
    },
    '/api/quotes': {
      get: {
        tags: ['Citations'],
        summary: 'Lister les citations favorites',
        description: 'Les citations supprimées (deletedAt renseigné) ne sont pas renvoyées.',
        responses: {
          200: { description: 'Liste des citations', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Quote' } } } } },
        },
      },
      post: {
        tags: ['Citations'],
        summary: 'Ajouter une citation en favori',
        requestBody: { required: true, content: json('CreateQuote') },
        responses: {
          201: { description: 'Citation créée. L’en-tête Location donne son URL.', content: json('Quote') },
          400: error('Données invalides'),
          409: error('Citation déjà en favori'),
        },
      },
    },
    '/api/quotes/{id}': {
      parameters: [idParam],
      get: {
        tags: ['Citations'],
        summary: 'Lire une citation',
        responses: { 200: { description: 'La citation', content: json('Quote') }, 404: error('Citation introuvable') },
      },
      patch: {
        tags: ['Citations'],
        summary: 'Modifier une citation',
        requestBody: { required: true, content: json('UpdateQuote') },
        responses: { 200: { description: 'Citation modifiée', content: json('Quote') }, 400: error('Données invalides'), 404: error('Citation introuvable') },
      },
      delete: {
        tags: ['Citations'],
        summary: 'Supprimer une citation (suppression logique)',
        description: 'La ligne reste en base avec deletedAt renseigné, pour que la suppression soit synchronisée sur les autres appareils.',
        responses: { 204: { description: 'Citation supprimée' }, 404: error('Citation introuvable') },
      },
    },
  },
}
