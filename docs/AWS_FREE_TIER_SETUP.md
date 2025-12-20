# Guide d'Inscription AWS Free Tier pour Agent de Navigateur AI

## Objectif
Créer un compte AWS et activer le Free Tier pour utiliser S3 (5 GB gratuits pendant 12 mois).

## Étapes Détaillées

### Étape 1 : Accéder à la Page d'Inscription
1. Naviguer vers `https://aws.amazon.com/free/`
2. Cliquer sur le bouton "Create a Free Account" ou "Sign up for free"
3. Attendre le chargement de la page d'inscription

### Étape 2 : Remplir les Informations de Compte
1. **Email Address** : Entrer l'adresse email (ex: `guillaume@autoflux.fr`)
2. **Password** : Créer un mot de passe fort (minimum 8 caractères, majuscules, minuscules, chiffres, symboles)
3. **Confirm Password** : Confirmer le même mot de passe
4. **AWS Account Name** : Entrer un nom pour le compte (ex: "AutoFlux Production")
5. Cliquer sur "Continue"

### Étape 3 : Informations de Contact
1. **Full Name** : Entrer le nom complet
2. **Phone Number** : Entrer le numéro de téléphone (format international)
3. **Country/Region** : Sélectionner le pays (ex: France)
4. **Address** : Remplir l'adresse complète
5. **City** : Entrer la ville
6. **State/Province** : Entrer le département/région
7. **Postal Code** : Entrer le code postal
8. Cliquer sur "Continue"

### Étape 4 : Vérification du Numéro de Téléphone
1. AWS va envoyer un code de vérification par SMS
2. Entrer le code reçu dans le champ "Verification Code"
3. Cliquer sur "Continue"

### Étape 5 : Informations de Paiement
**IMPORTANT** : AWS demande une carte bancaire mais ne facturera rien tant que vous restez dans les limites du Free Tier.

1. **Credit or Debit Card Number** : Entrer le numéro de carte
2. **Expiration Date** : Sélectionner mois et année
3. **Cardholder Name** : Nom tel qu'il apparaît sur la carte
4. **Billing Address** : Vérifier/corriger l'adresse de facturation
5. Cliquer sur "Verify and Continue"

### Étape 6 : Vérification d'Identité
1. AWS peut demander une vérification d'identité
2. Suivre les instructions à l'écran
3. Cela peut inclure un appel téléphonique ou une vérification supplémentaire

### Étape 7 : Sélection du Plan de Support
1. Sélectionner "Basic Plan" (gratuit)
2. Cliquer sur "Complete sign up"

### Étape 8 : Confirmation
1. Attendre l'email de confirmation AWS
2. Cliquer sur le lien de confirmation dans l'email si nécessaire
3. Se connecter au compte AWS Console

## Après l'Inscription : Configuration S3

### Étape 9 : Accéder à S3
1. Se connecter à `https://console.aws.amazon.com/`
2. Dans la barre de recherche en haut, taper "S3"
3. Cliquer sur "S3" dans les résultats

### Étape 10 : Créer un Bucket S3
1. Cliquer sur "Create bucket"
2. **Bucket name** : Entrer un nom unique (ex: `autoflux-files-production`)
3. **AWS Region** : Sélectionner une région proche (ex: `eu-west-3` pour Paris)
4. **Object Ownership** : Laisser "ACLs disabled"
5. **Block Public Access** : Laisser activé (sécurisé)
6. **Bucket Versioning** : Désactiver pour l'instant
7. **Default encryption** : Activer "Enable"
8. **Encryption type** : Sélectionner "Amazon S3 managed keys (SSE-S3)"
9. Cliquer sur "Create bucket"

### Étape 11 : Créer un Utilisateur IAM pour l'Application
1. Dans la barre de recherche, taper "IAM"
2. Cliquer sur "IAM" dans les résultats
3. Dans le menu de gauche, cliquer sur "Users"
4. Cliquer sur "Create user"
5. **User name** : Entrer `autoflux-s3-user`
6. Cliquer sur "Next"

### Étape 12 : Attacher une Politique S3
1. Dans "Set permissions", sélectionner "Attach policies directly"
2. Rechercher "S3" dans la liste
3. Cocher "AmazonS3FullAccess" (ou créer une politique plus restrictive)
4. Cliquer sur "Next"
5. Cliquer sur "Create user"

### Étape 13 : Créer des Clés d'Accès
1. Cliquer sur le nom de l'utilisateur créé (`autoflux-s3-user`)
2. Aller dans l'onglet "Security credentials"
3. Dans "Access keys", cliquer sur "Create access key"
4. Sélectionner "Application running outside AWS"
5. Cliquer sur "Next"
6. Ajouter une description (ex: "AutoFlux Backend Access")
7. Cliquer sur "Create access key"
8. **IMPORTANT** : Copier immédiatement :
   - **Access key ID**
   - **Secret access key** (ne sera affiché qu'une seule fois)

## Variables d'Environnement à Configurer

Une fois les clés créées, ajouter ces variables dans Dokploy :

```env
AWS_REGION=eu-west-3
AWS_ACCESS_KEY_ID=<votre-access-key-id>
AWS_SECRET_ACCESS_KEY=<votre-secret-access-key>
AWS_S3_BUCKET_NAME=autoflux-files-production
```

## Notes Importantes

- Le Free Tier inclut 5 GB de stockage S3 Standard pendant 12 mois
- Après 12 mois ou si vous dépassez les limites, AWS facturera l'utilisation
- Surveillez votre utilisation dans AWS Billing Dashboard
- Ne partagez jamais vos clés d'accès
- Utilisez des politiques IAM restrictives en production

## Vérification

Pour vérifier que tout fonctionne :
1. Aller dans S3 Console
2. Vérifier que le bucket est créé
3. Tester un upload depuis l'application

