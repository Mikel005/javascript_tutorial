const stock = [
  { name: "Rice (bag)", price: 45000, qty: 10 },
  { name: "Garri (paint bucket)", price: 2500, qty: 30 },
  { name: "Palm oil (litre)", price: 2000, qty: 0 },
  { name: "Indomie (carton)", price: 8500, qty: 12 },
];

console.log("First product:", stock[0].name, "- ₦" + stock[0].price);

const garri = stock.find((product) => product.name === "Garri (paint bucket)");
garri.price = 2800;

stock[0].inStock = true;
console.log("Rice inStock:", stock[0].inStock);

stock.push({ name: "Beans (paint bucket)", price: 6000, qty: 8 });
console.log("Added product:", stock[stock.length - 1].name);

const removedProduct = stock.pop();
console.log("Removed product:", removedProduct.name);
console.log("Number of products:", stock.length);

const productNames = stock.map((product) => product.name);
console.log("Product names:", productNames);

const productsOver5000 = stock.filter((product) => product.price > 5000);
console.log("Products over ₦5000:", productsOver5000);

const indomie = stock.find((product) => product.name === "Indomie (carton)");
console.log("Indomie:", indomie);

const outOfStock = stock.filter((product) => product.qty === 0);
console.log("Out of stock:", outOfStock);

function restock(productName, amount) {
  const product = stock.find((item) => item.name === productName);

  if (!product) {
    return false;
  }

  product.qty += amount;
  return true;
}

if (restock("Palm oil (litre)", 5)) {
  console.log("Restocked Palm oil (litre) by 5.");
}

const totalStockValue = stock.reduce(
  (total, product) => total + product.price * product.qty,
  0,
);
console.log("Total stock value: ₦" + totalStockValue);

stock.forEach((product) => {
  console.log(`${product.name}: ${product.qty} x ₦${product.price}`);
});

console.log("map() creates and returns a new array; forEach() runs a callback for each item.");
console.log("Read an object property with dot notation, for example product.name.");