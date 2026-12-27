import { test, expect } from '../fixtures/fixtures';
import { PowerTools } from '../test-data/categories';

test('Verify user can filter products by category', async ({ app }) => {
    await app.homePage.open();
    await app.homePage.filterByCategory(PowerTools.SANDER);
    await expect(app.homePage.filterCompleted).toBeVisible();

    await expect(app.homePage.productNames).not.toHaveCount(0);
    for (const productName of await app.homePage.productNames.all()) {
        await expect(productName).toContainText(PowerTools.SANDER);
    }
});