import { body, error, ok, ref, toSchema } from '../../docs/helpers.js'
import { loginSchema, refreshSchema, registerSchema, tokensSchema } from './auth.schemas.js'

export const authSchemas = {
  Register: toSchema(registerSchema),
  Login: toSchema(loginSchema),
  RefreshToken: toSchema(refreshSchema),
  Tokens: toSchema(tokensSchema, 'output'),
}

const tooMany = error('Trop de tentatives (20 par quart d’heure)')

export const authPaths = {
  '/api/auth/register': {
    post: {
      tags: ['Authentification'],
      summary: 'Créer un compte',
      security: [],
      description: 'Le consentement au traitement des données de santé (healthConsent: true) est obligatoire. Renvoie directement une paire de jetons.',
      requestBody: body('Register'),
      responses: { 201: ok('Compte créé, jetons émis', ref('Tokens')), 400: error('Données invalides ou consentement absent'), 409: error('E-mail déjà utilisé'), 429: tooMany },
    },
  },
  '/api/auth/login': {
    post: {
      tags: ['Authentification'],
      summary: 'Se connecter',
      security: [],
      requestBody: body('Login'),
      responses: { 200: ok('Jetons émis', ref('Tokens')), 401: error('Identifiants invalides'), 429: tooMany },
    },
  },
  '/api/auth/refresh': {
    post: {
      tags: ['Authentification'],
      summary: 'Obtenir une nouvelle paire de jetons',
      security: [],
      description: 'Rotation : le refresh token envoyé est révoqué. S’il a déjà servi, toutes les sessions de l’utilisateur sont révoquées.',
      requestBody: body('RefreshToken'),
      responses: { 200: ok('Nouvelle paire de jetons', ref('Tokens')), 401: error('Refresh token invalide, expiré ou réutilisé'), 429: tooMany },
    },
  },
  '/api/auth/logout': {
    post: { tags: ['Authentification'], summary: 'Se déconnecter de cet appareil', security: [], requestBody: body('RefreshToken'), responses: { 204: ok('Session révoquée') } },
  },
  '/api/auth/logout-all': {
    post: {
      tags: ['Authentification'],
      summary: 'Se déconnecter de tous les appareils',
      security: [{ bearerAuth: [] }],
      responses: { 204: ok('Toutes les sessions révoquées'), 401: error('Jeton absent, invalide ou expiré') },
    },
  },
}
