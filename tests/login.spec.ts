import users from '../data/users.json';
import loginErrors from '../data/loginErrors.json';
import { expect, test } from '../fixtures/test.fixture';

// These tests check the login itself, so they start logged out.
test.use({ storageState: { cookies: [], origins: [] }, screenshot: 'on' });

test.beforeEach(async ({ loginPage }) => {
  await loginPage.goto();
});

test('standard user can log in', { tag: '@smoke' }, async ({ page, loginPage, inventoryPage }) => {
  await loginPage.login(users.standard);
  await expect(page).toHaveURL('/inventory.html');
  await expect(inventoryPage.items).toHaveCount(6);
});

for (const loginError of loginErrors) {
  test(`login shows an error for: ${loginError.title}`, async ({ loginPage }) => {
    await loginPage.login(loginError.user);
    await expect(loginPage.error).toContainText(loginError.error);
  });
}
