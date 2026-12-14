// Palier S1 : stockage en mémoire, remplacé par MariaDB au palier S2
export type Quote = {
  id: string
  quoteText: string
  author: string | null
}

export const quotes: Quote[] = []
