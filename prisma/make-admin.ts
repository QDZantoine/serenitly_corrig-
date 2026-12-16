// Donne le rôle ROLE_ADMIN à un compte existant : pnpm user:admin <email>
import 'dotenv/config'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import { PrismaClient } from '../src/generated/prisma/client.js'

const email = process.argv[2]
if (!email) throw new Error('Usage : pnpm user:admin <email>')

const url = process.env.DATABASE_URL_OWNER
if (!url) throw new Error('DATABASE_URL_OWNER manquante dans .env')
const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url) })

async function main(): Promise<void> {
  const user = await prisma.user.findUnique({ where: { email }, select: { roles: true } })
  if (!user) throw new Error(`Aucun compte pour ${email} : inscris-toi d'abord avec /api/auth/register`)

  const roles = Array.isArray(user.roles) ? user.roles.filter((role) => typeof role === 'string') : []
  if (!roles.includes('ROLE_ADMIN')) roles.push('ROLE_ADMIN')
  await prisma.user.update({ where: { email }, data: { roles } })
  console.log(`${email} : ${roles.join(', ')}`)
}

main()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
