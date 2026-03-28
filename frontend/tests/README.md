# Frontend Tests Architecture (Playwright)

## Setup
Assurez-vous d'avoir exécuté `npm install` dans le répertoire `frontend`.
Si Playwright n'est pas encore installé, exécutez `npx playwright install --with-deps chromium`.

## Lancement des tests
- `npm run test:e2e` : Lance tous les tests en mode headless.
- `npm run test:e2e:ui` : Lance les tests avec l'interface graphique Playwright.
- `npx playwright test --debug` : Mode débogage pas à pas.

## Architecture
- `e2e/` : Tests End-to-End classiques.
- `support/fixtures/` : Contient `data-factories.ts` pour générer des données dynamiques (via Faker).
- `support/helpers/` : Utilitaires et objets de page (Page Objects).

## Bonnes Pratiques
1. **Sélecteurs résilients** : Utilisez `page.getByRole` ou `data-testid` plutôt que des classes CSS génériques.
2. **Isolation** : Chaque test doit pouvoir s'exécuter de façon indépendante.
3. **Factories** : Utilisez les data-factories pour simuler des données (ex: backend mock).
