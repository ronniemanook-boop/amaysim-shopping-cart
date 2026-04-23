import Cart from "../src/cart/Cart.js";
import { applyFreeDataBundles } from "../src/cart/pricing.js";

function createCart() {
  return new Cart([applyFreeDataBundles]);
}

describe("Positive Cases", () => {

  test("Single product pricing", () => {
    const cart = createCart();
    cart.add("ult_small");
    expect(cart.total()).toBe("24.90");
  });

  test("3-for-2 deal", () => {
    const cart = createCart();

    cart.add("ult_small");
    cart.add("ult_small");
    cart.add("ult_small");

    expect(cart.total()).toBe("49.80");
  });

  test("Bulk discount applied", () => {
    const cart = createCart();

    cart.add("ult_large");
    cart.add("ult_large");
    cart.add("ult_large");
    cart.add("ult_large");

    expect(cart.total()).toBe("159.60");
  });

  test("1 GB Data-pack  with every Unlimited 2GB sold", () => {

    const cart = createCart();

    cart.add("ult_small");
    cart.add("ult_medium");
    cart.add("ult_medium");

    expect(cart.total()).toBe("84.70");
  });

  test("Promo code applied", () => {
    const cart = createCart();

    cart.add("ult_small", "I<3AMAYSIM");

    expect(cart.total()).toBe("22.41");
  });

});