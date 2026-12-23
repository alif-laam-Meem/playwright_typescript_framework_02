import { expect, test } from '../fixtures/test.fixture';

test.beforeEach(async ({ inventoryPage }) => {
  await inventoryPage.goto();
});

test('products sort by price, low to high', async ({ inventoryPage }) => {
  await inventoryPage.sortBy('lohi');
  const prices = await inventoryPage.getPrices();
  expect(prices).toHaveLength(6);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('products sort by price, high to low', async ({ inventoryPage }) => {
  await inventoryPage.sortBy('hilo');
  const prices = await inventoryPage.getPrices();
  expect(prices).toHaveLength(6);
  expect(prices).toEqual([...prices].sort((a, b) => b - a));
});

test('user can remove a product from the cart', async ({ inventoryPage }) => {
  const product = 'Sauce Labs Backpack';

  await inventoryPage.addToCart(product);
  await expect(inventoryPage.cartBadge).toHaveText('1');
  await inventoryPage.removeFromCart(product);
  await expect(inventoryPage.cartBadge).not.toBeVisible();
});

test('user can log out', async ({ page, inventoryPage, loginPage }) => {
  await inventoryPage.logout();
  await expect(page).toHaveURL('/');
  await expect(loginPage.loginButton).toBeVisible();
});
