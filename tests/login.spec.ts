import users from '../data/users.json';
import { expect, test } from '../fixtures/test.fixture';

// These tests check the login itself, so they start logged out.
test.use({ storageState: { cookies: [], origins: [] } });

test.beforeEach(async ({ loginPage }) => {
  await loginPage.goto();
});

test('standard user can log in', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.login(users.standard);
  await expect(page).toHaveURL('/inventory.html');
  await expect(inventoryPage.items).toHaveCount(6);
});

test('locked out user sees an error', async ({ loginPage }) => {
  await loginPage.login(users.locked);
  await expect(loginPage.error).toContainText('locked out');
});
