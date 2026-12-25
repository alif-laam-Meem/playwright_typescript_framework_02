import { expect, test } from '../fixtures/test.fixture';
import customers from '../data/customers.json';
import checkoutErrors from '../data/checkoutErrors.json'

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

for (const checkoutError of checkoutErrors) {
  test(`checkout shows an error when the ${checkoutError.field} is empty`, async ({ cartPage }) => {
    await cartPage.fillCustomerInfo(checkoutError.customer);
    await expect(cartPage.error).toHaveText(checkoutError.error);
  });
}
