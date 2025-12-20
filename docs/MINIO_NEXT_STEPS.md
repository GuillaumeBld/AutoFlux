# Prochaines Étapes Après Déploiement MinIO

## 1. Vérifier que MinIO est Déployé ✅

Dans Dokploy, vérifiez que le service `minio` est **Running** (statut vert).

## 2. Accéder à la Console MinIO

1. Ouvrez : `https://dokploy.qualiaai.fr:9001` (ou l'URL de votre serveur)
2. Login : `minioadmin`
3. Password : `Ww3SS30b8CY1gcJxTdev2XjWp`

⚠️ Si vous ne pouvez pas accéder, vérifiez que le port 9001 est bien exposé dans Dokploy.

## 3. Créer le Bucket

1. Dans la console MinIO, cliquez sur **"Buckets"** (menu de gauche)
2. Cliquez sur **"Create Bucket"**
3. Nom du bucket : `autoflux-files`
4. Région : `us-east-1` (ou votre choix)
5. Cliquez sur **"Create Bucket"**

## 4. Créer des Access Keys

1. Dans la console, allez dans **"Access Keys"** (menu de gauche)
2. Cliquez sur **"Create Access Key"**
3. **Nom** : `autoflux-app` (ou autre nom)
4. **Policy** : Laissez vide (ou créez une policy restrictive)
5. Cliquez sur **"Create"**
6. **IMPORTANT** : Copiez et sauvegardez :
   - **Access Key** (ex: `abc123def456...`)
   - **Secret Key** (ex: `xyz789uvw012...`)

⚠️ Vous ne pourrez plus voir le Secret Key après ! Sauvegardez-le maintenant.

## 5. Configurer le Backend

Dans Dokploy → **autoflux-backend** → **Environment**, ajoutez/modifiez :

```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=votre-access-key-copiée
AWS_SECRET_ACCESS_KEY=votre-secret-key-copiée
AWS_S3_BUCKET_NAME=autoflux-files
AWS_ENDPOINT=http://minio:9000
AWS_FORCE_PATH_STYLE=true
```

## 6. Configurer le Frontend

Dans Dokploy → **autoflux-frontend** → **Environment**, ajoutez/modifiez :

```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=votre-access-key-copiée
AWS_SECRET_ACCESS_KEY=votre-secret-key-copiée
AWS_S3_BUCKET_NAME=autoflux-files
AWS_ENDPOINT=http://minio:9000
AWS_FORCE_PATH_STYLE=true
```

## 7. Redéployer Backend et Frontend

1. **Backend** : Cliquez sur **"Rebuild"** ou **"Deploy"**
2. **Frontend** : Cliquez sur **"Rebuild"** ou **"Deploy"**

## 8. Vérifier que Tout Fonctionne

1. Vérifiez les logs du backend : pas d'erreurs de connexion S3
2. Vérifiez les logs du frontend : pas d'erreurs de connexion S3
3. Testez l'upload d'un fichier depuis le frontend

## Checklist

- [ ] MinIO est déployé et running
- [ ] Console MinIO accessible
- [ ] Bucket `autoflux-files` créé
- [ ] Access Keys créées et sauvegardées
- [ ] Variables d'environnement ajoutées au backend
- [ ] Variables d'environnement ajoutées au frontend
- [ ] Backend redéployé
- [ ] Frontend redéployé
- [ ] Logs vérifiés (pas d'erreurs)

## En Cas de Problème

- **Console inaccessible** : Vérifiez les ports dans Dokploy
- **Erreur de connexion** : Vérifiez que `AWS_ENDPOINT=http://minio:9000` (nom du service, pas localhost)
- **Erreur d'authentification** : Vérifiez les Access Keys dans MinIO

