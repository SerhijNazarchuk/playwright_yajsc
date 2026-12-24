import { test, expect } from '../fixtures/fixtures';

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
    test(`Verify user can sort products by name: ${option}`, async ({ app }) => {
        await app.homePage.open();
        await app.homePage.sortBy(option);
        await expect(app.homePage.sortingCompleted).toBeVisible();

        const actualNames = await app.homePage.getProductNames();
        const expectedNames = [...actualNames].sort(compare);

        await expect(app.homePage.productNames).toHaveText(expectedNames);
    });
}

for (const { option, compare } of SORT_BY_PRICE) {
    test(`Verify user can sort products by price: ${option}`, async ({ app }) => {
        await app.homePage.open();
        await app.homePage.sortBy(option);
        await expect(app.homePage.sortingCompleted).toBeVisible();

        const actualPrices = await app.homePage.getProductPrices();
        const expectedPrices = [...actualPrices].sort(compare);

        await expect(app.homePage.productPrices).toHaveText(expectedPrices);
    });
}