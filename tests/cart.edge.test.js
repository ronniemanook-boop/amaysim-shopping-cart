import Cart from "../src/cart/Cart.js";
import { applyFreeDataBundles } from "../src/cart/pricing.js";

function createCart() {
  return new Cart([applyFreeDataBundles]);
}

describe("Edge Cases", () => {

  test("9 items 3-for-2 logic", () => {
    const cart = createCart();

    for (let i = 0; i < 9; i++) {
      cart.add("ult_small");
    }

    expect(cart.total()).toBe("149.40");
  });

  test("100 bulk items stress test", () => {
    const cart = createCart();

    for (let i = 0; i < 100; i++) {
      cart.add("ult_large");
    }

    expect(cart.total()).toBe("3990.00");
  });

  test("Random order input works", () => {
    const cart = createCart();

    cart.add("ult_large");
    cart.add("ult_small");
    cart.add("ult_medium");
    cart.add("ult_small");

    expect(cart.total()).toBe("124.60");
  });

  test("Multiple free bundles", () => {
    const cart = createCart();

    for (let i = 0; i < 10; i++) {
      cart.add("ult_medium");
    }

    const items = cart.items;
    const freeItems = items.filter(i => i === "1gb");

    expect(freeItems.length).toBe(0);
  });

});