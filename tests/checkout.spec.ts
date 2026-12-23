import { expect, test } from '../fixtures/test.fixture';

test('user can buy a product', async ({ inventoryPage, cartPage }) => {
  const product = 'Sauce Labs Backpack';

  await inventoryPage.goto();
  await inventoryPage.addToCart(product);
  await expect(inventoryPage.cartBadge).toHaveText('1');

  await inventoryPage.openCart();
  await expect(cartPage.itemNames).toHaveText([product]);

  await cartPage.checkout({ firstName: 'Test', lastName: 'User', postalCode: '12345' });
  await expect(cartPage.confirmation).toHaveText('Thank you for your order!');
});
