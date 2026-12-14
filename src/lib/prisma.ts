import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import { PrismaClient } from '../generated/prisma/client.js'

// L'API se connecte avec serenitly_api (DATABASE_URL) : lecture et écriture des lignes,
// aucun droit sur le schéma. L'adaptateur accepte une URL mysql:// ou mariadb://.
const url = process.env.DATABASE_URL
if (!url) {
  throw new Error('DATABASE_URL manquante dans .env')
}

export const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url) })
