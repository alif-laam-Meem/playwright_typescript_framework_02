import users from '../data/users.json';
import { expect, test as setup } from '../fixtures/test.fixture';

setup('log in and save session', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login(users.standard);
  await expect(page).toHaveURL('/inventory.html');
  // Same path as storageState in playwright.config.ts
  await page.context().storageState({ path: 'playwright/.auth/user.json' });
});
