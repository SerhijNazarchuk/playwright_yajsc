import { test as base, expect } from '@playwright/test';
import { App } from '../pages/App';

const USER_EMAIL = 'customer@practicesoftwaretesting.com';
const USER_PASSWORD = 'welcome01';
const USER_NAME = 'Jane Doe';

type MyFixtures = {
    app: App;
    loggedInApp: App;
};

export const test = base.extend<MyFixtures>({
    app: async ({ page }, use) => {
        const app = new App(page);
        await use(app);
    },

    loggedInApp: async ({ app }, use) => {
        await app.homePage.open();
        await app.homePage.header.clickSignIn();
        await app.loginPage.performLogin(USER_EMAIL, USER_PASSWORD);

        await expect(app.page).toHaveURL(/\/account$/);
        await expect(app.accountPage.header.navMenu).toHaveText(USER_NAME);

        await use(app);
    },
});

export { expect } from '@playwright/test';