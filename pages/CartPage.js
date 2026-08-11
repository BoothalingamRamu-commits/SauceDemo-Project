class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('#checkout');
    this.continueShoppingButton = page.locator('#continue-shopping');
    this.removeButtons = page.locator('button[id^="remove"]');
  }

  async checkout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async getItemCount() {
    return await this.cartItems.count();
  }

  async getItemNames() {
    return await this.page.locator('.inventory_item_name').allTextContents();
  }
}

module.exports = { CartPage };