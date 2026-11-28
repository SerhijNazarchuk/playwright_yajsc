import { Locator, Page } from '@playwright/test';
import { HeaderFragment } from './fragments/HeaderFragment';

export class ProductPage {
    page: Page;
    header: HeaderFragment;
    productName: Locator;
    productPrice: Locator;
    addToCartButton: Locator;
    addToFavouritesButton: Locator;
    constructor(page: Page) {
        this.page = page;
        this.header = new HeaderFragment(page);
        this.productName = this.page.locator('[data-test="product-name"]');
        this.productPrice = this.page.locator('[data-test="unit-price"]');
        this.addToCartButton = this.page.locator('[data-test="add-to-cart"]');
        this.addToFavouritesButton = this.page.locator('[data-test="add-to-favorites"]');
    }
}
