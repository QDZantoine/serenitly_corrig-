# Guide formateur : API Serenitly

Ce dépôt est le corrigé. Chaque palier a son tag Git : `git checkout s1` à `s6`. Revenir à la dernière version : `git checkout main`.

## À faire une fois avant le TP S2 (environ 15 min)

1. `pnpm install`, `cp .env.example .env`
2. `pnpm db:up`, attendre que `docker ps` affiche `healthy`
3. `pnpm db:deploy` (applique les deux migrations), puis `pnpm prisma:generate`
4. `pnpm db:seed` : doit afficher `Seed terminé : elysabeth@serenitly.fr / Serenitly!2026`
5. `pnpm dev`, ouvrir http://localhost:3000/api/docs, se connecter avec `POST /api/auth/login` (compte du seed), cliquer sur « Authorize » avec l’access token, puis `GET /api/quotes` : deux citations
6. `pnpm build` : doit se terminer sans erreur de type

Ces étapes n'ont pas pu être exécutées pendant la préparation (moteurs Prisma inaccessibles). Le SQL des migrations, lui, a été testé sur MariaDB.

## Corrections

| Séance | Correction | Tag |
| --- | --- | --- |
| TP S1 | [corrections/s1.md](corrections/s1.md) | `s1` |
| TP S2 | [corrections/s2.md](corrections/s2.md) | `s2` |
| TP S3 | [corrections/s3.md](corrections/s3.md) | `s3` |
| TP S4 | [corrections/s4.md](corrections/s4.md) | `s4` |
| TP S5 | [corrections/s5.md](corrections/s5.md) | `s5` |
| TP S6 | [corrections/s6.md](corrections/s6.md) | `s6` |

Dans le deck, une slide « Correction » suit chaque consigne de TP.

## Quand donner le corrigé

- Un binôme bloqué plus de 20 minutes : lui donner les fichiers concernés du tag, pas tout le dépôt.
- Fin de journée : un binôme qui n'a pas fini S2 repart du tag `s2` demain matin.

## Quiz

Questions et réponses des quiz de fin de journée : [quiz.md](quiz.md).
