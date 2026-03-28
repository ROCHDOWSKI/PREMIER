import { test, expect } from '@playwright/test';
import { DataFactories } from '../support/fixtures/data-factories';

test.describe("Facturation - Déduction Intelligente de la Cotation (ATDD)", () => {
  const patientId = 'billing-patient';
  const encounterId = 'billing-encounter';

  test.beforeEach(async ({ page }) => {
    // Mock Encounter and Patient GET requests
    await page.route('**/api/fhir/Encounter*', async (route) => {
      await route.fulfill({
        status: 200,
        json: [DataFactories.createEncounter({ id: encounterId, status: 'finished', patient: patientId })]
      });
    });

    await page.route('**/api/fhir/Patient*', async (route) => {
      await route.fulfill({
        status: 200,
        json: DataFactories.createPatient({ id: patientId })
      });
    });

    // Failing test assumption: This endpoint should be mocked later, 
    // but right now we expect the UI to trigger it and display the result.
    await page.route('**/api/billing/suggest-cotation/', async (route) => {
      await route.fulfill({
        status: 200,
        json: {
          suggestions: [
            { code: 'CS', justification: 'Consultation Standard (déduite depuis examen clinique simple)' }
          ]
        }
      });
    });

    // Instead of hard-routing, we start at dashboard and click through
    await page.goto('/');
    
    // We assume the Dashboard shows the finished encounter, but to bypass queue click,
    // let's just click 'Patients' navigation and select the patient, then click Facturation tab.
    await page.getByRole('button', { name: /Patients/i }).click();

    // Select the patient in the list
    const patientRow = page.locator('tbody tr').filter({ hasText: 'DOE' }).first();
    await expect(patientRow).toBeVisible({ timeout: 10000 });
    await patientRow.click(); // Enters consultation view

    // Verify consultation view is open then switch tab
    await expect(page.locator('h3', { hasText: 'Suite de Soins' })).toBeVisible();
    await page.getByRole('button', { name: 'Facturation' }).click();
  });

  test("[4.1] L'onglet Facturation propose une cotation CS avec justification", async ({ page }) => {
    // Click on "Obtenir suggestions de cotation"
    const suggestBtn = page.getByRole('button', { name: "Suggérer une cotation" });
    await expect(suggestBtn).toBeVisible();
    await suggestBtn.click();

    // Verify the mock response is displayed in the UI
    const suggestionCard = page.locator('.cotation-suggestion-card').first();
    await expect(suggestionCard).toBeVisible({ timeout: 5000 });
    await expect(suggestionCard).toContainText("CS");
    await expect(suggestionCard).toContainText("Consultation Standard");
  });
});
