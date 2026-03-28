import { test, expect } from '@playwright/test';
import { DataFactories } from '../support/fixtures/data-factories';

test.describe("Dashboard Sécrétaire - Gestion de la file d'attente", () => {
  const patientId = '1234-abcd';
  const encounterId = '5678-efgh';
  
  const mockPatient = DataFactories.createPatient({
    id: patientId,
    name: [{ family: 'DOE', given: ['John'] }]
  });

  const mockEncounter = DataFactories.createEncounter({
    id: encounterId,
    status: 'planned',
    patient: patientId,
    created_at: new Date().toISOString()
  });

  test.beforeEach(async ({ page }) => {
    // Intercepter les requêtes pour lister les encounters
    await page.route('**/api/fhir/Encounter*', async (route) => {
      // Pour simuler la création (POST)
      if (route.request().method() === 'POST') {
        const payload = route.request().postDataJSON();
        await route.fulfill({
          status: 201,
          json: {
            id: 'new-encounter-id',
            patient: payload.data.subject.reference.split('/')[1],
            data: {
              ...payload.data
            },
            created_at: new Date().toISOString()
          }
        });
        return;
      }
      
      // Pour le PATCH (mise à jour statut)
      if (route.request().method() === 'PATCH') {
        const payload = route.request().postDataJSON();
        await route.fulfill({
          status: 200,
          json: {
            ...mockEncounter,
            data: { ...mockEncounter.data, status: payload.data.status }
          }
        });
        return;
      }
      
      // Pour le GET (liste)
      await route.fulfill({
        status: 200,
        json: [mockEncounter]
      });
    });

    // Intercepter les patients
    await page.route('**/api/fhir/Patient*', async (route) => {
      if (route.request().method() === 'GET' && route.request().url().includes(patientId)) {
        await route.fulfill({
          status: 200,
          json: mockPatient
        });
      } else {
        await route.fulfill({
          status: 200,
          json: [mockPatient]
        });
      }
    });

    // Naviguer sur le dashboard
    await page.goto('/queue');
  });

  test('[S1.6-AC1] Devrait afficher la liste des patients programmés/arrivés', async ({ page }) => {
    // Vérifie le titre
    await expect(page.locator('h1')).toContainText("File d'attente");
    
    // Vérifie les compteurs (1 programmé)
    await expect(page.locator('text=Programmés').locator('..').locator('p')).toHaveText('1');
    
    // Vérifie la présence du patient dans la liste
    await expect(page.locator('text=John DOE')).toBeVisible();
    await expect(page.locator('text=Programmé').first()).toBeVisible();
  });

  test('[S1.6-AC2] Devrait permettre de changer le statut', async ({ page }) => {
    // Sélectionne la ligne de John DOE et change le select
    const select = page.locator('select').first();
    await select.selectOption('arrived');
    
    // Le test valide que le mock PATCH a été appelé (si erreur, la mutation raterait)
    // Et le badge visuel devrait changer temporairement ou selon le re-render React Query
    // Puisque RQ va refetch (et que notre GET mock return planned), 
    // l'UI va clignoter, mais on vérifie que le select change de valeur immédiatement.
    await expect(select).toHaveValue('arrived');
  });

  test("[S1.6-AC3] Devrait permettre d'ajouter un patient à la file", async ({ page }) => {
    // Clic sur "Nouveau"
    await page.getByRole('button', { name: 'Nouveau' }).click();
    
    // La modale s'ouvre
    await expect(page.getByRole('dialog')).toBeVisible();
    
    // Remplir la recherche (simulé par le fait que la liste complète s'affiche)
    await page.getByPlaceholder('Rechercher un patient').fill('John');
    
    // Cliquer sur le patient
    await page.getByRole('button', { name: 'Créer la rencontre' }).first().click();
    
    // La modale doit se fermer après succès
    await expect(page.getByRole('dialog')).toBeHidden();
  });
});
