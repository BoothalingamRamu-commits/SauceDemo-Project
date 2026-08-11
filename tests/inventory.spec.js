const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const loginData = require('../testdata/loginData.json');
const products = require('../testdata/products.json');

test.describe('SauceDemo Inventory', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(loginData.validUser.username, loginData.validUser.password);
  });

  test('add item to cart updates badge count', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCartByName(products.backpack);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('remove item from cart clears badge', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCartByName(products.backpack);
    await inventoryPage.removeFromCartByName(products.backpack);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

  test('sort products by price low to high', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.sortBy('lohi');
    const firstPrice = await page.locator('.inventory_item_price').first().textContent();
    expect(firstPrice).toBe('$7.99');
  });
});