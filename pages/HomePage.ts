import { Locator, Page } from '@playwright/test';
import { HeaderFragment } from './fragments/HeaderFragment';

export class HomePage {
    page: Page;
    header: HeaderFragment;
    productNames: Locator;

    constructor(page: Page) {
        this.page = page;
        this.header = new HeaderFragment(page);
        this.productNames = this.page.locator('[data-test="product-name"]');
    }

    async open(): Promise<void> {
        await this.page.goto('/');
    }

    async openProduct(name: string): Promise<void> {
        await this.productNames.filter({ hasText: name }).click();
    }
}