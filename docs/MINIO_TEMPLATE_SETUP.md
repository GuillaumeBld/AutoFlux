# Déployer MinIO avec le Template Dokploy

## Étapes Rapides

### 1. Créer depuis le Template

1. Dans Dokploy, cliquez sur **"Create from Template"**
2. Sélectionnez le template **"Minio"**
3. Cliquez sur **"Create"**

### 2. Configuration du Template

Le template va vous demander :

- **Name**: `minio` (ou le nom que vous préférez)
- **Base URL** (optionnel): Laissez vide pour l'instant

### 3. Variables d'Environnement à Configurer

Une fois le service créé, allez dans **Environment** et configurez :

```env
MINIO_ROOT_USER=minioadmin
MINIO_ROOT_PASSWORD=ChangeThisPassword123!
```

⚠️ **Important** : Changez le mot de passe par défaut !

### 4. Ports

Le template configure généralement :
- **9000** : API S3
- **9001** : Console Web

### 5. Volumes

Assurez-vous qu'un volume est monté sur `/data` pour persister les données.

### 6. Déployer

1. Cliquez sur **"Deploy"**
2. Attendez que le service démarre

### 7. Accéder à la Console MinIO

Une fois déployé :
- **Console**: `http://votre-serveur:9001`
- **Login**: `minioadmin` / `ChangeThisPassword123!`

### 8. Créer le Bucket

1. Connectez-vous à la console
2. **Buckets** → **Create Bucket**
3. Nom : `autoflux-files`
4. Région : `us-east-1`

### 9. Créer Access Keys

1. **Access Keys** → **Create Access Key**
2. Notez l'**Access Key** et le **Secret Key**

### 10. Configurer Backend et Frontend

Ajoutez ces variables dans **backend** et **frontend** :

```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=votre-access-key-minio
AWS_SECRET_ACCESS_KEY=votre-secret-key-minio
AWS_S3_BUCKET_NAME=autoflux-files
AWS_ENDPOINT=http://minio:9000
AWS_FORCE_PATH_STYLE=true
```

## Avantages du Template

- ✅ Configuration automatique
- ✅ Ports pré-configurés
- ✅ Image officielle MinIO
- ✅ Moins d'erreurs de configuration

## Notes

- Le template utilise probablement `minio/minio:latest`
- Vérifiez que le volume `/data` est bien monté
- Changez le mot de passe par défaut en production

