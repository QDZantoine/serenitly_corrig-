import { body, error, idParam, ok, ref, toSchema } from '../../docs/helpers.js'
import { catalogQuoteSchema, createCatalogQuoteSchema, updateCatalogQuoteSchema } from './catalog-quotes.schemas.js'

export const catalogQuotesSchemas = {
  CatalogQuote: toSchema(catalogQuoteSchema, 'output'),
  CreateCatalogQuote: toSchema(createCatalogQuoteSchema),
  UpdateCatalogQuote: toSchema(updateCatalogQuoteSchema),
}

const unauthorized = error('Jeton absent, invalide ou expiré')
const forbidden = error('Réservé aux administrateurs (ROLE_ADMIN)')
const tags = ['Catalogue de citations']

export const catalogQuotesPaths = {
  '/api/catalog/quotes': {
    get: { tags, summary: 'Lister le catalogue', responses: { 401: unauthorized, 200: ok('Citations du catalogue', { type: 'array', items: ref('CatalogQuote') }) } },
    post: {
      tags,
      summary: 'Ajouter une citation au catalogue (admin)',
      requestBody: body('CreateCatalogQuote'),
      responses: { 401: unauthorized, 403: forbidden, 201: ok('Citation créée (en-tête Location)', ref('CatalogQuote')), 400: error('Données invalides'), 409: error('Citation déjà dans le catalogue') },
    },
  },
  '/api/catalog/quotes/{id}': {
    parameters: [idParam('de la citation')],
    get: { tags, summary: 'Lire une citation du catalogue', responses: { 401: unauthorized, 200: ok('La citation', ref('CatalogQuote')), 404: error('Citation introuvable') } },
    patch: {
      tags,
      summary: 'Modifier une citation du catalogue (admin)',
      requestBody: body('UpdateCatalogQuote'),
      responses: { 401: unauthorized, 403: forbidden, 200: ok('Citation modifiée', ref('CatalogQuote')), 400: error('Données invalides'), 404: error('Citation introuvable'), 409: error('Citation déjà dans le catalogue') },
    },
    delete: {
      tags,
      summary: 'Supprimer une citation du catalogue (admin, définitif)',
      responses: { 401: unauthorized, 403: forbidden, 204: ok('Citation supprimée'), 404: error('Citation introuvable') },
    },
  },
}
