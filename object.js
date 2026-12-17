let product = {
    name: "Rice (bag)",
    price: 45000,
    qty: 10,
    inStock: true,
};
// methods for ...in loop to iterate over the properties of the product object
for (let key in product) {
    console.log(`${key}: ${product[key]}`);
}


// methods object.keys() with forEach() to iterate over the properties of the product object
Object.keys(product).forEach((key) => {
    console.log(`${key}: ${product[key]}`);
});

// method3 object.entries() with forEach() to iterate over the properties of the product object
for (let [key, value] of Object.entries(product)) {
    console.log(`${key}: ${value}`);
}




//illustrating inherited properties and methods from the Object prototype
const person = {
    country: "Nigeria",
}
const student = Object.create(person);
student.name = "John Doe";
student.age = 20;

console.log("Student name:", student.name);
console.log("Student age:", student.age);
console.log("Student country:", student.country); // inherited property

console.log("Student has own property 'name':", student.hasOwnProperty("name")); // true
console.log("Student has own property 'country':", student.hasOwnProperty("country")); // false, inherited property
console.log(Object.hasOwnProperty(student,"name")); // true
console.log(Object.hasOwnProperty(student,"country")); // false, inherited property


let emptyObject = {};
console.log(Object.keys(emptyObject).length === 0); // true


