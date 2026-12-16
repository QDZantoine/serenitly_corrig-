import { conflict, isUniqueViolation, notFound } from '../../lib/errors.js'
import { prisma } from '../../lib/prisma.js'
import type { CreateCatalogQuoteInput, UpdateCatalogQuoteInput } from './catalog-quotes.schemas.js'

const publicFields = { id: true, quoteText: true, author: true, updatedAt: true } as const

export function list() {
  return prisma.quote.findMany({ select: publicFields, orderBy: { createdAt: 'desc' } })
}

export async function getOne(id: string) {
  const quote = await prisma.quote.findUnique({ where: { id }, select: publicFields })
  if (!quote) throw notFound('Citation')
  return quote
}

export async function create(input: CreateCatalogQuoteInput) {
  try {
    return await prisma.quote.create({
      data: { id: crypto.randomUUID(), quoteText: input.quoteText, author: input.author ?? null },
      select: publicFields,
    })
  } catch (error) {
    if (isUniqueViolation(error)) throw conflict('Cette citation est déjà dans le catalogue')
    throw error
  }
}

export async function update(id: string, input: UpdateCatalogQuoteInput) {
  await getOne(id)
  try {
    return await prisma.quote.update({ where: { id }, data: input, select: publicFields })
  } catch (error) {
    if (isUniqueViolation(error)) throw conflict('Cette citation est déjà dans le catalogue')
    throw error
  }
}

// Suppression définitive : le catalogue n'est pas synchronisé, l'app recharge la liste
export async function remove(id: string) {
  await getOne(id)
  await prisma.quote.delete({ where: { id } })
}
