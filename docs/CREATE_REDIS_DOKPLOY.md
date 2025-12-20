# Comment Créer Redis dans Dokploy - Guide Visuel

## Méthode 1 : Via "Create Service" (Recommandé)

### Étape 1 : Cliquer sur "Create Service"

Dans votre interface Dokploy (où vous voyez vos services "app" et "autoflux") :

1. **Cliquez sur le bouton noir "+ Create Service"** en haut à droite de la liste des services

### Étape 2 : Choisir le Type de Service

Une fenêtre/modal s'ouvre. Vous avez plusieurs options :

**Option A : Créer une Application avec Image Docker**
1. Sélectionnez **"Application"** ou **"Docker Image"**
2. Dans le champ **"Docker Image"**, entrez : `redis:7-alpine`
3. Nommez le service : `redis` ou `autoflux-redis`

**Option B : Utiliser le Type "Database"**
1. Si disponible, sélectionnez **"Database"** 
2. Choisissez **"Redis"** comme type de base de données
3. Laissez les valeurs par défaut

### Étape 3 : Configuration Redis

Quelle que soit la méthode, configurez :

#### Nom et Image
- **Name**: `redis`
- **Image**: `redis:7-alpine` (ou `redis:latest`)

#### Port
- **Port**: `6379`
  - Dans Dokploy, cela pourrait être configuré dans "Port Mapping" ou "Expose Ports"
  - Port interne : `6379`
  - Port externe : Laissez vide ou utilisez un port aléatoire si vous n'avez pas besoin d'accès externe

#### Variables d'Environnement (Optionnel)
Redis n'a pas besoin de variables d'environnement par défaut, mais vous pouvez ajouter :

```bash
# Si vous voulez un mot de passe (recommandé pour production)
REDIS_PASSWORD=votre-mot-de-passe-fort
```

#### Ressources (Optionnel)
- **Memory**: 256MB minimum (512MB recommandé)
- **CPU**: 0.25 CPU minimum

### Étape 4 : Déployer

1. Cliquez sur **"Create"** ou **"Deploy"**
2. Attendez que Redis démarre (quelques secondes)
3. Vous devriez voir le service "redis" apparaître dans votre liste avec un statut "Running" (point vert)

---

## Méthode 2 : Via Docker Compose (Si disponible)

Si Dokploy supporte Docker Compose dans votre environnement :

1. Créez un fichier `docker-compose.yml` :
```yaml
version: '3.8'
services:
  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis-data:/data
    command: redis-server --appendonly yes
volumes:
  redis-data:
```

2. Déployez via l'interface Docker Compose de Dokploy

---

## Vérification que Redis Fonctionne

### Option 1 : Via l'Interface Dokploy

1. Cliquez sur le service "redis"
2. Allez dans l'onglet **"Logs"**
3. Vous devriez voir des logs comme :
```
1:C 01 Jan 2025 12:00:00.000 # oO0OoO0OoO0Oo Redis is starting oO0OoO0OoO0Oo
1:C 01 Jan 2025 12:00:00.000 # Redis version=7.x.x
1:M 01 Jan 2025 12:00:00.000 * Ready to accept connections
```

### Option 2 : Via Terminal/Shell

1. Dans Dokploy, cliquez sur le service "redis"
2. Allez dans l'onglet **"Terminal"** ou **"Exec"**
3. Exécutez :
```bash
redis-cli ping
```

Devrait retourner : `PONG`

### Option 3 : Depuis le Backend

Une fois votre backend configuré, vous pouvez tester la connexion depuis votre application backend en vérifiant les logs.

---

## Configuration pour AutoFlux

Une fois Redis créé, notez :

### Hostname Interne
Dans Dokploy, Redis sera accessible via :
- **Hostname interne** : `redis` (généralement le nom du service)
- **Port** : `6379`

### Variables d'Environnement à Ajouter au Backend

Dans votre application backend AutoFlux, ajoutez ces variables :

```bash
REDIS_HOST=redis
REDIS_PORT=6379
REDIS_PASSWORD=  # Laissez vide si pas de mot de passe, ou ajoutez votre mot de passe si configuré
```

---

## Notes Importantes

1. **Hostname Interne** : Dans Dokploy, les services peuvent communiquer entre eux via leur nom. Si vous nommez le service `redis`, utilisez `redis` comme hostname.

2. **Accès Externe** : Par défaut, Redis n'a pas besoin d'être accessible de l'extérieur. Il suffit qu'il soit accessible depuis vos autres services dans Dokploy.

3. **Mot de Passe** : Pour la production, il est recommandé de configurer un mot de passe Redis. Pour cela :
   - Ajoutez la variable d'environnement `REDIS_PASSWORD` au service Redis
   - Utilisez cette commande dans le service Redis : `redis-server --requirepass $REDIS_PASSWORD`
   - Ou configurez-la dans les variables d'environnement du service

4. **Persistance** : Redis stocke les données en mémoire. Pour la persistance, vous pouvez ajouter un volume dans la configuration du service.

---

## Dépannage

### Redis ne démarre pas
- Vérifiez les logs dans Dokploy
- Vérifiez que le port 6379 n'est pas déjà utilisé
- Vérifiez les ressources disponibles (RAM)

### Backend ne peut pas se connecter à Redis
- Vérifiez que `REDIS_HOST` correspond au nom du service Redis
- Vérifiez que les deux services sont dans le même réseau/environnement Dokploy
- Vérifiez les logs du backend pour voir l'erreur exacte

---

## Prochaines Étapes

Une fois Redis créé et fonctionnel :

1. ✅ Notez le hostname (`redis` généralement)
2. ✅ Ajoutez les variables `REDIS_HOST` et `REDIS_PORT` à votre backend
3. ✅ Testez la connexion depuis votre backend
4. ✅ Passez à la configuration du backend avec toutes les variables d'environnement


