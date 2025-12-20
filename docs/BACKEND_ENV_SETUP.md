# Configuration Variables d'Environnement Backend - Étape par Étape

## Étape 1 : Aller dans l'onglet Environment

1. Cliquez sur l'onglet **"Environment"** en haut de la page (à côté de "General")

## Étape 2 : Ajouter les Variables

Dans l'onglet Environment, vous verrez une liste de variables. Ajoutez-les une par une :

### Variable 1 : DATABASE_URL

1. Cliquez sur **"+ Add Variable"** ou le bouton pour ajouter
2. **Key**: `DATABASE_URL`
3. **Value**: `postgresql://autoflux_user:VOTRE_MOT_DE_PASSE@postgres:5432/autoflux`
   - Remplacez `VOTRE_MOT_DE_PASSE` par le mot de passe que vous avez créé pour PostgreSQL

### Variable 2 : REDIS_HOST

1. Cliquez sur **"+ Add Variable"**
2. **Key**: `REDIS_HOST`
3. **Value**: `redis`

### Variable 3 : REDIS_PORT

1. Cliquez sur **"+ Add Variable"**
2. **Key**: `REDIS_PORT`
3. **Value**: `6379`

### Variable 4 : NEXTAUTH_SECRET

1. Ouvrez un terminal sur votre ordinateur
2. Exécutez : `openssl rand -base64 32`
3. Copiez le résultat (une longue chaîne de caractères)
4. Dans Dokploy, cliquez sur **"+ Add Variable"**
5. **Key**: `NEXTAUTH_SECRET`
6. **Value**: Collez le secret que vous venez de copier

### Variable 5 : JWT_SECRET

1. Dans votre terminal, exécutez encore : `openssl rand -base64 32`
2. Copiez ce NOUVEAU résultat (différent du précédent)
3. Dans Dokploy, cliquez sur **"+ Add Variable"**
4. **Key**: `JWT_SECRET`
5. **Value**: Collez ce nouveau secret

### Variable 6 : PORT

1. Cliquez sur **"+ Add Variable"**
2. **Key**: `PORT`
3. **Value**: `3001`

### Variable 7 : NODE_ENV

1. Cliquez sur **"+ Add Variable"**
2. **Key**: `NODE_ENV`
3. **Value**: `production`

### Variable 8 : FRONTEND_URL

1. Cliquez sur **"+ Add Variable"**
2. **Key**: `FRONTEND_URL`
3. **Value**: `https://votre-domaine.com` (remplacez par votre domaine réel, ou `http://localhost:3000` pour tester)

## Étape 3 : Sauvegarder

1. Cliquez sur le bouton **"Save"** en bas de la liste des variables

## Étape 4 : Déployer

1. Retournez dans l'onglet **"General"**
2. Dans la section "Deploy Settings", cliquez sur le bouton **"Deploy"** (bouton noir avec l'icône fusée)
3. Attendez que le déploiement se termine (peut prendre 2-5 minutes)

## Étape 5 : Vérifier les Logs

1. Cliquez sur l'onglet **"Logs"** en haut
2. Vous devriez voir des logs qui se chargent
3. Attendez de voir un message comme :
   ```
   🚀 Server running on port 3001
   📡 Environment: production
   ```

Si vous voyez une erreur, copiez-la et je vous aiderai à la résoudre.

## Étape 6 : Exécuter les Migrations de Base de Données

Une fois que le backend démarre correctement :

1. Dans l'onglet "General", cliquez sur le bouton **"> Open Terminal"**
2. Dans le terminal qui s'ouvre, tapez ces commandes une par une :

```bash
cd /app
```

```bash
npx prisma migrate deploy
```

```bash
npx prisma generate
```

3. Vous devriez voir des messages de succès comme :
   ```
   ✅ Applied migration: 20250101000000_init
   ✅ Generated Prisma Client
   ```

## ✅ Résumé des Variables à Ajouter

Voici la liste complète à cocher :

- [ ] DATABASE_URL (avec votre mot de passe PostgreSQL)
- [ ] REDIS_HOST = redis
- [ ] REDIS_PORT = 6379
- [ ] NEXTAUTH_SECRET (généré avec openssl)
- [ ] JWT_SECRET (généré avec openssl, différent du précédent)
- [ ] PORT = 3001
- [ ] NODE_ENV = production
- [ ] FRONTEND_URL = votre domaine

## 🎯 Prochaines Étapes

Une fois que tout fonctionne :
1. ✅ Backend déployé
2. ✅ Migrations exécutées
3. ✅ Logs montrent "Server running on port 3001"

Vous pourrez ensuite créer le frontend !


