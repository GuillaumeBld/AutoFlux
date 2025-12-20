# Erreur "No such container" - Solution

## Le Problème

L'erreur "No such container: select-a-container" signifie simplement que :
1. Le backend n'a pas encore été déployé, OU
2. Le conteneur n'est pas encore démarré

## Solution : Déployer le Backend d'abord

### Étape 1 : Retourner à l'onglet General

1. Cliquez sur l'onglet **"General"** en haut (à côté de "Logs")

### Étape 2 : Vérifier les Variables d'Environnement

1. Assurez-vous d'avoir ajouté toutes les variables dans l'onglet **"Environment"**
2. Si pas encore fait, allez dans "Environment" et ajoutez au minimum :
   - DATABASE_URL
   - REDIS_HOST=redis
   - REDIS_PORT=6379
   - NEXTAUTH_SECRET
   - JWT_SECRET
   - PORT=3001
   - NODE_ENV=production
   - FRONTEND_URL

### Étape 3 : Déployer

1. Dans l'onglet "General", dans la section "Deploy Settings"
2. Cliquez sur le bouton **"Deploy"** (bouton noir avec icône fusée)
3. Attendez que le déploiement commence (vous verrez peut-être un statut de build)

### Étape 4 : Voir les Logs

Une fois le déploiement lancé :

1. Allez dans l'onglet **"Logs"**
2. Dans le dropdown **"Select a container"**, un conteneur devrait maintenant apparaître
3. Sélectionnez le conteneur dans le dropdown
4. Les logs devraient maintenant s'afficher

## Si le Déploiement Échoue

Si vous voyez des erreurs dans les logs après avoir sélectionné le conteneur :

1. Vérifiez que toutes les variables d'environnement sont correctes
2. Vérifiez que DATABASE_URL contient le bon mot de passe
3. Vérifiez que PostgreSQL est bien accessible
4. Les erreurs spécifiques vous diront ce qui ne va pas

## Ordre Correct des Opérations

1. ✅ Créer le service backend
2. ✅ Configurer GitHub/Docker
3. ✅ Ajouter les variables d'environnement
4. ✅ Sauvegarder
5. ✅ Déployer
6. ✅ Attendre que le conteneur démarre
7. ✅ Voir les logs en sélectionnant le conteneur


