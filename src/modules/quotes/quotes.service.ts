import { conflict, isUniqueViolation, notFound } from '../../lib/errors.js'
import { prisma } from '../../lib/prisma.js'
import type { CreateQuoteInput, UpdateQuoteInput } from './quotes.schemas.js'

// Le service porte les règles métier. Il ne connaît ni req ni res.
const publicFields = { id: true, quoteText: true, author: true, updatedAt: true } as const

export function list(userId: string) {
  return prisma.favoriteQuote.findMany({
    where: { userId, deletedAt: null },
    select: publicFields,
    orderBy: { createdAt: 'desc' },
  })
}

// Une citation qui n'existe pas, qui est supprimée ou qui appartient à quelqu'un d'autre : 404
export async function getOwned(userId: string, id: string) {
  const quote = await prisma.favoriteQuote.findFirst({ where: { id, userId, deletedAt: null }, select: publicFields })
  if (!quote) throw notFound('Citation')
  return quote
}

export async function create(userId: string, input: CreateQuoteInput) {
  try {
    return await prisma.favoriteQuote.create({
      data: { id: input.id ?? crypto.randomUUID(), userId, quoteText: input.quoteText, author: input.author ?? null },
      select: publicFields,
    })
  } catch (error) {
    if (isUniqueViolation(error)) throw conflict('Cette citation est déjà en favori')
    throw error
  }
}

export async function update(userId: string, id: string, input: UpdateQuoteInput) {
  await getOwned(userId, id)
  return prisma.favoriteQuote.update({ where: { id }, data: { ...input, updatedAt: new Date() }, select: publicFields })
}

// Suppression logique : la ligne reste, pour que la sync propage la suppression
export async function remove(userId: string, id: string) {
  await getOwned(userId, id)
  await prisma.favoriteQuote.update({ where: { id }, data: { deletedAt: new Date() } })
}
