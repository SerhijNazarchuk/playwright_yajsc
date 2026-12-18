import { Locator, Page } from '@playwright/test';

export class HeaderFragment {
  page: Page;
  signInLink: Locator;
  navMenu: Locator;
  cartLink: Locator;
  cartQuantity: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signInLink = this.page.getByTestId('nav-sign-in');
    this.navMenu = this.page.getByTestId('nav-menu');
    this.cartLink = this.page.getByTestId('nav-cart');
    this.cartQuantity = this.page.getByTestId('cart-quantity');
  }

  async clickSignIn(): Promise<void> {
    await this.signInLink.click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
