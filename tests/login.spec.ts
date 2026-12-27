import { test, expect } from '../fixtures/fixtures';

const USER_EMAIL = 'customer@practicesoftwaretesting.com';
const USER_PASSWORD = 'welcome01';
const USER_NAME = 'Jane Doe';

test('Verify login with valid credentials', async ({ app }) => {
    await app.homePage.open();
    await app.homePage.header.clickSignIn();
    await app.loginPage.performLogin(USER_EMAIL, USER_PASSWORD);
    await expect(app.page).toHaveURL(/\/account$/);
    await expect(app.accountPage.pageTitle).toHaveText('My account');
    await expect(app.accountPage.header.navMenu).toHaveText(USER_NAME);
});