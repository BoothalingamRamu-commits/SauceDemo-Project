class InventoryPage {
  constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('.title');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.sortDropdown = page.locator('.product_sort_container');
    this.inventoryItems = page.locator('.inventory_item');
  }

  async addToCartByName(productName) {
    const id = productName.toLowerCase().replace(/\s+/g, '-');
    await this.page.locator(`#add-to-cart-${id}`).click();
  }

  async removeFromCartByName(productName) {
    const id = productName.toLowerCase().replace(/\s+/g, '-');
    await this.page.locator(`#remove-${id}`).click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async sortBy(option) {
    await this.sortDropdown.selectOption(option);
  }

  async getItemCount() {
    return await this.inventoryItems.count();
  }
}

module.exports = { InventoryPage };