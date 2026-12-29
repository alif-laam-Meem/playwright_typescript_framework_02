import { expect, test } from '../fixtures/test.fixture';
import customers from '../data/customers.json';
import checkoutErrors from '../data/checkoutErrors.json';

//const product = 'Sauce Labs Backpack';

// test.beforeEach(async ({ inventoryPage, cartPage }) => {
//   await inventoryPage.goto();
//   await inventoryPage.addToCart(product);
//   await expect(inventoryPage.cartBadge).toHaveText('1');
//   await inventoryPage.openCart();
//   await expect(cartPage.itemNames).toHaveText([product]);
// });

test('user can buy a product', { tag: '@smoke' }, async ({ filledCart }) => {
  await filledCart.checkout(customers.valid);
  await expect(filledCart.confirmation).toHaveText('Thank you for your order!');
});

for (const checkoutError of checkoutErrors) {
  test(`checkout shows an error when the ${checkoutError.field} is empty`, async ({ filledCart }) => {
    await filledCart.fillCustomerInfo(checkoutError.customer);
    await expect(filledCart.error).toHaveText(checkoutError.error);
  });
}
