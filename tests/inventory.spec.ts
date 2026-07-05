import { test, expect } from '../fixtures/auth';
import { InventoryPage } from '../pages/InventoryPage';
import { PRODUCTS } from '../test-data/users';

test.describe('InventoryPage', () => {
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ loggedInPage }) => {
    inventoryPage = new InventoryPage(loggedInPage);
  });

  test('inventory page shows 6 products', async () => {
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

  test('sort by Name A-Z shows Sauce Labs Backpack first', async () => {
    await inventoryPage.sortBy('az');
    const firstName = await inventoryPage.getFirstItemName();
    expect(firstName).toBe(PRODUCTS.backpack.name);
  });

  test('sort by Name Z-A shows Test.allTheThings() T-Shirt first', async () => {
    await inventoryPage.sortBy('za');
    const firstName = await inventoryPage.getFirstItemName();
    expect(firstName).toBe(PRODUCTS.redTShirt.name);
  });

  test('sort by Price low-to-high shows Sauce Labs Onesie first at $7.99', async () => {
    await inventoryPage.sortBy('lohi');
    const firstPrice = await inventoryPage.getFirstItemPrice();
    expect(firstPrice).toBe(PRODUCTS.onesie.price);
  });

  test('sort by Price high-to-low shows Sauce Labs Fleece Jacket first at $49.99', async () => {
    await inventoryPage.sortBy('hilo');
    const firstPrice = await inventoryPage.getFirstItemPrice();
    expect(firstPrice).toBe(PRODUCTS.fleeceJacket.price);
  });

  test('adding one item to cart shows badge count of 1', async () => {
    await inventoryPage.addToCartBySlug(PRODUCTS.backpack.slug);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('adding two items to cart shows badge count of 2', async () => {
    await inventoryPage.addToCartBySlug(PRODUCTS.backpack.slug);
    await inventoryPage.addToCartBySlug(PRODUCTS.bikeLight.slug);
    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  test('removing an item from inventory decrements the cart badge', async () => {
    await inventoryPage.addToCartBySlug(PRODUCTS.backpack.slug);
    await inventoryPage.addToCartBySlug(PRODUCTS.bikeLight.slug);
    await inventoryPage.removeFromCartBySlug(PRODUCTS.backpack.slug);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('cart badge disappears after removing the only item', async () => {
    await inventoryPage.addToCartBySlug(PRODUCTS.backpack.slug);
    await inventoryPage.removeFromCartBySlug(PRODUCTS.backpack.slug);
    await expect(inventoryPage.cartBadge).not.toBeVisible();
  });
});
