# Configuration du Domaine Frontend

## Correction de NEXTAUTH_URL

Dans Dokploy, pour le service **autoflux-frontend**, modifiez la variable d'environnement :

### ❌ Actuellement (incorrect) :
```env
NEXTAUTH_URL=http://localhost:3000
```

### ✅ À changer pour :
```env
NEXTAUTH_URL=https://autoflux.qualiaai.fr
```

## Étapes

1. Allez dans **autoflux-frontend** → **Environment**
2. Trouvez `NEXTAUTH_URL`
3. Changez la valeur en `https://autoflux.qualiaai.fr`
4. Cliquez sur **Save**
5. Redéployez l'application

## Important

- `NEXTAUTH_URL` doit correspondre à l'URL publique de votre frontend
- Si vous utilisez un autre domaine, remplacez `autoflux.qualiaai.fr` par votre domaine
- Assurez-vous que le domaine pointe bien vers votre service frontend dans Dokploy

## Vérification

Après le redéploiement, vérifiez que :
- Le frontend est accessible sur `https://autoflux.qualiaai.fr`
- L'authentification fonctionne correctement
- Les redirections après login fonctionnent

