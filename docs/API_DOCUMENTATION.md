# Documentation API AutoFlux
## API REST Complète

---

## Vue d'Ensemble

L'API AutoFlux est une API RESTful construite avec Express.js et TypeScript. Toutes les réponses sont au format JSON.

**Base URL :**
- Production : `https://api.autoflux.fr`
- Staging : `https://api-staging.autoflux.fr`
- Local : `http://localhost:3001`

**Version :** `v1`

**Format :** JSON

---

## Authentification

### Méthodes d'Authentification

1. **JWT Token** (Recommandé)
   - Obtenu via `/api/auth/login` ou OAuth
   - Inclus dans header : `Authorization: Bearer <token>`

2. **API Key** (Phase 2)
   - Header : `X-API-Key: <api_key>`

### Headers Requis

```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

---

## Codes de Statut HTTP

- `200` : Succès
- `201` : Créé
- `400` : Requête invalide
- `401` : Non authentifié
- `403` : Non autorisé
- `404` : Ressource non trouvée
- `429` : Trop de requêtes (rate limit)
- `500` : Erreur serveur

---

## Format de Réponse Standard

### Succès

```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Erreur

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message",
    "details": { ... }
  }
}
```

---

## Endpoints

### Authentification

#### POST /api/auth/register

Créer un nouveau compte utilisateur.

**Request Body :**
```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

**Response (201) :**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "name": "John Doe",
      "subscriptionTier": "free"
    },
    "token": "jwt_token_here"
  }
}
```

---

#### POST /api/auth/login

Connexion avec email/password.

**Request Body :**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response (200) :**
```json
{
  "success": true,
  "data": {
    "user": { ... },
    "token": "jwt_token_here",
    "refreshToken": "refresh_token_here"
  }
}
```

---

#### POST /api/auth/refresh

Rafraîchir le token JWT.

**Request Body :**
```json
{
  "refreshToken": "refresh_token_here"
}
```

**Response (200) :**
```json
{
  "success": true,
  "data": {
    "token": "new_jwt_token_here"
  }
}
```

---

#### POST /api/auth/logout

Déconnexion (invalide le token).

**Headers :** `Authorization: Bearer <token>`

**Response (200) :**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### Utilisateurs

#### GET /api/users/me

Obtenir les informations de l'utilisateur connecté.

**Headers :** `Authorization: Bearer <token>`

**Response (200) :**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "avatarUrl": "https://...",
    "subscriptionTier": "pro",
    "subscriptionStatus": "active",
    "creditsRemaining": 150,
    "creditsTotal": 200,
    "createdAt": "2025-01-01T00:00:00Z"
  }
}
```

---

#### PATCH /api/users/me

Mettre à jour le profil utilisateur.

**Headers :** `Authorization: Bearer <token>`

**Request Body :**
```json
{
  "name": "John Updated",
  "avatarUrl": "https://..."
}
```

**Response (200) :**
```json
{
  "success": true,
  "data": {
    "user": { ... }
  }
}
```

---

### Jobs

#### GET /api/jobs

Liste des jobs de l'utilisateur.

**Headers :** `Authorization: Bearer <token>`

**Query Parameters :**
- `status` : Filtrer par statut (`queued`, `processing`, `completed`, `failed`)
- `jobType` : Filtrer par type (`dwg_to_pdf`, `dwg_to_png`, etc.)
- `page` : Numéro de page (défaut: 1)
- `limit` : Nombre de résultats (défaut: 20, max: 100)
- `sort` : Tri (`created_at`, `-created_at`)

**Response (200) :**
```json
{
  "success": true,
  "data": {
    "jobs": [
      {
        "id": "uuid",
        "jobType": "dwg_to_pdf",
        "status": "completed",
        "progress": 100,
        "inputFiles": [
          {
            "id": "uuid",
            "filename": "drawing.dwg",
            "fileSize": 1024000
          }
        ],
        "outputFiles": [
          {
            "id": "uuid",
            "filename": "drawing.pdf",
            "fileSize": 512000,
            "downloadUrl": "https://..."
          }
        ],
        "createdAt": "2025-01-01T00:00:00Z",
        "completedAt": "2025-01-01T00:05:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 45,
      "totalPages": 3
    }
  }
}
```

---

#### GET /api/jobs/:id

Détails d'un job spécifique.

**Headers :** `Authorization: Bearer <token>`

**Response (200) :**
```json
{
  "success": true,
  "data": {
    "job": {
      "id": "uuid",
      "jobType": "dwg_to_pdf",
      "status": "processing",
      "progress": 65,
      "inputFiles": [ ... ],
      "outputFiles": [ ... ],
      "parameters": {
        "scale": 1.0,
        "layers": ["all"]
      },
      "errorMessage": null,
      "createdAt": "2025-01-01T00:00:00Z",
      "startedAt": "2025-01-01T00:01:00Z",
      "completedAt": null
    }
  }
}
```

---

#### POST /api/jobs

Créer un nouveau job.

**Headers :** `Authorization: Bearer <token>`

**Request Body :**
```json
{
  "jobType": "dwg_to_pdf",
  "inputFiles": [
    {
      "fileId": "uuid",
      "parameters": {
        "scale": 1.0,
        "paperSize": "A4"
      }
    }
  ],
  "parameters": {
    "quality": "high",
    "layers": ["all"]
  },
  "templateId": "uuid" // Optionnel
}
```

**Response (201) :**
```json
{
  "success": true,
  "data": {
    "job": {
      "id": "uuid",
      "status": "queued",
      "jobType": "dwg_to_pdf",
      "createdAt": "2025-01-01T00:00:00Z"
    }
  }
}
```

**Erreurs possibles :**
- `400` : Fichier invalide, quota dépassé
- `402` : Abonnement requis

---

#### DELETE /api/jobs/:id

Annuler un job (seulement si `queued` ou `processing`).

**Headers :** `Authorization: Bearer <token>`

**Response (200) :**
```json
{
  "success": true,
  "message": "Job cancelled successfully"
}
```

---

### Fichiers

#### POST /api/files/upload

Uploader un fichier.

**Headers :** `Authorization: Bearer <token>`

**Request :** `multipart/form-data`
- `file` : Fichier DWG (max 100MB pour free, 500MB pour pro)
- `metadata` : JSON optionnel avec métadonnées

**Response (201) :**
```json
{
  "success": true,
  "data": {
    "file": {
      "id": "uuid",
      "filename": "drawing.dwg",
      "originalFilename": "My Drawing.dwg",
      "fileSize": 1024000,
      "fileType": "dwg",
      "uploadUrl": "https://s3...",
      "createdAt": "2025-01-01T00:00:00Z"
    }
  }
}
```

---

#### GET /api/files

Liste des fichiers de l'utilisateur.

**Headers :** `Authorization: Bearer <token>`

**Query Parameters :**
- `fileType` : Filtrer par type (`dwg`, `pdf`, `png`)
- `isInput` : Filtrer input/output (`true`, `false`)
- `page`, `limit`, `sort`

**Response (200) :**
```json
{
  "success": true,
  "data": {
    "files": [ ... ],
    "pagination": { ... }
  }
}
```

---

#### GET /api/files/:id

Détails d'un fichier.

**Headers :** `Authorization: Bearer <token>`

**Response (200) :**
```json
{
  "success": true,
  "data": {
    "file": {
      "id": "uuid",
      "filename": "drawing.pdf",
      "fileSize": 512000,
      "fileType": "pdf",
      "downloadUrl": "https://...", // Pre-signed URL (expire dans 1h)
      "metadata": { ... },
      "createdAt": "2025-01-01T00:00:00Z"
    }
  }
}
```

---

#### GET /api/files/:id/download

Obtenir une URL de téléchargement signée.

**Headers :** `Authorization: Bearer <token>`

**Response (200) :**
```json
{
  "success": true,
  "data": {
    "downloadUrl": "https://s3...?signature=...",
    "expiresAt": "2025-01-01T01:00:00Z"
  }
}
```

---

#### DELETE /api/files/:id

Supprimer un fichier.

**Headers :** `Authorization: Bearer <token>`

**Response (200) :**
```json
{
  "success": true,
  "message": "File deleted successfully"
}
```

---

### Templates

#### GET /api/templates

Liste des templates de l'utilisateur + templates publics.

**Headers :** `Authorization: Bearer <token>`

**Query Parameters :**
- `jobType` : Filtrer par type de job
- `isPublic` : Inclure templates publics (`true`)

**Response (200) :**
```json
{
  "success": true,
  "data": {
    "templates": [
      {
        "id": "uuid",
        "name": "PDF High Quality",
        "description": "Conversion PDF haute qualité",
        "jobType": "dwg_to_pdf",
        "parameters": { ... },
        "isPublic": false,
        "usageCount": 15,
        "createdAt": "2025-01-01T00:00:00Z"
      }
    ]
  }
}
```

---

#### POST /api/templates

Créer un template.

**Headers :** `Authorization: Bearer <token>`

**Request Body :**
```json
{
  "name": "PDF High Quality",
  "description": "Conversion PDF haute qualité",
  "jobType": "dwg_to_pdf",
  "parameters": {
    "quality": "high",
    "paperSize": "A4",
    "scale": 1.0
  },
  "isPublic": false
}
```

**Response (201) :**
```json
{
  "success": true,
  "data": {
    "template": { ... }
  }
}
```

---

#### GET /api/templates/:id

Détails d'un template.

**Headers :** `Authorization: Bearer <token>`

**Response (200) :**
```json
{
  "success": true,
  "data": {
    "template": { ... }
  }
}
```

---

#### PATCH /api/templates/:id

Mettre à jour un template.

**Headers :** `Authorization: Bearer <token>`

**Request Body :**
```json
{
  "name": "Updated Name",
  "parameters": { ... }
}
```

**Response (200) :**
```json
{
  "success": true,
  "data": {
    "template": { ... }
  }
}
```

---

#### DELETE /api/templates/:id

Supprimer un template.

**Headers :** `Authorization: Bearer <token>`

**Response (200) :**
```json
{
  "success": true,
  "message": "Template deleted successfully"
}
```

---

### Abonnements

#### GET /api/subscriptions/plans

Liste des plans d'abonnement disponibles.

**Response (200) :**
```json
{
  "success": true,
  "data": {
    "plans": [
      {
        "id": "starter",
        "name": "Starter",
        "price": 19,
        "currency": "EUR",
        "interval": "month",
        "features": [
          "Unlimited jobs",
          "100MB max file size",
          "Email support"
        ]
      },
      {
        "id": "pro",
        "name": "Pro",
        "price": 99,
        "currency": "EUR",
        "interval": "month",
        "features": [
          "Unlimited jobs",
          "500MB max file size",
          "Priority processing",
          "Priority support"
        ]
      }
    ]
  }
}
```

---

#### POST /api/subscriptions/checkout

Créer une session de checkout Stripe.

**Headers :** `Authorization: Bearer <token>`

**Request Body :**
```json
{
  "planId": "pro",
  "successUrl": "https://app.autoflux.fr/success",
  "cancelUrl": "https://app.autoflux.fr/pricing"
}
```

**Response (200) :**
```json
{
  "success": true,
  "data": {
    "checkoutUrl": "https://checkout.stripe.com/..."
  }
}
```

---

#### GET /api/subscriptions/current

Abonnement actuel de l'utilisateur.

**Headers :** `Authorization: Bearer <token>`

**Response (200) :**
```json
{
  "success": true,
  "data": {
    "subscription": {
      "id": "uuid",
      "tier": "pro",
      "status": "active",
      "currentPeriodStart": "2025-01-01T00:00:00Z",
      "currentPeriodEnd": "2025-02-01T00:00:00Z",
      "cancelAtPeriodEnd": false
    }
  }
}
```

---

#### POST /api/subscriptions/cancel

Annuler l'abonnement (à la fin de la période).

**Headers :** `Authorization: Bearer <token>`

**Response (200) :**
```json
{
  "success": true,
  "message": "Subscription will be cancelled at period end"
}
```

---

### Webhooks

#### POST /api/webhooks/stripe

Webhook Stripe pour événements d'abonnement.

**Headers :** `Stripe-Signature: <signature>`

**Note :** Vérification de signature requise.

Événements gérés :
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_succeeded`
- `invoice.payment_failed`

---

## Rate Limiting

Limites par endpoint :

- **Authentification** : 10 req/min
- **Jobs** : 60 req/min
- **Fichiers** : 30 req/min
- **Templates** : 30 req/min
- **Abonnements** : 10 req/min

Headers de réponse :
```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1640995200
```

---

## Pagination

Tous les endpoints de liste supportent la pagination :

**Query Parameters :**
- `page` : Numéro de page (défaut: 1)
- `limit` : Résultats par page (défaut: 20, max: 100)

**Response :**
```json
{
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8,
    "hasNext": true,
    "hasPrev": false
  }
}
```

---

## Filtrage et Tri

### Filtres Communs

- `status` : Filtrer par statut
- `createdAt` : Filtrer par date (`gte:2025-01-01`, `lte:2025-01-31`)
- `sort` : Tri (`created_at`, `-created_at`, `name`, `-name`)

### Exemples

```
GET /api/jobs?status=completed&sort=-created_at&page=1&limit=20
GET /api/files?fileType=pdf&createdAt=gte:2025-01-01
```

---

## Gestion d'Erreurs

### Codes d'Erreur

- `VALIDATION_ERROR` : Erreur de validation
- `UNAUTHORIZED` : Non authentifié
- `FORBIDDEN` : Non autorisé
- `NOT_FOUND` : Ressource non trouvée
- `QUOTA_EXCEEDED` : Quota dépassé
- `FILE_TOO_LARGE` : Fichier trop volumineux
- `INVALID_FILE_TYPE` : Type de fichier invalide
- `JOB_FAILED` : Échec du traitement
- `SUBSCRIPTION_REQUIRED` : Abonnement requis
- `RATE_LIMIT_EXCEEDED` : Rate limit dépassé
- `INTERNAL_ERROR` : Erreur serveur

### Exemple d'Erreur

```json
{
  "success": false,
  "error": {
    "code": "QUOTA_EXCEEDED",
    "message": "You have reached your monthly job limit. Upgrade to continue.",
    "details": {
      "limit": 5,
      "used": 5,
      "resetAt": "2025-02-01T00:00:00Z"
    }
  }
}
```

---

## WebSockets (Temps Réel)

### Connexion

```
wss://api.autoflux.fr/ws?token=<jwt_token>
```

### Événements

**job:status** : Mise à jour du statut d'un job
```json
{
  "event": "job:status",
  "data": {
    "jobId": "uuid",
    "status": "processing",
    "progress": 65
  }
}
```

**job:completed** : Job terminé
```json
{
  "event": "job:completed",
  "data": {
    "jobId": "uuid",
    "outputFiles": [ ... ]
  }
}
```

**job:failed** : Job échoué
```json
{
  "event": "job:failed",
  "data": {
    "jobId": "uuid",
    "error": "Conversion failed"
  }
}
```

---

## Exemples d'Intégration

### JavaScript/TypeScript

```typescript
const API_BASE = 'https://api.autoflux.fr';

async function createJob(fileId: string, token: string) {
  const response = await fetch(`${API_BASE}/api/jobs`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      jobType: 'dwg_to_pdf',
      inputFiles: [{ fileId }],
      parameters: { quality: 'high' }
    })
  });
  
  return await response.json();
}
```

### cURL

```bash
curl -X POST https://api.autoflux.fr/api/jobs \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "jobType": "dwg_to_pdf",
    "inputFiles": [{"fileId": "uuid"}],
    "parameters": {"quality": "high"}
  }'
```

---

**Dernière mise à jour** : Janvier 2025  
**Version API** : v1  
**Statut** : Documentation Complète



