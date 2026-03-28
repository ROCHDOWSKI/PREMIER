import { test, expect } from '@playwright/test';

test.describe('Facturation - Negative Flow', () => {
  test('Affiche une erreur quand l\'API échoue', async ({ page }) => {
    await page.route('/api/billing/suggest-cotation/', route => {
      route.fulfill({ status: 500 });
    });

    await page.goto('/');
    await page.getByRole('button', { name: /Patients/i }).click();

    const patientRow = page.locator('tbody tr').filter({ hasText: 'DOE' }).first();
    await expect(patientRow).toBeVisible({ timeout: 10000 });
    await patientRow.click();
    
    await expect(page.locator('h3', { hasText: 'Suite de Soins' })).toBeVisible();
    await page.getByRole('button', { name: 'Facturation' }).click();

    const suggestBtn = page.getByRole('button', { name: "Suggérer une cotation" });
    await suggestBtn.click();

    await expect(page.locator('text=Impossible de contacter l\'Agent Administratif')).toBeVisible();
  });
});
