import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CheckoutPage } from '../pages/CheckoutPage';

const PRODUCT_NAME = 'Slip Joint Pliers';
const PRODUCT_PRICE = '9.17';
const ADDED_TO_CART_MESSAGE = 'Product added to shopping cart';
const ALERT_HIDE_TIMEOUT = 8000;

test('Verify user can add product to cart', async ({ page }) => {
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);
    const checkoutPage = new CheckoutPage(page);

    await homePage.open();
    await homePage.openProduct(PRODUCT_NAME);
    await expect(page).toHaveURL(/\/product\//);
    await expect(productPage.productName).toHaveText(PRODUCT_NAME);
    await expect(productPage.productPrice).toHaveText(PRODUCT_PRICE);

    await productPage.addToCart();
    await expect(productPage.alert).toBeVisible();
    await expect(productPage.alert).toContainText(ADDED_TO_CART_MESSAGE);
    await expect(productPage.alert).toBeHidden({ timeout: ALERT_HIDE_TIMEOUT });
    await expect(productPage.header.cartQuantity).toHaveText('1');

    await productPage.header.openCart();
    await expect(page).toHaveURL(/\/checkout$/);
    await expect(checkoutPage.productTitles).toHaveCount(1);
    await expect(checkoutPage.productTitles).toHaveText(PRODUCT_NAME);
    await expect(checkoutPage.proceedToCheckoutButton).toBeVisible();
});