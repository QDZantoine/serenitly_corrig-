import { notFound } from '../../lib/errors.js'
import { prisma } from '../../lib/prisma.js'
import type { UpdateProfileInput } from './me.schemas.js'

// Jamais le hash du mot de passe dans une réponse : select explicite
const profileFields = { id: true, email: true, nickname: true, healthConsentAt: true, createdAt: true } as const

export async function getProfile(userId: string) {
  const user = await prisma.user.findFirst({ where: { id: userId, deletedAt: null }, select: profileFields })
  if (!user) throw notFound('Utilisateur')
  return user
}

export async function updateProfile(userId: string, input: UpdateProfileInput) {
  await getProfile(userId)
  return prisma.user.update({ where: { id: userId }, data: { nickname: input.nickname, updatedAt: new Date() }, select: profileFields })
}

// Droit à l'oubli (RGPD) : tout est effacé, vraiment (pas de suppression logique ici).
// Les tâches d'abord : la clé étrangère tasks -> projects est en RESTRICT (contrainte MariaDB).
// Le reste part en cascade avec l'utilisateur, refresh tokens compris.
export async function deleteAccount(userId: string) {
  await getProfile(userId)
  await prisma.$transaction(async (tx) => {
    await tx.task.deleteMany({ where: { userId } })
    await tx.user.delete({ where: { id: userId } })
  })
}
