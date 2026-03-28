import { test, expect } from '@playwright/test';

test.describe('Patient Registration Workflow', () => {
  test('[P0] Full Registration Journey: Modal -> Create -> Verify in List', async ({ page }) => {
    // 1. Navigate to Patient Base
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Base Patients' })).toBeVisible();

    // 2. Open "Nouveau Patient" Modal
    await page.getByRole('button', { name: 'Nouveau Patient' }).click();
    await expect(page.getByRole('heading', { name: 'Enregistrer un Nouveau Patient' })).toBeVisible();

    // 3. Fill Form
    await page.getByRole('textbox', { name: 'Prénom' }).fill('Jean');
    await page.getByRole('textbox', { name: 'Nom' }).fill('DEMO');
    // Using generic date input locator or label
    await page.locator('input[type="date"]').fill('1990-05-15');
    await page.getByRole('button', { name: 'Homme' }).click();

    // 4. Intercept API call before submission to ensure test predictability
    await page.route('**/api/fhir/patients/', async route => {
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({
          id: 'mock-uuid-123',
          resourceType: 'Patient',
          active: true,
          name: [{ family: 'DEMO', given: ['Jean'] }],
          gender: 'male',
          birthDate: '1990-05-15'
        })
      });
    });

    // 5. Submit
    await page.getByRole('button', { name: 'Valider le dossier' }).click();

    // 6. Verify success and modal closure
    await expect(page.getByRole('heading', { name: 'Enregistrer un Nouveau Patient' })).not.toBeVisible();

    // 7. Verify patient appears in list
    await expect(page.getByText('Jean DEMO')).toBeVisible();
  });

  test('[P2] Form validation: should require mandatory fields', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Nouveau Patient' }).click();
    
    // Attempt to submit empty form
    const submitBtn = page.getByRole('button', { name: 'Valider le dossier' });
    await submitBtn.click();

    // Check for native validation (required attribute)
    const firstNameInput = page.getByRole('textbox', { name: 'Prénom' });
    const isInvalid = await firstNameInput.evaluate((el: HTMLInputElement) => !el.checkValidity());
    expect(isInvalid).toBeTruthy();
  });
});
