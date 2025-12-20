# Configuration MinIO - Lignes Exactes

## Mot de Passe Généré

```
MINIO_ROOT_PASSWORD=Ww3SS30b8CY1gcJxTdev2XjWp
```

⚠️ **Sauvegardez ce mot de passe !**

## Docker Compose - Configuration Complète

Remplacez **TOUT** le contenu du fichier Compose par ceci :

```yaml
services:
  minio:
    image: minio/minio
    restart: unless-stopped
    volumes:
      minio-data:/data
    environment:
      MINIO_ROOT_USER: minioadmin
      MINIO_ROOT_PASSWORD: Ww3SS30b8CY1gcJxTdev2XjWp
      MINIO_BROWSER_REDIRECT_URL: https://dokploy.qualiaai.fr
    command: server /data --console-address ":9001"
    ports:
      - "9000:9000"
      - "9001:9001"
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:9000/minio/health/live"]
      interval: 30s
      timeout: 20s
      retries: 3

volumes:
  minio-data:
```

## Variables d'Environnement à Ajouter dans Dokploy

Dans l'onglet **Environment** du service MinIO, ajoutez :

```env
MINIO_ROOT_USER=minioadmin
MINIO_ROOT_PASSWORD=Ww3SS30b8CY1gcJxTdev2XjWp
MINIO_BROWSER_REDIRECT_URL=https://dokploy.qualiaai.fr
```

## Notes Importantes

1. **Ports exposés** :
   - `9000` : API S3 (pour backend/frontend)
   - `9001` : Console Web (pour administration)

2. **Accès Console** :
   - URL : `https://dokploy.qualiaai.fr:9001` (si configuré dans Traefik)
   - Login : `minioadmin`
   - Password : `Ww3SS30b8CY1gcJxTdev2XjWp`

3. **Pour le backend/frontend** :
   - Utilisez `http://minio:9000` (nom du service Docker)
   - Pas besoin d'exposer publiquement le port 9000

4. **Configuration Traefik** (optionnel) :
   - Si vous voulez accéder à la console via `https://minio.qualiaai.fr`, configurez Traefik

## Prochaines Étapes

1. ✅ Copiez le Docker Compose ci-dessus
2. ✅ Ajoutez les variables d'environnement
3. ✅ Cliquez sur **"Save"** puis **"Deploy"**
4. ✅ Attendez que MinIO démarre
5. ✅ Accédez à la console et créez le bucket `autoflux-files`

