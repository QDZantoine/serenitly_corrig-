import { createHash, randomBytes } from 'node:crypto'
import { errors, jwtVerify, SignJWT } from 'jose'
import { env } from '../config/env.js'
import { unauthorized } from './errors.js'

const secret = new TextEncoder().encode(env.JWT_SECRET)
const ISSUER = 'serenitly-api'

export type AuthUser = { id: string }

// Access token : un JWT signé (HS256), valable 15 minutes. Il ne contient que l'id :
// le payload est lisible par tous, aucune donnée personnelle ou de santé dedans.
export function signAccessToken(user: AuthUser): Promise<string> {
  return new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(user.id)
    .setIssuer(ISSUER)
    .setIssuedAt()
    .setExpirationTime(env.JWT_ACCESS_TTL)
    .sign(secret)
}

export async function verifyAccessToken(token: string): Promise<AuthUser> {
  try {
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ['HS256'], // refuse alg: none et toute substitution d'algorithme
      issuer: ISSUER,
    })
    if (!payload.sub) throw unauthorized('Jeton invalide')
    return { id: payload.sub }
  } catch (error) {
    if (error instanceof errors.JWTExpired) throw unauthorized('Jeton expiré', 'TOKEN_EXPIRED')
    throw unauthorized('Jeton invalide')
  }
}

// Refresh token : une chaîne aléatoire (pas un JWT), gardée dans le stockage sécurisé du téléphone
export function generateRefreshToken(): string {
  return randomBytes(48).toString('base64url')
}

// En base, on ne garde que son empreinte : une fuite de la table ne donne aucun jeton utilisable
export function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex')
}
