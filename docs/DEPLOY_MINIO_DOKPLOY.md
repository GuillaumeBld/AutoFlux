# Déployer MinIO sur Dokploy

MinIO est un stockage objet S3-compatible, gratuit et self-hosted.

## 1. Créer le Service MinIO

Dans Dokploy → **Services** → **Add Service** :

### Configuration de Base

- **Name**: `minio`
- **Image**: `minio/minio:latest`
- **Port**: `9000` (API) et `9001` (Console)
- **Restart Policy**: `always`

### Variables d'Environnement

```env
MINIO_ROOT_USER=minioadmin
MINIO_ROOT_PASSWORD=ChangeThisPassword123!
```

⚠️ **Important** : Changez le mot de passe par défaut !

### Command

```bash
server /data --console-address ":9001"
```

### Volumes

- **Mount Path**: `/data`
- **Volume Name**: `minio-data` (créer un nouveau volume)

### Ports

- **9000** → `9000` (API S3)
- **9001** → `9001` (Console Web)

## 2. Accéder à la Console MinIO

Une fois déployé, accédez à :
- **Console**: `http://votre-serveur:9001`
- **Login**: `minioadmin` / `ChangeThisPassword123!`

## 3. Créer un Bucket

1. Connectez-vous à la console MinIO
2. Cliquez sur **"Buckets"** → **"Create Bucket"**
3. Nom du bucket : `autoflux-files`
4. Région : `us-east-1` (ou votre choix)

## 4. Créer un Access Key

1. Dans la console, allez dans **"Access Keys"**
2. Cliquez sur **"Create Access Key"**
3. Notez :
   - **Access Key** (comme `AWS_ACCESS_KEY_ID`)
   - **Secret Key** (comme `AWS_SECRET_ACCESS_KEY`)

## 5. Configurer les Applications

### Backend (`autoflux-backend`)

Ajoutez/modifiez ces variables d'environnement :

```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=votre-access-key-minio
AWS_SECRET_ACCESS_KEY=votre-secret-key-minio
AWS_S3_BUCKET_NAME=autoflux-files
AWS_ENDPOINT=http://minio:9000
AWS_FORCE_PATH_STYLE=true
```

### Frontend (`autoflux-frontend`)

Ajoutez/modifiez ces variables d'environnement :

```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=votre-access-key-minio
AWS_SECRET_ACCESS_KEY=votre-secret-key-minio
AWS_S3_BUCKET_NAME=autoflux-files
AWS_ENDPOINT=http://minio:9000
AWS_FORCE_PATH_STYLE=true
```

## 6. Adapter le Code

MinIO nécessite `AWS_FORCE_PATH_STYLE=true` et `AWS_ENDPOINT` pour fonctionner.

## Notes

- MinIO est compatible avec l'API S3, donc le code existant fonctionne
- Le stockage est local sur votre serveur Dokploy
- Pour la production, pensez à faire des backups du volume `minio-data`
- Le mot de passe par défaut doit être changé en production

