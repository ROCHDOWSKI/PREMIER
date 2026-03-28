import { test, expect } from '@playwright/test';

test.describe('Dashboard Sample Test', () => {
  test('should load the dashboard queue', async ({ page }) => {
    await page.goto('/queue');
    
    // Attendre que le titre de la file d'attente s'affiche
    await expect(page.locator('h1')).toContainText("File d'Attente", { timeout: 10000 });
  });
});
