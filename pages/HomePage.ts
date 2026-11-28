import { Page } from '@playwright/test';
import { HeaderFragment } from './fragments/HeaderFragment';

export class HomePage {
    page: Page;
    header: HeaderFragment;
    constructor(page: Page) {
        this.page = page;
        this.header = new HeaderFragment(page);
    }

    async open(): Promise<void> {
        await this.page.goto('/');
    }
}