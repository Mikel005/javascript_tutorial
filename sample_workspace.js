// function greet(name="john",weather){
//     console.log(`hello ${name}`)
//     console.log(` its ${weather} today`)
// };
// greet(undefined,`sunny`);


// function greet(){
//     let myString="good morning"
// }

// greet();



let color=["red","green","blue","yellow"]
color[1]="black"


let fruits=["apple","banana","mango"]
console.log(fruits[1]) // Output: banana
console.log(fruits.length) // Output: 3

let fruits2=["apple","banana","mango"]
let lastFruit=fruits2[fruits2.length-1]
console.log(lastFruit) // Output: mango

// loop

const fruits3=["apple","banana","mango"]
for(let i=0;i<fruits3.length;i++){
    console.log(fruits3[i])
}


// push method
const fruits4=["apple","banana","mango"]
fruits4.push("orange")
console.log(fruits4) // Output: ["apple", "banana", "mango", "orange"]

// pop method
const fruits5=["apple","banana","mango"]
fruits5.pop()
console.log(fruits5) // Output: ["apple", "banana"]

// shift method
const fruits6=["apple","banana","mango"]
fruits6.shift()
console.log(fruits6) // Output: ["banana", "mango"]

// unshift method
const fruits7=["apple","banana","mango"]
fruits7.unshift("orange")
console.log(fruits7) // Output: ["orange", "apple", "banana", "mango"]

// concat method
const fruits8=["apple","banana"]
const vegetables=["carrot","broccoli"]
const combined=fruits8.concat(vegetables)
console.log(combined) // Output: ["apple", "banana", "carrot", "broccoli"]

// join method
const fruits9=["apple","banana","mango"]
const joined=fruits9.join(", ")
console.log(joined) // Output: "apple, banana, mango"

// slice method
const fruits10=["apple","banana","mango","orange"]
const sliced=fruits10.slice(1,3)
console.log(sliced) // Output: ["banana", "mango"]

// splice method
const fruits11=["apple","banana","mango","orange"]
fruits11.splice(1,2,"kiwi","grape")
console.log(fruits11) // Output: ["apple", "kiwi", "grape", "orange"]

// reverse method
const fruits12=["apple","banana","mango"]
fruits12.reverse()
console.log(fruits12) // Output: ["mango", "banana", "apple"]

// higher order function
const numbers=[1,2,3,4,5]



// map method
// const squared=numbers.map(function(num){
//     return num*num
// })

// double method
let doubled=numbers.map(num=>num*2)
console.log(doubled) // Output: [2, 4, 6, 8, 10]

let evenNumbers=numbers.filter(num=>num%2===0)
console.log(evenNumbers) // Output: [2, 4]

let numberss=[1,2,3,4,5]
let doubledNumbers=numberss.map(num=>num*2)
console.log(doubledNumbers) // Output: [2, 4, 6, 8, 10]


// uppercase method
let fruits13=["apple","banana","mango"]
let uppercasedFruits=fruits13.map(fruit=>fruit.toUpperCase())
console.log(uppercasedFruits) // Output: ["APPLE", "BANANA", "MANGO"]   



// extracting specific property from array of objects
const users=[
    {name:"john",age:25},
    {name:"jane",age:30},
    {name:"jim",age:35}
]
let names=users.map(user=>user.name)
console.log(names) // Output: ["john", "jane", "jim"]

// filter method
const numbers2=[1,2,3,4,5]
let evenNumbers2=numbers2.filter(num=>num%2===0)
console.log(evenNumbers2) // Output: [2, 4]


// filter string length
let words=["cat","dog","elephant","tiger"]
let longWords=words.filter(word=>word.length>3)
console.log(longWords) // Output: ["elephant", "tiger"]

// reduce method
const numbers3=[1,2,3,4,5]
let sum=numbers3.reduce((accumulator,currentValue)=>accumulator+currentValue,0)
console.log(sum) // Output: 15

// chaining methods
const numbers4=[1,2,3,4,5]
let result=numbers4.filter(num=>num%2===0).map(num=>num*2).reduce((accumulator,currentValue)=>accumulator+currentValue,0)
console.log(result) // Output: 12



// real world example: process order data
let orders=[
    {id:1,items:3,price:1000,status:"pending"},
    {id:2,items:1,price:500,status:"completed"},
    {id:3,items:2,price:300,status:"pending"},
    {id:4,items:5,price:3000,status:"completed"}
]
let totalRevenue=orders.filter(order=>order.status==="completed").map(order=>order.price).reduce((accumulator,currentValue)=>accumulator+currentValue,0)
console.log(totalRevenue) // Output: 3500