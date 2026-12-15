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

## Jour 3 : Validation, documentation, couches et sécurité

1. Un même schéma Zod sert à…
   - A. Valider le body et générer la doc OpenAPI
   - B. Valider seulement
   - C. Créer la table MariaDB
   - **Réponse A** : Une seule source de vérité : la doc ne ment pas sur ce qui est validé.
2. Où une machine lit-elle la description de l'API ?
   - A. /api/openapi.json
   - B. /api/docs
   - C. /api/health
   - **Réponse A** : /api/docs est la page Scalar pour les humains.
3. Pourquoi monter /api/docs avant helmet() ?
   - A. Pour aller plus vite
   - B. Express l'exige
   - C. La CSP de Helmet bloquerait le script de Scalar
   - **Réponse C** : L'ordre des middlewares compte.
4. Où vit la règle « un check-in par jour » ?
   - A. Dans la route
   - B. Dans le service, et l'unicité en base
   - C. Dans l'app Flutter seulement
   - **Réponse B** : Le service lève un 409, la base garantit l'unicité.
5. Qui transforme un notFound() en réponse 404 ?
   - A. Le gestionnaire d'erreurs déclaré en dernier
   - B. Le contrôleur
   - C. Prisma
   - **Réponse A** : Express 5 lui transmet aussi les erreurs async.
6. GET /api/mood-entries?limit=500 : que répond l'API ?
   - A. 400, limit est plafonné à 100
   - B. Les 500 lignes
   - C. Toute la table
   - **Réponse A** : On ne renvoie jamais une table entière.
7. Pourquoi CORS ne concerne-t-il pas l'app Flutter ?
   - A. Flutter a une clé spéciale
   - B. CORS est appliqué par les navigateurs
   - C. CORS ne concerne que POST
   - **Réponse B** : CORS protège l'utilisateur d'un navigateur.
8. JWT_SECRET manque dans .env. Que fait l'API ?
   - A. Elle utilise un secret par défaut
   - B. Elle démarre sans authentification
   - C. Elle refuse de démarrer
   - **Réponse C** : Le .env est validé par Zod au démarrage.
9. Pourquoi ne jamais renvoyer la stack trace au client ?
   - A. Elle est trop longue
   - B. Elle casse le JSON
   - C. Elle renseigne un attaquant
   - **Réponse C** : Le client reçoit un code et un message générique.
10. L'humeur et le sommeil sont, pour le RGPD…
   - A. Des données ordinaires
   - B. Des données de santé, qui demandent un consentement explicite
   - C. Des données publiques
   - **Réponse B** : Article 9 : consentement daté dans healthConsentAt.

## Jour 4 : Authentification, propriété et RGPD

1. Comment stocke-t-on un mot de passe ?
   - A. En clair
   - B. Chiffré avec JWT_SECRET
   - C. Haché avec bcrypt (sel et coût)
   - **Réponse C** : Une fuite de la base ne donne pas les mots de passe.
2. Le payload d'un JWT est-il chiffré ?
   - A. Oui
   - B. Non, seulement encodé
   - C. Seulement en HS256
   - **Réponse B** : N'importe qui peut le lire sur jwt.io : rien de secret ni de santé dedans.
3. On change le sub d'un jeton sur jwt.io et on le renvoie. Résultat ?
   - A. 200 avec les données de l'autre
   - B. 401, la signature ne correspond plus
   - C. 404
   - **Réponse B** : Modifier le payload casse la signature.
4. Pourquoi un access token de 15 minutes seulement ?
   - A. Un JWT ne se révoque pas : on limite la durée d'un vol
   - B. Pour économiser la base
   - C. C'est la norme HTTP
   - **Réponse A** : Le refresh token prend le relais.
5. Où l'app Flutter range-t-elle le refresh token ?
   - A. Dans un fichier texte
   - B. Dans l'URL
   - C. Dans le stockage sécurisé (Keychain, Keystore)
   - **Réponse C** : flutter_secure_storage utilise le Keychain sur iOS.
6. Un refresh token déjà utilisé revient. Que fait l'API ?
   - A. Elle donne une nouvelle paire
   - B. Elle l'ignore
   - C. Elle révoque toutes les sessions de l'utilisateur
   - **Réponse C** : La rotation détecte le vol.
7. Tom demande la citation de Léa. Quel code ?
   - A. 404
   - B. 403
   - C. 200
   - **Réponse A** : 404 : on ne révèle même pas qu'elle existe.
8. D'où vient le userId utilisé par les services ?
   - A. Du jeton, via requireAuth
   - B. Du body
   - C. De l'URL
   - **Réponse A** : Un userId envoyé par le client n'est jamais fiable.
9. Deux PUT /habits/:id/completions/2026-12-17 de suite répondent…
   - A. 201 puis 409
   - B. 201 puis 200, même suivi
   - C. 201 puis 201, deux suivis
   - **Réponse B** : PUT est idempotent : rejouer la requête ne crée pas de doublon.
10. DELETE /api/me : pourquoi supprimer les tâches avant l'utilisateur ?
   - A. La clé étrangère tasks → projects est en RESTRICT sur MariaDB
   - B. Pour aller plus vite
   - C. Les tâches n'ont pas de userId
   - **Réponse A** : Le reste part en cascade, le tout dans une transaction.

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
