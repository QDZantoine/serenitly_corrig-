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
