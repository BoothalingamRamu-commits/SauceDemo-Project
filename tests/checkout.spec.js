const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const loginData = require('../testdata/loginData.json');
const checkoutData = require('../testdata/checkoutData.json');
const products = require('../testdata/products.json');

test('complete checkout flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.login(loginData.validUser.username, loginData.validUser.password);

  await inventoryPage.addToCartByName(products.backpack);
  await inventoryPage.goToCart();

  await cartPage.checkout();

  await checkoutPage.fillInfo(
    checkoutData.customer.firstName,
    checkoutData.customer.lastName,
    checkoutData.customer.postalCode
  );
  await checkoutPage.finishCheckout();

  const message = await checkoutPage.getCompleteMessage();
  expect(message).toBe('Thank you for your order!');
});