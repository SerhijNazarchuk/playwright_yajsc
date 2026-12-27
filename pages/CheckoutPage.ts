import { Locator, Page } from '@playwright/test';
import { HeaderFragment } from './fragments/HeaderFragment';

export interface BillingAddress {
    country: string;
    postalCode: string;
    houseNumber: string;
    state: string;
}

export interface CreditCard {
    cardNumber: string;
    expirationDate: string;
    cvv: string;
    cardHolderName: string;
}

export class CheckoutPage {
    page: Page;
    header: HeaderFragment;
    // Step 1: Cart
    productTitles: Locator;
    productPrices: Locator;
    cartTotal: Locator;
    proceedToCheckoutButton: Locator;
    // Step 2: Sign in
    loggedInMessage: Locator;
    proceedToBillingButton: Locator;
    // Step 3: Billing Address
    countrySelect: Locator;
    postalCodeField: Locator;
    houseNumberField: Locator;
    stateField: Locator;
    proceedToPaymentButton: Locator;
    // Step 4: Payment
    paymentMethodSelect: Locator;
    cardNumberField: Locator;
    expirationDateField: Locator;
    cvvField: Locator;
    cardHolderNameField: Locator;
    finishButton: Locator;
    paymentSuccessMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.header = new HeaderFragment(page);
        this.productTitles = this.page.getByTestId('product-title');
        this.productPrices = this.page.getByTestId('product-price');
        this.cartTotal = this.page.getByTestId('cart-total');
        this.proceedToCheckoutButton = this.page.getByTestId('proceed-1');
        this.loggedInMessage = this.page.getByText('you are already logged in');
        this.proceedToBillingButton = this.page.getByTestId('proceed-2');
        this.countrySelect = this.page.getByTestId('country');
        this.postalCodeField = this.page.getByTestId('postal_code');
        this.houseNumberField = this.page.getByTestId('house_number');
        this.stateField = this.page.getByTestId('state');
        this.proceedToPaymentButton = this.page.getByTestId('proceed-3');
        this.paymentMethodSelect = this.page.getByTestId('payment-method');
        this.cardNumberField = this.page.getByTestId('credit_card_number');
        this.expirationDateField = this.page.getByTestId('expiration_date');
        this.cvvField = this.page.getByTestId('cvv');
        this.cardHolderNameField = this.page.getByTestId('card_holder_name');
        this.finishButton = this.page.getByTestId('finish');
        this.paymentSuccessMessage = this.page.getByTestId('payment-success-message');
    }

    async fillBillingAddress(billingAddress: BillingAddress): Promise<void> {
        await this.countrySelect.selectOption({ label: billingAddress.country });
        await this.postalCodeField.fill(billingAddress.postalCode);
        await this.houseNumberField.fill(billingAddress.houseNumber);
        await this.stateField.fill(billingAddress.state);
    }

    async payWithCreditCard(creditCard: CreditCard): Promise<void> {
        await this.paymentMethodSelect.selectOption({ label: 'Credit Card' });
        await this.cardNumberField.fill(creditCard.cardNumber);
        await this.expirationDateField.fill(creditCard.expirationDate);
        await this.cvvField.fill(creditCard.cvv);
        await this.cardHolderNameField.fill(creditCard.cardHolderName);
        await this.finishButton.click();
    }
}