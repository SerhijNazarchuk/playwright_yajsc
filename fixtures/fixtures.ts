import { test as base, expect } from '@playwright/test';
import { App } from '../pages/App';

const USER_EMAIL = 'customer@practicesoftwaretesting.com';
const USER_PASSWORD = 'welcome01';
const USER_NAME = 'Jane Doe';
const API_URL = 'https://api.practicesoftwaretesting.com';
const TOKEN_KEY = 'auth-token';

type MyFixtures = {
    app: App;
    loggedInApp: App;
};

export const test = base.extend<MyFixtures>({
    app: async ({ page }, use) => {
        const app = new App(page);
        await use(app);
    },

     loggedInApp: async ({ app, request }, use) => {
        const response = await request.post(`${API_URL}/users/login`, {
            data: { email: USER_EMAIL, password: USER_PASSWORD },
        });
        expect(response.status()).toBe(200);
        const { access_token: token } = await response.json();

        await app.homePage.open();
        await app.page.evaluate(([key, value]) => localStorage.setItem(key, value), [TOKEN_KEY, token]);
        await app.page.reload();
        await expect(app.homePage.header.navMenu).toHaveText(USER_NAME);

        await use(app);
    },
});

export { expect } from '@playwright/test';