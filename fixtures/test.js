import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';
import { ProductsPage } from '../pages/products.page.js';
import { users } from '../test-data/users.js';
export const test = base.extend({
  loginPage: async ({page}, use) => { await use(new LoginPage(page)); },
  productsPage: async ({page}, use) => { await use(new ProductsPage(page)); },
  authenticatedProducts: async ({loginPage, productsPage}, use) => {
    await loginPage.goto();
    await loginPage.login(users.valid.username, users.valid.password);
    await use(productsPage);
  }
});
export { expect } from '@playwright/test';
