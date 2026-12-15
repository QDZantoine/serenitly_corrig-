import { body, error, idParam, ok, ref, toSchema } from '../../docs/helpers.js'
import { createQuoteSchema, quoteSchema, updateQuoteSchema } from './quotes.schemas.js'

export const quotesSchemas = {
  Quote: toSchema(quoteSchema, 'output'),
  CreateQuote: toSchema(createQuoteSchema),
  UpdateQuote: toSchema(updateQuoteSchema),
}

export const quotesPaths = {
  '/api/quotes': {
    get: { tags: ['Citations'], summary: 'Lister les citations favorites', responses: { 401: error('Jeton absent, invalide ou expiré'), 200: ok('Citations non supprimées', { type: 'array', items: ref('Quote') }) } },
    post: {
      tags: ['Citations'],
      summary: 'Ajouter une citation en favori',
      requestBody: body('CreateQuote'),
      responses: { 401: error('Jeton absent, invalide ou expiré'), 201: ok('Citation créée (en-tête Location)', ref('Quote')), 400: error('Données invalides'), 409: error('Citation déjà en favori') },
    },
  },
  '/api/quotes/{id}': {
    parameters: [idParam('de la citation')],
    get: { tags: ['Citations'], summary: 'Lire une citation', responses: { 401: error('Jeton absent, invalide ou expiré'), 200: ok('La citation', ref('Quote')), 404: error('Citation introuvable') } },
    patch: {
      tags: ['Citations'],
      summary: 'Modifier une citation',
      requestBody: body('UpdateQuote'),
      responses: { 401: error('Jeton absent, invalide ou expiré'), 200: ok('Citation modifiée', ref('Quote')), 400: error('Données invalides'), 404: error('Citation introuvable') },
    },
    delete: {
      tags: ['Citations'],
      summary: 'Supprimer une citation (suppression logique)',
      responses: { 401: error('Jeton absent, invalide ou expiré'), 204: ok('Citation supprimée'), 404: error('Citation introuvable') },
    },
  },
}
