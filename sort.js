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
