# Prochaines Étapes - Redis Configuration

Vous avez créé Redis avec l'image `redis:7-alpine`. Voici ce qu'il faut faire maintenant :

## ✅ Étape 1 : Sauvegarder la Configuration

1. **Cliquez sur le bouton "Save"** en bas de la section "Provider"
   - L'image `redis:7-alpine` est déjà configurée, c'est parfait !

## ✅ Étape 2 : Configurer le Port (Important !)

1. Allez dans l'onglet **"Advanced"** ou cherchez la section **"Ports"** ou **"Network"**
2. Ajoutez le port :
   - **Port interne** : `6379`
   - **Port externe** : Laissez vide ou utilisez un port aléatoire (Redis n'a pas besoin d'être accessible de l'extérieur)

   OU

   Dans l'onglet **"Environment"**, vous pourriez avoir une option pour configurer les ports.

## ✅ Étape 3 : Déployer Redis

1. **Cliquez sur le bouton "Deploy"** en haut à gauche dans la section "Deploy Settings"
   - Cela va télécharger l'image Redis et démarrer le conteneur

2. Attendez que le déploiement se termine (quelques secondes à une minute)

## ✅ Étape 4 : Vérifier que Redis Fonctionne

### Option A : Via les Logs

1. Cliquez sur l'onglet **"Logs"** en haut
2. Vous devriez voir des logs comme :
   ```
   1:C 01 Jan 2025 12:00:00.000 # Redis version=7.x.x
   1:M 01 Jan 2025 12:00:00.000 * Ready to accept connections
   ```

### Option B : Via Terminal

1. Cliquez sur le bouton **"Open Terminal"** dans "Deploy Settings"
2. Dans le terminal, exécutez :
   ```bash
   redis-cli ping
   ```
3. Devrait retourner : `PONG`

## ✅ Étape 5 : Noter le Hostname

**Important** : Dans Dokploy, Redis sera accessible via :
- **Hostname** : `redis` (le nom de votre service)
- **Port** : `6379`

Vous utiliserez ces valeurs dans vos variables d'environnement pour le backend et le worker.

## 🎯 Variables d'Environnement à Utiliser Plus Tard

Quand vous configurerez votre backend AutoFlux, ajoutez :

```bash
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=  # Laissez vide pour l'instant, vous pouvez ajouter un mot de passe plus tard si besoin
```

## ✅ Étape 6 : Activer Autodeploy (Optionnel)

Si vous voyez le toggle "Autodeploy" dans "Deploy Settings" :
- Laissez-le **ON** si vous voulez que Redis redémarre automatiquement en cas de problème
- C'est recommandé pour la production

---

## 🎉 Félicitations !

Redis est maintenant configuré ! Vous pouvez :
1. ✅ Passer à la création de PostgreSQL
2. ✅ Ou continuer avec la configuration du backend AutoFlux

---

## ❓ Questions Fréquentes

### Redis n'a pas besoin de Build Type ?
Non ! Comme vous utilisez une image Docker directement (`redis:7-alpine`), vous n'avez pas besoin de configurer le "Build Type". L'image est déjà pré-compilée.

### Dois-je configurer quelque chose dans "Environment" ?
Pour l'instant, non. Redis fonctionne avec les paramètres par défaut. Vous pouvez ajouter un mot de passe plus tard si vous le souhaitez.

### Comment savoir si Redis est prêt ?
Vérifiez les logs dans l'onglet "Logs". Si vous voyez "Ready to accept connections", Redis est prêt !


