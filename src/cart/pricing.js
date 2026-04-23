export function applyFreeDataBundles(items) {
  const extraItems = [];
  items.forEach(product_code => {
    if (product_code === "ult_medium") {
      extraItems.push("1gb");
    }
  });

  return [...items, ...extraItems];
}
