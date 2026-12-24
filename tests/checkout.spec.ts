import { test, expect } from '../fixtures/fixtures';
import { BillingAddress, CreditCard } from '../pages/CheckoutPage';

const USER_NAME = 'Jane Doe';
const MONTHS_UNTIL_EXPIRATION = 3;
const PAYMENT_SUCCESS_TEXT = 'Payment was successful';

const BILLING_ADDRESS: BillingAddress = {
    country: 'Austria',
    postalCode: '1010',
    houseNumber: '98',
    state: 'Vienna',
};

const CREDIT_CARD: CreditCard = {
    cardNumber: '1111-1111-1111-1111',
    expirationDate: getExpirationDate(MONTHS_UNTIL_EXPIRATION),
    cvv: '111',
    cardHolderName: 'Jane Doe',
};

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
    await loggedInApp.checkoutPage.fillBillingAddress(BILLING_ADDRESS);
    await expect(loggedInApp.checkoutPage.proceedToPaymentButton).toBeEnabled();

    await loggedInApp.checkoutPage.proceedToPaymentButton.click();
    await loggedInApp.checkoutPage.payWithCreditCard(CREDIT_CARD);
    await expect(loggedInApp.checkoutPage.paymentSuccessMessage).toHaveText(PAYMENT_SUCCESS_TEXT);
});