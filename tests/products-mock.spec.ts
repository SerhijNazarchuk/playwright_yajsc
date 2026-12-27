import { test, expect } from '../fixtures/fixtures';

const PRODUCTS_URL = 'https://api.practicesoftwaretesting.com/products';
const PRODUCTS_COUNT = 20;

const MOCK_PRODUCTS = Array.from({ length: PRODUCTS_COUNT }, (_, index) => ({
    id: `MOCK${index + 1}`,
    name: `Mock product ${index + 1}`,
    price: index + 1,
    in_stock: true,
    product_image: { file_name: 'pliers01.avif' },
}));

test('Home page shows all 20 mocked products', async ({ app }) => {
    await app.page.route(PRODUCTS_URL, async (route) => {
        await route.fulfill({ json: { data: MOCK_PRODUCTS } });
    });

    await app.homePage.open();

    await expect(app.homePage.productNames).toHaveCount(PRODUCTS_COUNT);
    await expect(app.homePage.productNames).toHaveText(MOCK_PRODUCTS.map((product) => product.name));
});