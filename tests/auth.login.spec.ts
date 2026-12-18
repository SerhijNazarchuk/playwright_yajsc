import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { AccountPage } from '../pages/AccountPage';

const USER_EMAIL = 'customer@practicesoftwaretesting.com';
const USER_PASSWORD = 'welcome01';
const USER_NAME = 'Jane Doe';
const AUTH_FILE = 'playwright/.auth/customer.json';

test('Login via UI and save session', async ({ page }) => {
  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const accountPage = new AccountPage(page);

  await homePage.open();
  await homePage.header.clickSignIn();
  await loginPage.performLogin(USER_EMAIL, USER_PASSWORD);

    await expect(page).toHaveURL(/\/account/);
  await expect(accountPage.header.navMenu).toHaveText(USER_NAME);

  await page.context().storageState({ path: AUTH_FILE });
});
