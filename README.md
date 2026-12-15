# Serenitly API (corrigé formateur)

API de sauvegarde et de synchronisation de Serenitly (app Flutter d'Elysabeth Patrigot). Projet fil rouge du module B3 DW Développement API.

Stack : Node.js 22, Express 5, TypeScript strict, Prisma 7 (adaptateur MariaDB), MariaDB 11.4 via Docker Compose.

- Un tag Git par palier : `s1` à `s6`
- Compte de démo (après `pnpm db:seed`) : `elysabeth@serenitly.fr` / `Serenitly!2026`
- Guide formateur : [docs/formateur/guide.md](docs/formateur/guide.md)
- Énoncés : [docs/tp](docs/tp/README.md)

## Démarrage

```bash
pnpm install
cp .env.example .env
pnpm db:up
pnpm db:deploy && pnpm prisma:generate && pnpm db:seed
pnpm dev
```

- API : http://localhost:3000/api/health
- Documentation Scalar : http://localhost:3000/api/docs
- Adminer : http://localhost:8080 (serveur `db`, utilisateur `root`)
