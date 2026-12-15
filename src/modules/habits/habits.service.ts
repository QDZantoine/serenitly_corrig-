import { notFound } from '../../lib/errors.js'
import { prisma } from '../../lib/prisma.js'
import { toDate, toDay } from '../../lib/validation.js'
import type { CompletionsQuery, CreateHabitInput, SetCompletionInput, UpdateHabitInput } from './habits.schemas.js'

const habitFields = { id: true, name: true, updatedAt: true } as const
const completionFields = { id: true, habitId: true, date: true, isCompleted: true, updatedAt: true } as const
type CompletionRow = { id: string; habitId: string; date: Date; isCompleted: boolean; updatedAt: Date }
const toJson = (row: CompletionRow) => ({ ...row, date: toDay(row.date) })

export function list(userId: string) {
  return prisma.habit.findMany({ where: { userId, deletedAt: null }, select: habitFields, orderBy: { createdAt: 'asc' } })
}

// Propriété : l'habitude doit appartenir à l'utilisateur, sinon 404 (on ne révèle pas qu'elle existe)
export async function getOwned(userId: string, id: string) {
  const habit = await prisma.habit.findFirst({ where: { id, userId, deletedAt: null }, select: habitFields })
  if (!habit) throw notFound('Habitude')
  return habit
}

export function create(userId: string, input: CreateHabitInput) {
  return prisma.habit.create({ data: { id: input.id ?? crypto.randomUUID(), userId, name: input.name }, select: habitFields })
}

export async function update(userId: string, id: string, input: UpdateHabitInput) {
  await getOwned(userId, id)
  return prisma.habit.update({ where: { id }, data: { name: input.name, updatedAt: new Date() }, select: habitFields })
}

export async function remove(userId: string, id: string) {
  await getOwned(userId, id)
  await prisma.habit.update({ where: { id }, data: { deletedAt: new Date() } })
}

// Les suivis passent par l'habitude : vérifier l'habitude, c'est vérifier ses suivis (BOLA indirect)
export async function listCompletions(userId: string, habitId: string, query: CompletionsQuery) {
  await getOwned(userId, habitId)
  const rows = await prisma.habitCompletion.findMany({
    where: { habitId, deletedAt: null, date: { ...(query.from && { gte: toDate(query.from) }), ...(query.to && { lte: toDate(query.to) }) } },
    select: completionFields,
    orderBy: { date: 'asc' },
  })
  return rows.map(toJson)
}

export async function setCompletion(userId: string, habitId: string, day: string, input: SetCompletionInput) {
  await getOwned(userId, habitId)
  const date = toDate(day)
  const existing = await prisma.habitCompletion.findFirst({ where: { habitId, date }, select: { id: true } })
  const row = existing
    ? await prisma.habitCompletion.update({ where: { id: existing.id }, data: { isCompleted: input.isCompleted, deletedAt: null, updatedAt: new Date() }, select: completionFields })
    : await prisma.habitCompletion.create({ data: { id: input.id ?? crypto.randomUUID(), habitId, date, isCompleted: input.isCompleted }, select: completionFields })
  return { completion: toJson(row), created: !existing }
}
