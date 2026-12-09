// decision making
// let age = Number(prompt(`enter your age:`))

// if (age >= 18) {
//     alert(`you can register`)
// } else {
//     alert(`sorry, you are too young to register`)
// }


// 90-100 = A;
//80-89 = B;


let grade = 90;

if (grade >= 90){
    console.log(`grade A`);
}else if (grade >=80){
    console.log(`grade B`)
}else if (grade >=70){
    console.log(`grade C`)
}else if (grade >=60){
    console.log(`grade CB`)
}else if (grade >=50){
    console.log(`grade p`)
}
else{
    console.log(`fail`)
}



let balance = 5000;
// let balance = 3000;
let amount = Number(prompt(`enter amount to withdraw:`));

if (amount <= balance){
    // console.log(`Withdrawal successful`);
    alert(`Withdrawal successful`);
} else {
    alert(`Insufficient funds`);
}

