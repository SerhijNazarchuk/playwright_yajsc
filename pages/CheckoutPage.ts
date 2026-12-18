import { Locator, Page } from '@playwright/test';
import { HeaderFragment } from './fragments/HeaderFragment';

export class CheckoutPage {
    page: Page;
    header: HeaderFragment;
    productTitles: Locator;
    proceedToCheckoutButton: Locator;
    constructor(page: Page) {
        this.page = page;
        this.header = new HeaderFragment(page);
        this.productTitles = this.page.getByTestId('product-title');
        this.proceedToCheckoutButton = this.page.getByTestId('proceed-1');
    }
}