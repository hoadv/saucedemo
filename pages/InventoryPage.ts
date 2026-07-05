import { Page, Locator } from '@playwright/test';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly sortDropdown: Locator;
  readonly inventoryContainer: Locator;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;
  readonly resetLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.inventoryContainer = page.locator('[data-test="inventory-container"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.menuButton = page.locator('[data-test="open-menu"]');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    this.resetLink = page.locator('[data-test="reset-sidebar-link"]');
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }

  async sortBy(option: SortOption) {
    await this.sortDropdown.selectOption(option);
  }

  async addToCartBySlug(slug: string) {
    await this.page.locator(`[data-test="add-to-cart-${slug}"]`).click();
  }

  async removeFromCartBySlug(slug: string) {
    await this.page.locator(`[data-test="remove-${slug}"]`).click();
  }

  async addFirstItemToCart() {
    const firstAddButton = this.inventoryItems
      .first()
      .locator('button[data-test^="add-to-cart"]');
    await firstAddButton.click();
  }

  async getFirstItemName(): Promise<string> {
    return (
      (await this.inventoryItems
        .first()
        .locator('[data-test="inventory-item-name"]')
        .textContent()) ?? ''
    );
  }

  async getFirstItemPrice(): Promise<string> {
    return (
      (await this.inventoryItems
        .first()
        .locator('[data-test="inventory-item-price"]')
        .textContent()) ?? ''
    );
  }

  async getCartCount(): Promise<string> {
    return (await this.cartBadge.textContent()) ?? '0';
  }

  async goToCart() {
    await this.cartLink.click();
  }

  async openMenu() {
    // Site bug: the clickable overlay button has no data-test attribute and
    // intercepts pointer events on the [data-test="open-menu"] img beneath it.
    await this.menuButton.click({ force: true });
  }

  async logout() {
    await this.openMenu();
    await this.logoutLink.click();
  }

  async resetAppState() {
    await this.openMenu();
    await this.resetLink.click();
  }
}
