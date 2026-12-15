import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import { env } from '../config/env.js'
import { PrismaClient } from '../generated/prisma/client.js'

// L'API se connecte avec serenitly_api (DATABASE_URL) : lecture et écriture des lignes,
// aucun droit sur le schéma. L'adaptateur accepte une URL mysql:// ou mariadb://.
export const prisma = new PrismaClient({ adapter: new PrismaMariaDb(env.DATABASE_URL) })
