import { test, expect } from '../fixtures/auth';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Logout', () => {
  test('standard_user can log out and is redirected to the login page', async ({
    loggedInPage,
  }) => {
    const inventoryPage = new InventoryPage(loggedInPage);
    await inventoryPage.logout();
    await expect(loggedInPage).toHaveURL('/');
    await expect(loggedInPage.locator('[data-test="login-button"]')).toBeVisible();
  });

  test('cart is not persisted after logout and re-login', async ({ loggedInPage }) => {
    const inventoryPage = new InventoryPage(loggedInPage);
    await inventoryPage.addToCartBySlug('sauce-labs-backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.logout();

    // Re-login
    await loggedInPage.locator('[data-test="username"]').fill('standard_user');
    await loggedInPage.locator('[data-test="password"]').fill('secret_sauce');
    await loggedInPage.locator('[data-test="login-button"]').click();
    await loggedInPage.waitForURL('**/inventory.html');

    const freshInventoryPage = new InventoryPage(loggedInPage);
    await expect(freshInventoryPage.cartBadge).not.toBeVisible();
  });
});
