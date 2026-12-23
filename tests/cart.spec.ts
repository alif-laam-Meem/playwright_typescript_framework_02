import {expect, test} from '../fixtures/test.fixture';

test('user can remove a product on the cart page', async ({ inventoryPage, cartPage }) => {
  const removed = 'Sauce Labs Backpack';
  const kept = 'Sauce Labs Bike Light';

  await inventoryPage.goto();
  
  await inventoryPage.addToCart(removed);
  await expect(inventoryPage.cartBadge).toHaveText('1');

  await inventoryPage.addToCart(kept);
  await expect(inventoryPage.cartBadge).toHaveText('2');

  await inventoryPage.openCart();
  await expect(cartPage.itemNames).toHaveText([removed, kept]);

  await cartPage.removeProduct(removed);
  await expect(cartPage.itemNames).toHaveText([kept]);

});