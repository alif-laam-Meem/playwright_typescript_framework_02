import { expect, test } from '../fixtures/test.fixture';
import customers from '../data/customers.json';

const product = 'Sauce Labs Backpack';

test.beforeEach(async ({ inventoryPage, cartPage }) => {
  await inventoryPage.goto();
  await inventoryPage.addToCart(product);
  await expect(inventoryPage.cartBadge).toHaveText('1');
  await inventoryPage.openCart();
  await expect(cartPage.itemNames).toHaveText([product]);
});

test('user can buy a product', async ({ cartPage }) => {
  await cartPage.checkout(customers.valid);
  await expect(cartPage.confirmation).toHaveText('Thank you for your order!');
});

test('checkout shows an error when the first name is empty', async ({ cartPage }) => {
  await cartPage.fillCustomerInfo(customers.noFirstName);
  await expect(cartPage.error).toHaveText('Error: First Name is required');
});
