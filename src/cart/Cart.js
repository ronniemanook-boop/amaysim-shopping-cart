import { PRODUCTS } from "../catalog/products.js";
import { toMoney } from "../utils/money.js";

export default class Cart {

  constructor(pricingRules = []) {
    this.items = [];
    this.pricingRules = pricingRules;
    this.promoCode = null;
  }

  // adding product and promo code to the cart
  add(product_code, promoCode = null) {
    this.items.push(product_code);
    if (promoCode) {
      this.promoCode = promoCode;
    }
  }

  // calculating the total price of the items in the cart
  total() {

  let items = [...this.items];

  // Apply item transformation rules
  this.pricingRules.forEach(rule => {
    items = rule(items, this);
  });

  let total = 0;

  const counts = this.groupItems(items);

  Object.keys(counts).forEach(product_code => {
    const count = counts[product_code];
    const product = PRODUCTS[product_code];
    if (!product) {
        return; 
    }

    if (product_code === "ult_small") {
      const payable = count - Math.floor(count / 3);
      total += payable * PRODUCTS[product_code].product_price;
    } 
    else if (product_code === "ult_medium") {
        total += count * PRODUCTS[product_code].product_price;
    }
    else if (product_code === "ult_large") {
      const price = count > 3 ? 39.9 : PRODUCTS[product_code].product_price;
      total += count * price;
    }
    else if (product_code === "1gb") {
    total += 0;
    }
    else {
      total += count * PRODUCTS[product_code].product_price;
    }

  });

  if (this.promoCode === "I<3AMAYSIM") {
    total *= 0.9;
  }

  return toMoney(total);
}

  // grouping items in the cart by their code and counting the occurrences of each code
  groupItems(items) {
    return items.reduce((acc, product_code) => {
      acc[product_code] = (acc[product_code] || 0) + 1;
      return acc;
    }, {});
  }
}