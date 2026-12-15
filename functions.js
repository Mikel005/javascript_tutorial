function greet(name="john",weather){
    console.log(`hello ${name}`)
    console.log(` its ${weather} today`)
};
greet(undefined,`sunny`);

// rest parameters

function printArgument(...args){
    console.log(args);
}

printArgument("A", "B", "C", "1", "2");


// arrow function

const greetings = (name) => {
    console.log(`helo, ${name}`)
};




//local and golbal scope
