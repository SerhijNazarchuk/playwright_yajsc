import { Locator, Page } from '@playwright/test';

export class HeaderFragment {
  page: Page;
  signInLink: Locator;
  navMenu: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signInLink = this.page.getByTestId('nav-sign-in');
    this.navMenu = this.page.getByTestId('nav-menu');
  }

  async clickSignIn(): Promise<void> {
    await this.signInLink.click();
  }
}
