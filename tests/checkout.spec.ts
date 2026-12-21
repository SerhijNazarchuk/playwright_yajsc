import { test, expect } from '../fixtures/fixtures';

const USER_NAME = 'Jane Doe';
const COUNTRY = 'Austria';
const POSTAL_CODE = '1010';
const HOUSE_NUMBER = '98';
const STATE = 'Vienna';
const CARD_NUMBER = '1111-1111-1111-1111';
const CVV = '111';
const CARD_HOLDER_NAME = 'Jane Doe';
const MONTHS_UNTIL_EXPIRATION = 3;
const PAYMENT_SUCCESS_TEXT = 'Payment was successful';

function getExpirationDate(monthsAhead: number): string {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() + monthsAhead);
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${month}/${date.getFullYear()}`;
}

test('Logged in user buys the first available product with a credit card', async ({ loggedInApp }) => {
    await loggedInApp.homePage.open();
    const productName = await loggedInApp.homePage.firstAvailableProductName.innerText();
    const productPrice = await loggedInApp.homePage.firstAvailableProductPrice.innerText();

    await loggedInApp.homePage.firstAvailableProduct.click();
    await loggedInApp.productPage.addToCart();
    await expect(loggedInApp.productPage.header.cartQuantity).toHaveText('1');

    await loggedInApp.productPage.header.openCart();
    await expect(loggedInApp.checkoutPage.productTitles).toHaveText([productName]);
    await expect(loggedInApp.checkoutPage.productPrices).toHaveText([productPrice]);
    await expect(loggedInApp.checkoutPage.cartTotal).toHaveText(productPrice);

    await loggedInApp.checkoutPage.proceedToCheckoutButton.click();
    await expect(loggedInApp.checkoutPage.loggedInMessage).toContainText(`Hello ${USER_NAME}`);

    await loggedInApp.checkoutPage.proceedToBillingButton.click();
    await loggedInApp.checkoutPage.fillBillingAddress(COUNTRY, POSTAL_CODE, HOUSE_NUMBER, STATE);
    await expect(loggedInApp.checkoutPage.proceedToPaymentButton).toBeEnabled();

    await loggedInApp.checkoutPage.proceedToPaymentButton.click();
    await loggedInApp.checkoutPage.payWithCreditCard(
        CARD_NUMBER,
        getExpirationDate(MONTHS_UNTIL_EXPIRATION),
        CVV,
        CARD_HOLDER_NAME,
    );
    await expect(loggedInApp.checkoutPage.paymentSuccessMessage).toHaveText(PAYMENT_SUCCESS_TEXT);
});