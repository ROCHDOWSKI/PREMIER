import { test, expect } from '@playwright/test';

test.describe('Story 1.3: Antécédents Médicaux E2E Journey (ATDD)', () => {
  test.beforeEach(async ({ page }) => {
    // Navigation vers le tableau de bord
    await page.goto('/');
    // Sélection du patient Jean DUPONT (donnée de test standard)
    await page.getByText('Jean DUPONT').click();
    // Vérifier qu'on est sur le dossier patient
    await expect(page.getByText('Consultation')).toBeVisible();
  });

  test.skip('[P0] TC-1.3-02: Affichage de la liste des antécédents', async ({ page }) => {
    // L'en-tête de section devrait être visible dans le volet dossier
    const sectionHeader = page.getByRole('heading', { name: 'Antécédents' });
    await expect(sectionHeader).toBeVisible();

    // Vérifier la présence d'un antécédent existant (injecté via fixture/mock)
    await expect(page.getByText('Hypertension')).toBeVisible();
    await expect(page.getByText('actif')).toBeVisible();
  });

  test.skip('[P0] TC-1.3-04: Ajout d\'un nouvel antécédent via le formulaire', async ({ page }) => {
    // Cliquer sur le bouton d'ajout
    const addBtn = page.getByRole('button', { name: 'Ajouter un antécédent' });
    await addBtn.click();

    // Remplir le formulaire (utilisant les labels shadcn/ui)
    await page.getByLabel('Libellé').fill('Asthme');
    // Sélection du statut (dropdown)
    await page.getByLabel('Statut').click();
    await page.getByRole('option', { name: 'active' }).click();

    // Enregistrer
    await page.getByRole('button', { name: 'Enregistrer' }).click();

    // Vérifier le message de succès et la mise à jour de la liste
    await expect(page.getByText('Antécédent ajouté avec succès')).toBeVisible();
    await expect(page.getByText('Asthme')).toBeVisible();
    await expect(page.getByText('actif')).toBeVisible();
  });

  test.skip('[P1] TC-1.3-08: Clôture d\'un antécédent (Passage à résolu)', async ({ page }) => {
    // Trouver la ligne Hypertension et cliquer sur le menu d'action/bouton résolution
    const row = page.locator('tr').filter({ hasText: 'Hypertension' });
    await row.getByRole('button', { name: 'Marquer comme résolu' }).click();

    // Vérifier que le badge change de statut
    await expect(row.getByText('résolu')).toBeVisible();
  });
});
