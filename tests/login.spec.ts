import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { USERS, ERROR_MESSAGES } from '../test-data/users';

test.describe('LoginPage', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('standard_user can log in and reach the inventory page', async ({ page }) => {
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('locked_out_user sees the locked-out error message', async () => {
    await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);
    await expect(loginPage.errorMessage).toContainText(ERROR_MESSAGES.login.lockedOut);
  });

  test('wrong password shows invalid credentials error', async () => {
    await loginPage.login(USERS.standard.username, 'wrong_password');
    await expect(loginPage.errorMessage).toContainText(ERROR_MESSAGES.login.invalidCredentials);
  });

  test('empty username field shows username required error', async () => {
    await loginPage.login('', USERS.standard.password);
    await expect(loginPage.errorMessage).toContainText(ERROR_MESSAGES.login.usernameRequired);
  });

  test('empty password field shows password required error', async () => {
    await loginPage.login(USERS.standard.username, '');
    await expect(loginPage.errorMessage).toContainText(ERROR_MESSAGES.login.passwordRequired);
  });

  test('error message is dismissed when X button is clicked', async () => {
    await loginPage.login('', '');
    await expect(loginPage.errorMessage).toBeVisible();
    await loginPage.dismissError();
    await expect(loginPage.errorMessage).not.toBeVisible();
  });
});
