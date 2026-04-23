import Cart from "../src/cart/Cart.js";
import { applyFreeDataBundles } from "../src/cart/pricing.js";

function createCart() {
  return new Cart([applyFreeDataBundles]);
}

describe("Negative Cases", () => {

  test("Invalid product should not crash", () => {
    const cart = createCart();

    cart.add("invalid_product");

    expect(() => cart.total()).not.toThrow();
  });

  test("Empty cart returns 0", () => {
    const cart = createCart();

    expect(cart.total()).toBe("0.00");
  });

  test("Invalid promo code ignored", () => {
    const cart = createCart();

    cart.add("ult_small", "WRONG");

    expect(cart.total()).toBe("24.90");
  });

  test("Null and undefined inputs safe", () => {
    const cart = createCart();

    cart.add(null);
    cart.add(undefined);

    expect(() => cart.total()).not.toThrow();
  });

});