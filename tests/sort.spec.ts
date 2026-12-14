import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

const toPrice = (text: string): number => parseFloat(text.replace('$', ''));

const SORT_BY_NAME = [
    { option: 'Name (A - Z)', compare: (a: string, b: string) => a.localeCompare(b) },
    { option: 'Name (Z - A)', compare: (a: string, b: string) => b.localeCompare(a) },
];

const SORT_BY_PRICE = [
    { option: 'Price (High - Low)', compare: (a: string, b: string) => toPrice(b) - toPrice(a) },
    { option: 'Price (Low - High)', compare: (a: string, b: string) => toPrice(a) - toPrice(b) },
];

for (const { option, compare } of SORT_BY_NAME) {
    test(`Verify user can sort products by name: ${option}`, async ({ page }) => {
        const homePage = new HomePage(page);

        await homePage.open();
        await homePage.sortBy(option);
        await expect(homePage.sortingCompleted).toBeVisible();

        const actualNames = await homePage.getProductNames();
        const expectedNames = [...actualNames].sort(compare);

        await expect(homePage.productNames).toHaveText(expectedNames);
    });
}

for (const { option, compare } of SORT_BY_PRICE) {
    test(`Verify user can sort products by price: ${option}`, async ({ page }) => {
        const homePage = new HomePage(page);

        await homePage.open();
        await homePage.sortBy(option);
        await expect(homePage.sortingCompleted).toBeVisible();

        const actualPrices = await homePage.getProductPrices();
        const expectedPrices = [...actualPrices].sort(compare);

        await expect(homePage.productPrices).toHaveText(expectedPrices);
    });
}