import productList from '../data/productList.json';
import { expect, test } from '../fixtures/test.fixture';

test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
});

for (const product of productList) {
    test(`user can add ${product} to the cart`, async ({ inventoryPage, cartPage }) => {
        await inventoryPage.addToCart(product);
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await inventoryPage.openCart();
        await expect(cartPage.itemNames).toHaveText([product]);
    });
}

test('user can remove the only product from the cart', async ({ inventoryPage, cartPage }) => {
    const [first] = productList;
    await inventoryPage.addToCart(first);
    await inventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText([first]);
    await cartPage.removeProduct(first);
    await expect(cartPage.items).toHaveCount(0);
});