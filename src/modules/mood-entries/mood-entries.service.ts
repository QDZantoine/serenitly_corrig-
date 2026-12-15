import { conflict, isUniqueViolation, notFound } from '../../lib/errors.js'
import { prisma } from '../../lib/prisma.js'
import { paginate, skipTake, toDate, toDay } from '../../lib/validation.js'
import type { CreateMoodEntryInput, ListMoodEntriesQuery, UpdateMoodEntryInput } from './mood-entries.schemas.js'

const fields = { id: true, date: true, mood: true, motivation: true, sleep: true, updatedAt: true } as const

type Row = { id: string; date: Date; mood: number; motivation: number; sleep: number; updatedAt: Date }
// La colonne DATE devient 'AAAA-MM-JJ' dans le JSON
const toJson = (row: Row) => ({ ...row, date: toDay(row.date) })

export async function list(userId: string, query: ListMoodEntriesQuery) {
  const where = {
    userId,
    deletedAt: null,
    date: { ...(query.from && { gte: toDate(query.from) }), ...(query.to && { lte: toDate(query.to) }) },
  }
  const [rows, total] = await Promise.all([
    prisma.moodEntry.findMany({ where, select: fields, orderBy: { date: 'desc' }, ...skipTake(query) }),
    prisma.moodEntry.count({ where }),
  ])
  return paginate(rows.map(toJson), total, query)
}

export async function getOwned(userId: string, id: string) {
  const row = await prisma.moodEntry.findFirst({ where: { id, userId, deletedAt: null }, select: fields })
  if (!row) throw notFound('Check-in')
  return toJson(row)
}

export async function create(userId: string, input: CreateMoodEntryInput) {
  try {
    const row = await prisma.moodEntry.create({
      data: { ...input, id: input.id ?? crypto.randomUUID(), userId, date: toDate(input.date) },
      select: fields,
    })
    return toJson(row)
  } catch (error) {
    // Règle de gestion : un seul check-in par jour (@@unique([userId, date]))
    if (isUniqueViolation(error)) throw conflict(`Un check-in existe déjà pour le ${input.date}`)
    throw error
  }
}

export async function update(userId: string, id: string, input: UpdateMoodEntryInput) {
  await getOwned(userId, id)
  const row = await prisma.moodEntry.update({ where: { id }, data: { ...input, updatedAt: new Date() }, select: fields })
  return toJson(row)
}

export async function remove(userId: string, id: string) {
  await getOwned(userId, id)
  await prisma.moodEntry.update({ where: { id }, data: { deletedAt: new Date() } })
}
