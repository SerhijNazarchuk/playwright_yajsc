import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';

const PRODUCT_NAME = 'Combination Pliers';
const PRODUCT_PRICE = '14.15';

test('Verify user can view product details', async ({ page }) => {

    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);

    await homePage.open();
    await homePage.openProduct(PRODUCT_NAME);
    await expect(page).toHaveURL(/\/product\//);
    await expect(productPage.productName).toHaveText(PRODUCT_NAME);
    await expect(productPage.productPrice).toHaveText(PRODUCT_PRICE);
    await expect(productPage.addToCartButton).toBeVisible();
    await expect(productPage.addToFavouritesButton).toBeVisible();

});