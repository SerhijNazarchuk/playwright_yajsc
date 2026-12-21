import { test, expect } from '../fixtures/fixtures';

const PRODUCT_NAME = 'Combination Pliers';
const PRODUCT_PRICE = '14.15';

test('Verify user can view product details', async ({ app }) => {
    await app.homePage.open();
    await app.homePage.openProduct(PRODUCT_NAME);
    await expect(app.page).toHaveURL(/\/product\//);
    await expect(app.productPage.productName).toHaveText(PRODUCT_NAME);
    await expect(app.productPage.productPrice).toHaveText(PRODUCT_PRICE);
    await expect(app.productPage.addToCartButton).toBeVisible();
    await expect(app.productPage.addToFavouritesButton).toBeVisible();
});