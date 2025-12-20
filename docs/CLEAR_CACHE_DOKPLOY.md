# Comment Résoudre le Problème de Cache Docker dans Dokploy

## Le Problème

Le build utilise encore l'ancienne version du code malgré les corrections. C'est dû au cache Docker.

## Solution : Forcer un Rebuild Sans Cache

### Option 1 : Utiliser "Clean Cache" (Recommandé)

1. Dans Dokploy, allez dans votre service backend
2. Dans l'onglet **"General"**, section **"Deploy Settings"**
3. Activez le toggle **"Clean Cache"** (mettez-le à ON)
4. Cliquez sur **"Rebuild"** (pas juste "Deploy")
5. Cela forcera un build complet sans utiliser le cache

### Option 2 : Vérifier que le Code est à Jour

1. Assurez-vous que les changements sont bien poussés sur GitHub :
   ```bash
   git log --oneline -1
   ```
   Devrait montrer le commit avec "fix: Corriger erreurs TypeScript Stripe"

2. Si le commit n'est pas là, faites :
   ```bash
   git push origin main
   ```

### Option 3 : Rebuild Complet

1. Dans Dokploy, cliquez sur **"Rebuild"** au lieu de "Deploy"
2. "Rebuild" reconstruit tout depuis zéro, sans cache

## Étapes Recommandées

1. ✅ Vérifier que le code est bien poussé sur GitHub
2. ✅ Activer "Clean Cache" dans Dokploy
3. ✅ Cliquer sur "Rebuild" (pas "Deploy")
4. ✅ Attendre que le build se termine
5. ✅ Vérifier les logs pour voir si le build réussit

## Vérification

Après le rebuild, les logs devraient montrer :
- ✅ `npm run build` qui réussit sans erreurs TypeScript
- ✅ Le conteneur démarre correctement
- ✅ "Server running on port 3001" dans les logs


