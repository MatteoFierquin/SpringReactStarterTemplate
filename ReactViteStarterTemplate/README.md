# ReactViteStarterTemplate

La documentation principale du template est dans le README racine :

- [README principal](/home/mat/projet_perso/StarterTemplate/README.md)

Ce sous-projet contient la SPA React :

- React 19 + TypeScript
- Vite
- TanStack Router
- TanStack Query
- Zustand
- Tailwind CSS 4

## Responsabilités du front

- afficher l'UI
- démarrer le login via le gateway Spring
- consommer la session courante avec `/api/public/auth/me`
- appeler les endpoints backend via `/api/**`
- protéger les routes côté UX

## Commandes utiles

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Rappels

- Ne pas appeler directement Keycloak depuis les composants
- Ne pas stocker de logique d'auth métier dans l'UI
- Passer par `src/api` pour tout appel HTTP
- Garder les gardes de route dans `src/routes`
