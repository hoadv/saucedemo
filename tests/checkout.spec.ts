import { test, expect } from '../fixtures/auth';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { PRODUCTS, CHECKOUT_INFO, ERROR_MESSAGES } from '../test-data/users';

test.describe('CheckoutPage', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ loggedInPage }) => {
    inventoryPage = new InventoryPage(loggedInPage);
    cartPage = new CartPage(loggedInPage);
    checkoutPage = new CheckoutPage(loggedInPage);

    // Common setup: add one item and reach checkout step 1
    await inventoryPage.addToCartBySlug(PRODUCTS.backpack.slug);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
  });

  test('standard_user completes checkout and sees order confirmation', async ({ loggedInPage }) => {
    await checkoutPage.fillShippingInfo(
      CHECKOUT_INFO.valid.firstName,
      CHECKOUT_INFO.valid.lastName,
      CHECKOUT_INFO.valid.postalCode,
    );

    // Step 2: verify totals for Sauce Labs Backpack ($29.99)
    await expect(checkoutPage.subtotalLabel).toHaveText('Item total: $29.99');
    await expect(checkoutPage.taxLabel).toHaveText('Tax: $2.40');
    await expect(checkoutPage.totalLabel).toHaveText('Total: $32.39');

    await checkoutPage.finishCheckout();

    // Step 3: confirmation
    await expect(checkoutPage.confirmationHeader).toHaveText('Thank you for your order!');
    await expect(loggedInPage).toHaveURL(/checkout-complete\.html/);
  });

  test('submitting empty shipping form shows first name required error', async () => {
    await checkoutPage.submitWithoutFillingInfo();
    await expect(checkoutPage.errorMessage).toContainText(
      ERROR_MESSAGES.checkout.firstNameRequired,
    );
  });

  test('submitting with only first name shows last name required error', async () => {
    await checkoutPage.fillShippingInfo(CHECKOUT_INFO.valid.firstName, '', '');
    await expect(checkoutPage.errorMessage).toContainText(
      ERROR_MESSAGES.checkout.lastNameRequired,
    );
  });

  test('submitting without postal code shows postal code required error', async () => {
    await checkoutPage.fillShippingInfo(
      CHECKOUT_INFO.valid.firstName,
      CHECKOUT_INFO.valid.lastName,
      '',
    );
    await expect(checkoutPage.errorMessage).toContainText(
      ERROR_MESSAGES.checkout.postalCodeRequired,
    );
  });

  test('cancel on step 1 returns to the cart page', async ({ loggedInPage }) => {
    await checkoutPage.cancelButton.click();
    await expect(loggedInPage).toHaveURL(/cart\.html/);
  });

  test('cancel on step 2 returns to the inventory page', async ({ loggedInPage }) => {
    await checkoutPage.fillShippingInfo(
      CHECKOUT_INFO.valid.firstName,
      CHECKOUT_INFO.valid.lastName,
      CHECKOUT_INFO.valid.postalCode,
    );
    // Now on step 2
    await checkoutPage.cancelButton.click();
    await expect(loggedInPage).toHaveURL(/inventory\.html/);
  });

  test('cart is empty after completing checkout', async ({ loggedInPage }) => {
    await checkoutPage.fillShippingInfo(
      CHECKOUT_INFO.valid.firstName,
      CHECKOUT_INFO.valid.lastName,
      CHECKOUT_INFO.valid.postalCode,
    );
    await checkoutPage.finishCheckout();
    await checkoutPage.backHomeButton.click();
    const inventoryPage2 = new InventoryPage(loggedInPage);
    await expect(inventoryPage2.cartBadge).not.toBeVisible();
  });
});
