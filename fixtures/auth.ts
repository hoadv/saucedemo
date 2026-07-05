import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { USERS } from '../test-data/users';

type AuthFixtures = {
  loggedInPage: ReturnType<typeof base.extend> extends { page: infer P } ? P : never;
};

export const test = base.extend<{ loggedInPage: AuthFixtures['loggedInPage'] }>({
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await page.waitForURL('**/inventory.html');
    await use(page as any);
  },
});

export { expect } from '@playwright/test';
