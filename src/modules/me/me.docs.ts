import { body, error, ok, ref, toSchema } from '../../docs/helpers.js'
import { profileSchema, updateProfileSchema } from './me.schemas.js'

export const meSchemas = {
  Profile: toSchema(profileSchema, 'output'),
  UpdateProfile: toSchema(updateProfileSchema),
}

export const secured = [{ bearerAuth: [] }]
const unauthorized = error('Jeton absent, invalide ou expiré (code TOKEN_EXPIRED : rafraîchir le jeton)')

export const mePaths = {
  '/api/me': {
    get: { tags: ['Mon compte'], summary: 'Lire mon profil', security: secured, responses: { 200: ok('Mon profil', ref('Profile')), 401: unauthorized } },
    patch: {
      tags: ['Mon compte'],
      summary: 'Modifier mon pseudo',
      security: secured,
      requestBody: body('UpdateProfile'),
      responses: { 200: ok('Profil modifié', ref('Profile')), 400: error('Données invalides'), 401: unauthorized },
    },
  },
}
