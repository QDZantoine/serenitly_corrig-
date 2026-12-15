// Données de démonstration : pnpm db:seed
// Relançable à volonté : l'utilisatrice de démo est supprimée puis recréée.
import 'dotenv/config'
import bcrypt from 'bcryptjs'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import { PrismaClient } from '../src/generated/prisma/client.js'

const DEMO_USER_ID = '00000000-0000-4000-8000-000000000001'
const DEMO_PASSWORD = 'Serenitly!2026'

const url = process.env.DATABASE_URL_OWNER
if (!url) throw new Error('DATABASE_URL_OWNER manquante dans .env')
const prisma = new PrismaClient({ adapter: new PrismaMariaDb(url) })

// Une date « jour » (colonne DATE) : minuit UTC
function day(offset: number): Date {
  const d = new Date()
  d.setUTCHours(0, 0, 0, 0)
  d.setUTCDate(d.getUTCDate() + offset)
  return d
}

async function main(): Promise<void> {
  // Les tâches d'abord : la clé étrangère tasks -> projects est en RESTRICT
  await prisma.task.deleteMany({ where: { userId: DEMO_USER_ID } })
  await prisma.user.deleteMany({ where: { id: DEMO_USER_ID } })

  await prisma.user.create({
    data: {
      id: DEMO_USER_ID,
      email: 'elysabeth@serenitly.fr',
      passwordHash: bcrypt.hashSync(DEMO_PASSWORD, 12),
      nickname: 'Elysabeth',
      roles: ['ROLE_USER'],
      healthConsentAt: new Date(),
      moodEntries: {
        create: [-6, -5, -4, -3, -2, -1, 0].map((offset, i) => ({
          id: crypto.randomUUID(),
          date: day(offset),
          mood: 5 + (i % 4),
          motivation: 4 + (i % 5),
          sleep: 6 + (i % 3),
        })),
      },
      journalEntries: {
        create: [
          { id: crypto.randomUUID(), content: 'Bonne séance de sport ce matin.', tags: ['sport', 'énergie'] },
          { id: crypto.randomUUID(), content: 'Journée chargée, besoin de calme.', tags: ['travail'] },
        ],
      },
      metricNotes: {
        create: [{ id: crypto.randomUUID(), metricType: 'sleep', weekStart: day(-7), content: 'Couchée trop tard en semaine.' }],
      },
      favoriteQuotes: {
        create: [
          { id: crypto.randomUUID(), quoteText: 'Le bonheur est parfois caché dans l’inconnu.', author: 'Victor Hugo' },
          { id: crypto.randomUUID(), quoteText: 'Respire. C’est juste une mauvaise journée, pas une mauvaise vie.', author: null },
        ],
      },
      habits: {
        create: [
          {
            id: crypto.randomUUID(),
            name: 'Méditer 10 minutes',
            completions: {
              create: [-2, -1, 0].map((offset) => ({ id: crypto.randomUUID(), date: day(offset), isCompleted: offset !== -1 })),
            },
          },
          { id: crypto.randomUUID(), name: 'Boire 1,5 L d’eau' },
        ],
      },
    },
  })

  const projectId = crypto.randomUUID()
  await prisma.project.create({
    data: {
      id: projectId,
      userId: DEMO_USER_ID,
      title: 'Préparer le déménagement',
      category: 'Maison',
      dueDate: day(30),
      priority: 'high',
    },
  })
  await prisma.task.createMany({
    data: [
      { id: crypto.randomUUID(), userId: DEMO_USER_ID, projectId, title: 'Acheter des cartons' },
      { id: crypto.randomUUID(), userId: DEMO_USER_ID, projectId, title: 'Résilier la box internet' },
      // Hors projet : l'échéance est obligatoire (CHECK en base)
      { id: crypto.randomUUID(), userId: DEMO_USER_ID, title: 'Appeler le médecin', dueDate: day(2) },
    ],
  })

  console.log(`Seed terminé : elysabeth@serenitly.fr / ${DEMO_PASSWORD}`)
}

main()
  .catch((error: unknown) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
