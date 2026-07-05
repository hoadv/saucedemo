import { test, expect } from '../fixtures/auth';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { PRODUCTS } from '../test-data/users';

test.describe('CartPage', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ loggedInPage }) => {
    inventoryPage = new InventoryPage(loggedInPage);
    cartPage = new CartPage(loggedInPage);
  });

  test('added item appears in the cart with correct name', async () => {
    await inventoryPage.addToCartBySlug(PRODUCTS.backpack.slug);
    await inventoryPage.goToCart();
    const itemNames = await cartPage.getItemNames();
    expect(itemNames).toContain(PRODUCTS.backpack.name);
  });

  test('cart shows correct item count after adding two products', async () => {
    await inventoryPage.addToCartBySlug(PRODUCTS.backpack.slug);
    await inventoryPage.addToCartBySlug(PRODUCTS.bikeLight.slug);
    await inventoryPage.goToCart();
    expect(await cartPage.getItemCount()).toBe(2);
  });

  test('removing an item from the cart leaves the cart empty', async () => {
    await inventoryPage.addToCartBySlug(PRODUCTS.backpack.slug);
    await inventoryPage.goToCart();
    await cartPage.removeItemBySlug(PRODUCTS.backpack.slug);
    expect(await cartPage.getItemCount()).toBe(0);
  });

  test('continue shopping returns to the inventory page', async ({ loggedInPage }) => {
    await inventoryPage.goToCart();
    await cartPage.continueShopping();
    await expect(loggedInPage).toHaveURL(/inventory\.html/);
  });

  test('checkout button navigates to checkout step 1', async ({ loggedInPage }) => {
    await inventoryPage.addToCartBySlug(PRODUCTS.backpack.slug);
    await inventoryPage.goToCart();
    await cartPage.proceedToCheckout();
    await expect(loggedInPage).toHaveURL(/checkout-step-one\.html/);
  });
});
