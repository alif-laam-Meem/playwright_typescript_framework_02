//import products from '../data/products.json'; //import product data in json format (Key,value) pair
import productList from '../data/productList.json'; //import product data in json format List or an array.
import { expect, test } from '../fixtures/test.fixture';

test('user can remove a product on the cart page', async ({ inventoryPage, cartPage }) => {
  //const removed = products.removed;
  //const kept = products.kept;

  await inventoryPage.goto();

  // for (const [index, product] of [products.removed, products.kept].entries()) {
  //   await inventoryPage.addToCart(product);
  //   await expect(inventoryPage.cartBadge).toHaveText(String(index + 1));
  // }

   for (const [index, product] of productList.entries()) {
    await inventoryPage.addToCart(product);
    await expect(inventoryPage.cartBadge).toHaveText(String(index + 1));
  }

  // await inventoryPage.addToCart(removed);
  // await expect(inventoryPage.cartBadge).toHaveText('1');

  // await inventoryPage.addToCart(kept);
  // await expect(inventoryPage.cartBadge).toHaveText('2');

  await inventoryPage.openCart();
  await expect(cartPage.itemNames).toHaveText(productList);

 const [first, ...others] = productList;

  await cartPage.removeProduct(first);
  await expect(cartPage.itemNames).toHaveText(others);

});