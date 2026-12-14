# Quiz de fin de journée (corrigé formateur)

10 questions par jour, dans le deck : 5 slides de questions, puis 2 slides de correction. Les bonnes réponses sont réparties entre A, B et C.

## Jour 1 : Node.js, paquets, asynchrone, TypeScript

1. Combien de fils d'exécution JavaScript Node utilise-t-il pour notre code ?
   - A. Un seul
   - B. Un par requête
   - C. Un par cœur du processeur
   - **Réponse A** : Un seul fil : l'event loop confie l'attente à libuv et passe à la suite.
2. Que se passe-t-il si une route fait un calcul de 3 secondes ?
   - A. Toutes les requêtes attendent 3 secondes
   - B. Seule cette requête attend
   - C. Node lance un autre fil automatiquement
   - **Réponse A** : Le fil unique est occupé : tout le monde attend.
3. Quelle version de Node choisir en production ?
   - A. La plus récente
   - B. Une version impaire
   - C. Une version LTS
   - **Réponse C** : LTS = correctifs de sécurité pendant longtemps.
4. Quelle commande ajoute vitest comme outil de développement ?
   - A. pnpm add vitest
   - B. pnpm install vitest --prod
   - C. pnpm add -D vitest
   - **Réponse C** : -D le range dans devDependencies, il ne part pas en production.
5. Le lockfile (pnpm-lock.yaml) doit-il aller dans Git ?
   - A. Non, jamais
   - B. Oui, toujours
   - C. Seulement en production
   - **Réponse B** : Il fige les versions exactes pour toute l'équipe.
6. ^5.2.1 accepte-t-il la version 6.0.0 ?
   - A. Oui
   - B. Seulement avec pnpm
   - C. Non
   - **Réponse C** : Le ^ refuse un changement du premier chiffre, qui peut casser le code.
7. Que renvoie une fonction async ?
   - A. Directement la valeur
   - B. Toujours une Promise
   - C. Un callback
   - **Réponse B** : Même si on écrit return 42, on reçoit une Promise<number>.
8. 3 appels indépendants d'une seconde : quelle écriture prend environ 1 seconde ?
   - A. Une boucle for...of avec await
   - B. Promise.all
   - C. forEach avec async
   - **Réponse B** : Promise.all lance les trois en même temps.
9. Quel ordre affiche : console.log('A'), setTimeout(B), Promise.resolve().then(C), console.log('D') ?
   - A. A D C B
   - B. A B C D
   - C. A D B C
   - **Réponse A** : Le synchrone d'abord, puis les promesses, puis les timers.
10. Quel type donner à l'erreur d'un catch en TypeScript strict ?
   - A. unknown
   - B. any
   - C. Error
   - **Réponse A** : On ne sait pas ce qui a été levé : on vérifie avec instanceof avant de l'utiliser.

## Jour 2 : Serenitly, HTTP, Express, MariaDB et Prisma

1. Quel statut renvoyer après une création réussie ?
   - A. 200 OK
   - B. 204 No Content
   - C. 201 Created
   - **Réponse C** : 201, avec l'en-tête Location vers la ressource créée.
2. Quelle URL respecte les règles REST ?
   - A. POST /api/createHabit
   - B. GET /api/habits/7
   - C. GET /api/getHabit?id=7
   - **Réponse B** : Un nom au pluriel, l'id dans le chemin, le verbe porte l'action.
3. GET /api/quotes/abc : que vaut req.params.id dans Express ?
   - A. La chaîne 'abc'
   - B. undefined
   - C. Une erreur 400 automatique
   - **Réponse A** : Tout ce qui vient de l'URL est une chaîne.
4. Que se passe-t-il si un middleware Express n'appelle pas next() et ne répond pas ?
   - A. Express passe à la suite
   - B. La requête reste bloquée
   - C. Express renvoie 500
   - **Réponse B** : Le client attend jusqu'au délai d'expiration.
5. Sans app.use(express.json()), que vaut req.body sur un POST JSON ?
   - A. Le JSON lu
   - B. Une chaîne
   - C. undefined
   - **Réponse C** : C'est express.json() qui lit le body JSON.
6. Qui génère l'id d'un check-in dans Serenitly ?
   - A. L'app, en UUID
   - B. MariaDB, en auto-incrément
   - C. Prisma, avec @default(uuid())
   - **Réponse A** : Un enregistrement créé hors ligne doit garder le même id une fois envoyé.
7. Avec quel compte l'API se connecte-t-elle à MariaDB ?
   - A. root
   - B. serenitly_api
   - C. adminer
   - **Réponse B** : Moindre privilège : root sert seulement aux migrations.
8. Comment Prisma traduit-il « un seul check-in par jour » ?
   - A. @@unique([userId, date])
   - B. @default(now())
   - C. @@index([date])
   - **Réponse A** : La contrainte d'unicité est créée par la migration.
9. Next.js Route Handlers ou Express : qu'est-ce qui reste identique ?
   - A. HTTP : méthodes, statuts, en-têtes
   - B. Le routage par fichiers
   - C. La chaîne de middlewares
   - **Réponse A** : Le framework change, les règles HTTP et REST restent.
10. Pourquoi DELETE remplit-il deletedAt ?
   - A. Pour aller plus vite
   - B. Parce que MariaDB interdit DELETE
   - C. Pour transmettre la suppression aux autres appareils
   - **Réponse C** : Une ligne effacée ne peut plus être synchronisée.

## Jour 3 : Jour 3 (version QuickPlat, à mettre à jour)

1. Quelle commande applique les migrations sur le VPS ?
   - A. prisma migrate deploy
   - B. prisma migrate dev
   - C. prisma db push
   - **Réponse A** : migrate dev sert en local, deploy applique seulement ce qui manque.
2. Une migration est déjà appliquée et contient une erreur. Que faire ?
   - A. Créer une nouvelle migration
   - B. La modifier
   - C. Supprimer la base
   - **Réponse A** : On ne modifie jamais une migration déjà appliquée.
3. Que fait docker compose down -v ?
   - A. Arrête la base en gardant les données
   - B. Met à jour l'image
   - C. Arrête la base et supprime les données
   - **Réponse C** : -v supprime le volume, donc les données et les rôles.
4. Pourquoi utiliser select sur le modèle User ?
   - A. Pour aller plus vite
   - B. Pour ne jamais renvoyer passwordHash
   - C. Parce que findUnique l'exige
   - **Réponse B** : Exposer trop de données est une faille OWASP.
5. Une cliente change l'id dans l'URL et lit la commande d'une autre. Quelle faille ?
   - A. BOLA
   - B. Injection SQL
   - C. CORS
   - **Réponse A** : OWASP API1 : il manque le contrôle de propriété.
6. Quelle écriture est vulnérable à l'injection SQL ?
   - A. prisma.$queryRawUnsafe(`... '${name}'`)
   - B. prisma.dish.findMany({ where: { name } })
   - C. prisma.$queryRaw`... ${name}`
   - **Réponse A** : La valeur est collée dans le texte SQL.
7. Pourquoi Postman n'est-il pas bloqué par CORS ?
   - A. Postman a une clé spéciale
   - B. CORS est appliqué par le navigateur
   - C. CORS ne concerne que POST
   - **Réponse B** : CORS protège l'utilisateur du navigateur, pas l'API.
8. JWT_SECRET manque dans .env. Que fait QuickPlat ?
   - A. Il utilise un secret par défaut
   - B. Il démarre sans authentification
   - C. Il refuse de démarrer
   - **Réponse C** : Le .env est validé par Zod au démarrage.
9. Avec quel compte l'API se connecte-t-elle à PostgreSQL ?
   - A. qp_owner
   - B. postgres
   - C. qp_api
   - **Réponse C** : Le moindre privilège : qp_api ne peut ni créer ni supprimer de table.
10. Qui calcule le total d'une commande ?
   - A. Le front
   - B. La fonction place_order avec les prix de la base
   - C. Le contrôleur avec le prix envoyé
   - **Réponse B** : Un prix venu du client n'est jamais fiable.

## Jour 4 : Jour 4 (version QuickPlat, à mettre à jour)

1. Différence entre 401 et 403 ?
   - A. Aucune
   - B. 401 : serveur en panne. 403 : page introuvable
   - C. 401 : on ne sait pas qui vous êtes. 403 : on sait, mais c'est non
   - **Réponse C** : Authentification d'un côté, autorisation de l'autre.
2. Comment stocke-t-on un mot de passe ?
   - A. En clair
   - B. Haché avec bcrypt (sel et coût)
   - C. Chiffré avec JWT_SECRET
   - **Réponse B** : Une fuite de la base ne donne pas les mots de passe.
3. Le payload d'un JWT est-il chiffré ?
   - A. Oui
   - B. Non, seulement encodé
   - C. Seulement en HS256
   - **Réponse B** : N'importe qui peut le lire sur jwt.io : rien de secret dedans.
4. On change le rôle dans un jeton sur jwt.io et on le renvoie. Résultat ?
   - A. 401, la signature ne correspond plus
   - B. 200, on est admin
   - C. 403
   - **Réponse A** : Modifier le payload casse la signature.
5. Pourquoi un jeton d'accès de 15 minutes seulement ?
   - A. Pour économiser la base
   - B. C'est la norme HTTP
   - C. Un JWT ne se révoque pas : on limite la durée d'un vol
   - **Réponse C** : Le refresh token prend le relais.
6. Que stocke-t-on en base pour un refresh token ?
   - A. Le jeton tel quel
   - B. Rien
   - C. Son hash
   - **Réponse C** : Comme un mot de passe : une fuite ne donne pas de jeton utilisable.
7. Un refresh token déjà utilisé revient. Que fait QuickPlat ?
   - A. Il révoque toutes les sessions de l'utilisateur
   - B. Il donne une nouvelle paire
   - C. Il l'ignore
   - **Réponse A** : La rotation détecte le vol.
8. Un restaurateur appelle PATCH sur le plat d'un autre restaurateur. Quel code ?
   - A. 403
   - B. 401
   - C. 200
   - **Réponse A** : Bon rôle, mauvais propriétaire.
9. Qui choisit le nom du fichier uploadé ?
   - A. Le client
   - B. Le serveur
   - C. Multer garde le nom d'origine
   - **Réponse B** : Un nom comme ../../server.ts pourrait écraser du code.
10. Pourquoi updateMany avec l'ancien statut dans le where ?
   - A. Pour ne pas écraser une modification faite en même temps
   - B. Pour aller plus vite
   - C. Parce qu'update n'existe pas
   - **Réponse A** : Le second clic ne trouve plus la ligne : 409.

## Jour 5 : Jour 5 (version QuickPlat, à mettre à jour)

1. Quand découper une application en micro-services ?
   - A. Dès le début du projet
   - B. Quand le besoin le justifie (équipe, charge, déploiements)
   - C. Jamais
   - **Réponse B** : Le monolithe modulaire suffit dans la plupart des cas.
2. QuickPlat est un…
   - A. Monolithe modulaire
   - B. Ensemble de micro-services
   - C. Serverless
   - **Réponse A** : Un déploiement, des modules aux frontières nettes.
3. Communication asynchrone par événements : quel avantage ?
   - A. Si le service Notifications tombe, Commandes continue
   - B. Plus simple à coder
   - C. Plus rapide à tester
   - **Réponse A** : Plus robuste, mais plus complexe.
4. Quel niveau de test vise-t-on surtout pour QuickPlat ?
   - A. Tests d'intégration des routes
   - B. Tests de bout en bout
   - C. Aucun
   - **Réponse A** : Supertest appelle les routes sans lancer de serveur.
5. Lequel fait partie des 4 tests minimum ?
   - A. La page /docs s'affiche en couleur
   - B. Le serveur démarre en moins d'une seconde
   - C. Un restaurateur ne modifie pas le restaurant d'un autre : 403
   - **Réponse C** : Avec connexion, 401 sans jeton et 403 mauvais rôle.
6. Que lance-t-on en production ?
   - A. pnpm dev
   - B. tsx src/server.ts
   - C. Le JavaScript compilé : pnpm build puis pnpm start
   - **Réponse C** : tsx sert seulement en développement.
7. Qu'est-ce qui ne doit jamais aller dans Git ?
   - A. Le lockfile
   - B. Le fichier .env
   - C. Les migrations
   - **Réponse B** : .env.example documente les variables sans les valeurs.
8. Avant la mise en ligne, le port PostgreSQL doit être…
   - A. Ouvert à tous
   - B. Changé en 80
   - C. Fermé à l'extérieur
   - **Réponse C** : Seule l'API sur le serveur doit y accéder.
9. Une IA propose une correction de votre code. Que faire ?
   - A. La comprendre, la vérifier, pouvoir l'expliquer
   - B. La copier telle quelle
   - C. La refuser par principe
   - **Réponse A** : L'IA relit, vous décidez, et le jury vous interroge.
10. Quelle est la première chose que lit le jury ?
   - A. Les tests
   - B. Le README
   - C. Les migrations
   - **Réponse B** : Un inconnu doit lancer le projet en 5 minutes avec.
