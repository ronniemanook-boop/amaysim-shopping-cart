import Cart from './cart/Cart.js';
import {
  applyFreeDataBundles
} from "./cart/pricing.js";

const pricingRules = [
  applyFreeDataBundles
];
function runScenario(name, setupFn) {
  const cart = new Cart(pricingRules);

  setupFn(cart);

  console.log(`\n${name}`);
  console.log("Items:", cart.items);
  console.log("Total:", cart.total());

}

function main() {

// Scenario 1
runScenario("Scenario 1", cart => {
  cart.add("ult_small");
  cart.add("ult_small");
  cart.add("ult_small");
  cart.add("ult_large");

});


// Scenario 2
runScenario("Scenario 2", cart => {

  cart.add("ult_small");
  cart.add("ult_small");
  cart.add("ult_large");
  cart.add("ult_large");
  cart.add("ult_large");
  cart.add("ult_large");

});


// Scenario 3
runScenario("Scenario 3", cart => {
  cart.add("ult_small");
  cart.add("ult_medium");
  cart.add("ult_medium");

});


// Scenario 4
runScenario("Scenario 4", cart => {
  cart.add("ult_small");
  cart.add("1gb", "I<3AMAYSIM");

});


}

main();