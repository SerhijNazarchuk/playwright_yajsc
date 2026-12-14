import { Locator, Page } from '@playwright/test';
import { HeaderFragment } from './fragments/HeaderFragment';

export class HomePage {
    page: Page;
    header: HeaderFragment;
    productNames: Locator;
    sortDropdown: Locator;
    sortingCompleted: Locator;
    productPrices: Locator;
    filterCompleted: Locator;

    constructor(page: Page) {
        this.page = page;
        this.header = new HeaderFragment(page);
        this.productNames = this.page.getByTestId('product-name');
        this.sortDropdown = this.page.getByTestId('sort');
        this.sortingCompleted = this.page.getByTestId('sorting_completed');
        this.productPrices = this.page.getByTestId('product-price');
        this.filterCompleted = this.page.getByTestId('filter_completed');
    }

    async open(): Promise<void> {
        await this.page.goto('/');
    }

    async openProduct(name: string): Promise<void> {
        await this.productNames.filter({ hasText: name }).click();
    }

    async sortBy(option: string): Promise<void> {
        await this.sortDropdown.selectOption({ label: option });
    }

    async getProductNames(): Promise<string[]> {
        return await this.productNames.allTextContents();
    }

    async getProductPrices(): Promise<string[]> {
        return await this.productPrices.allTextContents();
    }

    async filterByCategory(category: string): Promise<void> {
        await this.page.getByLabel(category, { exact: true }).check();
    }
}