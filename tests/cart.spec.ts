import { test, expect } from '../fixtures/fixtures';

const PRODUCT_NAME = 'Slip Joint Pliers';
const PRODUCT_PRICE = '9.17';
const ADDED_TO_CART_MESSAGE = 'Product added to shopping cart';
const ALERT_HIDE_TIMEOUT = 8000;

test('Verify user can add product to cart', async ({ app }) => {
    await app.homePage.open();
    await app.homePage.openProduct(PRODUCT_NAME);
    await expect(app.page).toHaveURL(/\/product\//);
    await expect(app.productPage.productName).toHaveText(PRODUCT_NAME);
    await expect(app.productPage.productPrice).toHaveText(PRODUCT_PRICE);

    await app.productPage.addToCart();
    await expect(app.productPage.alert).toBeVisible();
    await expect(app.productPage.alert).toContainText(ADDED_TO_CART_MESSAGE);
    await expect(app.productPage.alert).toBeHidden({ timeout: ALERT_HIDE_TIMEOUT });
    await expect(app.productPage.header.cartQuantity).toHaveText('1');

    await app.productPage.header.openCart();
    await expect(app.page).toHaveURL(/\/checkout$/);
    await expect(app.checkoutPage.productTitles).toHaveCount(1);
    await expect(app.checkoutPage.productTitles).toHaveText(PRODUCT_NAME);
    await expect(app.checkoutPage.proceedToCheckoutButton).toBeVisible();
});