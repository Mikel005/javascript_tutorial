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



// let balance = 5000;
// let amount = 3000;
// //let amount = Number(prompt(`enter amount to withdraw:`));

// if (amount <= balance){
//     // console.log(`Withdrawal successful`);
//     alert(`Withdrawal successful`);
// } else {
//     alert(`Insufficient funds`);
// }

// switch statement

let day =3;
let dayName;

switch (day) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    case 4:
        dayName = "Thursday";
        break;
    case 5:
        dayName = "Friday";
        break;
    case 6:
        dayName = "Saturday";
        break;
    case 7:
        dayName = "Sunday";
        break;
    default:
        dayName = "Invalid day";
        break;
}  

console.log(`The day is: ${dayName}`); // Output: The day is: Wednesday


let phone = "s 24";

switch (phone) {
    case "15 pro max":
    case "14 pro max":
    case "13 pro max":
        console.log(`brand apple`);
        break;
    case "Fold 6":
    case "flip 6":
    case "s 24":
        console.log(`brand samsung`);
        break;
    case "infinix":
    case "tecno":
        console.log(`brand itel`); 
        break;
}   // 


let passmark;
let mark =75;
switch(true){
    case mark >= 80:
        passmark = "A"
        console.log("Grade is" + passmark);
        break;
    case mark >= 70:
        passmark = "B"
        console.log("Grade is" + passmark);
        break;
    case mark >= 60:
        passmark = "C"
        console.log("Grade is" + passmark);
        break;
    case mark >= 50:
        passmark = "D"
        console.log("Grade is" + passmark);
        break;
    case mark >= 40:
        passmark = "E"
        console.log("Grade is" + passmark);
        break;
    default:
        passmark = "F";
        console.log("Grade is " + passmark);
}

// ATM MENU

let option = Number(prompt(`ATM MENU,

    1. check balance,
    2. withdraw funds,
    3. deposit funds,
    4. Exit,

    `));

    switch (option) {
        case 1:
        alert(`your balance is £500,000`)
        break;
        case 2:
        let accountType = Number(prompt(`enter your account type: 1. savings, 2. current`));
        switch (accountType) {
            case 1:
            let savingsAmount = Number(prompt(`enter amount to withdraw:`));
    //         if (savingsAmount <= 500000){
    //             alert(`Withdrawal successful`);
    //     // }
            alert(`you have sucessfully withdrawn £${savingsAmount} from your savings account`)
            break;
            case 2:
            let currentAmount = Number(prompt(`enter amount to withdraw:`));
            alert(`you have sucessfully withdrawn £${currentAmount} from your current account`)
            break;
            default:
            alert(`invalid account type`);
        }
        break;
        case 3:
        alert(`you have selected to deposit funds`);
        break;
        case 4:
        alert(`thank you for banking with us`);
        break;
        default:
        alert(`invalid option`);
    }
