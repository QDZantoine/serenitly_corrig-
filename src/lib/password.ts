import bcrypt from 'bcryptjs'

// bcrypt : un sel aléatoire et un coût (12) qui rend chaque essai lent pour un attaquant.
// bcryptjs est écrit en JavaScript : rien à compiler sur les postes.
const COST = 12

// Empreinte calculée une fois : sert quand l'email est inconnu, pour que la réponse
// prenne le même temps (sinon le temps de réponse révèle si le compte existe)
const DUMMY_HASH = bcrypt.hashSync('mot-de-passe-factice', COST)

export function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, COST)
}

export function verifyPassword(password: string, hash: string | undefined): Promise<boolean> {
  return bcrypt.compare(password, hash ?? DUMMY_HASH)
}
