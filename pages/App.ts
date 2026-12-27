import { Page } from '@playwright/test';
import { HomePage } from './HomePage';
import { LoginPage } from './LoginPage';
import { AccountPage } from './AccountPage';
import { ProductPage } from './ProductPage';
import { CheckoutPage } from './CheckoutPage';

export class App {
    page: Page;
    homePage: HomePage;
    loginPage: LoginPage;
    accountPage: AccountPage;
    productPage: ProductPage;
    checkoutPage: CheckoutPage;

    constructor(page: Page) {
        this.page = page;
        this.homePage = new HomePage(page);
        this.loginPage = new LoginPage(page);
        this.accountPage = new AccountPage(page);
        this.productPage = new ProductPage(page);
        this.checkoutPage = new CheckoutPage(page);
    }
}