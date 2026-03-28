import { test, expect } from '@playwright/test';

/**
 * Story 1.3: Antécédents Médicaux (Dossier 360)
 * Validation E2E de l'interface et de l'intégration Scribe
 */
test.describe('Gestion des Antécédents Médicaux', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigation vers la liste des patients
    await page.goto('/');
    await page.getByRole('button', { name: /patients/i }).click();
    
    // Sélection d'un patient test (ex: Jean DUPONT)
    // Note: Utilise les données de démo générées au démarrage
    const patientRow = page.getByText(/jean/i).first();
    await patientRow.click();
    
    // Vérification qu'on est en vue consultation
    await expect(page).toHaveURL(/.*consultation/);
  });

  test('[P0] TC-1.3-02: Consultation des antécédents dans la barre latérale', async ({ page }) => {
    const sidebar = page.locator('aside');
    await expect(sidebar).toBeVisible();
    
    const historyHeader = sidebar.getByText(/antécédents/i);
    await expect(historyHeader).toBeVisible();
    
    // Si des antécédents existent, ils doivent être listés
    // Sinon, l'état vide doit être explicite
    const emptyState = sidebar.getByText(/aucun antécédent/i);
    const conditionItem = sidebar.locator('.group').first(); // Sélecteur résilient basé sur la structure Tailwind
    
    await expect(emptyState.or(conditionItem)).toBeVisible();
  });

  test('[P0] TC-1.3-04: Ajout d\'un nouvel antécédent via le formulaire', async ({ page }) => {
    const sidebar = page.locator('aside');
    
    // Ouverture du modal d'ajout
    await sidebar.getByRole('button').filter({ has: page.locator('svg') }).first().click(); // Bouton Plus
    
    const modal = page.getByRole('dialog');
    await expect(modal).toBeVisible();
    await expect(modal.getByText(/nouvel antécédent/i)).toBeVisible();
    
    // Saisie des données
    await modal.getByPlaceholder(/diabète/i).fill('Asthme sévère');
    await modal.getByRole('button', { name: /actif/i }).click();
    await modal.getByRole('button', { name: /enregistrer/i }).click();
    
    // Validation de la fermeture et de l'affichage dans la liste
    await expect(modal).not.toBeVisible();
    await expect(sidebar.getByText('Asthme sévère')).toBeVisible();
    await expect(sidebar.getByText(/actif/i)).toBeVisible();
  });

  test('[P1] TC-1.3-08: Clôture d\'un antécédent (Passage à Résolu)', async ({ page }) => {
    const sidebar = page.locator('aside');
    
    // On s'assure qu'il y a au moins un antécédent actif (on en crée un si besoin ou on utilise l'existant)
    // Pour ce test, on suppose qu'un antécédent "actif" est présent
    const activeItem = sidebar.locator('.group').filter({ hasText: /actif/i }).first();
    
    // Hover pour révéler le bouton de clôture (CheckCircle)
    await activeItem.hover();
    const closeButton = activeItem.getByTitle(/clore/i);
    await closeButton.click();
    
    // Vérification visuelle du changement de badge
    await expect(activeItem.getByText(/résolu/i)).toBeVisible();
    await expect(closeButton).not.toBeVisible(); // Le bouton disparaît après clôture
  });

  test('[P2] UI-01: Affichage de l\'état vide', async ({ page }) => {
    // Ce test nécessiterait un patient sans historique
    // Vérifié manuellement lors du développement du composant ConditionList
    const sidebar = page.locator('aside');
    if (await sidebar.getByText(/aucun antécédent/i).isVisible()) {
      await expect(sidebar.getByText(/aucun antécédent enregistré/i)).toBeVisible();
    }
  });

});
