const age = Number(prompt("Enter your age:"));
const examScore = Number(prompt("Enter your exam score:"));

if (age >= 18) {
    console.log("You are eligible to register.");
} else {
    console.log("You are not eligible to register.");
}

if (examScore >= 90 && examScore <= 100) {
    console.log("Grade A");
} else if (examScore >= 80 && examScore <= 89) {
    console.log("Grade B");
} else if (examScore >= 70 && examScore <= 79) {
    console.log("Grade C");
} else if (examScore >= 60 && examScore <= 69) {
    console.log("Grade D");
} else if (examScore >= 0) {
    console.log("Grade F");
} else {
    console.log("Invalid exam score.");
}

const balance = Number(prompt("Enter your balance:"));
const amount = Number(prompt("Enter amount to withdraw:"));

if (amount <= balance) {
    const remainingBalance = balance - amount;
    console.log("Withdrawal Successful");
    console.log("Remaining Balance: ₦" + remainingBalance);
} else {
    console.log("Insufficient Balance");
}
