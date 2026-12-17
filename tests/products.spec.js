import { test, expect } from '../fixtures/test.js';

test('product list is displayed @smoke', async ({ authenticatedProducts }) => {

    // Intentionally incorrect expected count for failure investigation
    await expect(authenticatedProducts.cards).toHaveCount(5);
});