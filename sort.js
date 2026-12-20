// const fr = ["apple", "banana", "cherry", "date"];

// const sortedFruits = [...fr].sort();
// console.log(sortedFruits);


const fr = ["apple", "date", "cherry", "banana"];

const sortedFruits = [...fr].sort((a,b) => a.localeCompare(b));
console.log(sortedFruits);

sortedFruits.sort((a, b) => a - b);
console.log(sortedFruits);
sortedFruits.sort((a, b)=> b - a);
console.log(sortedFruits);



const numbers = [10, 5, 20, 15];
const sortedNumbers = [...numbers].sort((a, b) => a - b);
console.log(sortedNumbers); // Output: [5, 10, 15, 20]


const orders = [
    { id: 1, product: "Rice", price: 45000, customer: "John Doe", status: "pending", total: 45000, item: "4", payment: "cash" },
    { id: 2, product: "Beans", price: 30000, customer: "Jane Smith", status: "shipped", total: 30000, item: "7", payment: "credit" },
    { id: 3, product: "Yam", price: 25000, customer: "Bob Johnson", status: "delivered", total: 25000, item: "2", payment: "debit" },
    { id: 4, product: "garri", price: 50000, customer: "mike great", status: "completed", total: 50000, item: "5", payment: "paypal"}
];  
const reverseSortedOrders = [...orders].sort((a, b) => b.price - a.price);
console.log("reversed:", reverseSortedOrders);
console.log("orders:", orders);

const newReverse =orders.toReversed();
console.log("newReverse:", newReverse);
console.log("orders:", orders);

const orderByPrice = [...orders].sort((a, b) => a.price - b.price);
console.log("orderByPrice:", orderByPrice);

const orderByCustomer = [...orders].sort((a, b) => a.customer.localeCompare(b.customer));
console.log("orderByCustomer:", orderByCustomer);

const orderByAmount = [...orders].sort((a, b) => a.total - b.total);
console.log("orderByAmount:", orderByAmount);