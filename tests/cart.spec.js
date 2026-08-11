const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const loginData = require('../testdata/loginData.json');
const products = require('../testdata/products.json');

test.describe('SauceDemo Cart', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(loginData.validUser.username, loginData.validUser.password);
  });

  test('cart shows added item', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addToCartByName(products.backpack);
    await inventoryPage.goToCart();

    const itemNames = await cartPage.getItemNames();
    expect(itemNames).toContain(products.backpack);
  });

  test('continue shopping returns to inventory page', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addToCartByName(products.backpack);
    await inventoryPage.goToCart();
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/.*inventory.html/);
  });
});