import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { PowerTools } from '../test-data/categories';

test('Verify user can filter products by category', async ({ page }) => {
    const homePage = new HomePage(page);

    await homePage.open();
    await homePage.filterByCategory(PowerTools.SANDER);
    await expect(homePage.filterCompleted).toBeVisible();

    await expect(homePage.productNames).not.toHaveCount(0);
    for (const productName of await homePage.productNames.all()) {
        await expect(productName).toContainText(PowerTools.SANDER);
    }
});