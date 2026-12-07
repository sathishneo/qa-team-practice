import { test, expect } from "../fixtures/test.js";

test.describe("Product Search - QA-101 @regression", () => {
    test("Verify valid product name search", async ({
    authenticatedProducts,
  }) => {
    await authenticatedProducts.search("Keyboard");
    await expect(authenticatedProducts.cards).toHaveCount(1);
    await expect(authenticatedProducts.cards).toContainText("Keyboard");
  });
  test("Verify partial product name search", async ({
    authenticatedProducts,
  }) => {
    await authenticatedProducts.search("Key");
    await expect(authenticatedProducts.cards).toHaveCount(1);
    await expect(authenticatedProducts.cards).toContainText("Keyboard");
  });
  test("Case-insensitive search", async ({ authenticatedProducts }) => {
    await authenticatedProducts.search("KEYBOARD");
    await expect(authenticatedProducts.cards).toHaveCount(1);
    await expect(authenticatedProducts.cards).toContainText("Keyboard");
  });
  test("Invalid product name", async ({ authenticatedProducts }) => {
    await authenticatedProducts.search("playstation");
    await expect(authenticatedProducts.cards).toHaveCount(0);
    await expect(authenticatedProducts.emptyMessage).toBeVisible();
  });
  test("Clear search field", async ({ authenticatedProducts }) => {
    // Filter the products.
    await authenticatedProducts.search("Keyboard");
    await expect(authenticatedProducts.cards).toHaveCount(1);

    // Clear search and verify products are restored.
    await authenticatedProducts.search("");
    await expect(authenticatedProducts.cards).toHaveCount(3);
  });
});
