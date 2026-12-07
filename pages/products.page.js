export class ProductsPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Products', exact: true });
    this.searchInput = page.getByLabel('Search products');
    this.category = page.getByLabel('Category');
    this.cards = page.getByRole('article');
    this.emptyMessage = page.getByText('No products found');
    this.cartCount = page.getByTestId('cart-count');
    this.signOut = page.getByRole('button', { name: 'Sign out' });
  }
  async search(term) { await this.searchInput.fill(term); }
  async addToCart(name) { await this.page.getByRole('button', {name: `Add ${name} to cart`, exact: true}).click(); }
}
