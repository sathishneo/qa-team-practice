import { test, expect } from '../fixtures/test.js';
import { users } from '../test-data/users.js';
test('valid user can sign in @smoke', async ({loginPage, productsPage}) => {
  await loginPage.goto();
  await loginPage.login(users.valid.username, users.valid.password);
  await expect(productsPage.heading).toBeVisible();
});
test('invalid password shows an error', async ({loginPage}) => {
  await loginPage.goto();
  await loginPage.login(users.invalid.username, users.invalid.password);
  await expect(loginPage.error).toHaveText('Invalid credentials');
});
