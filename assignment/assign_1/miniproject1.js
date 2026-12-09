let age = Number(promot(`Enter your age`));

console.log(`In five years, you will be` + (age + 5) + `years old`);


// pass and fail
let score = Number(prompt("Enter your score"));

if (score >= 50) {

    alert("Congratulations! You Passed.");

} else {

    alert("Sorry, You Failed.");

}



// login system
let password = prompt("Enter your password");

if (password === "admin123") {

    alert("Login Successful");

} else {

    alert("Wrong Password");

}



// grading system 
let scores = Number(prompt("Enter your score"));

if (scores >= 90) {

    alert("Grade A");

}

else if (scores >= 80) {

    alert("Grade B");

}

else if (scores >= 70) {

    alert("Grade C");

}

else if (scores >= 60) {

    alert("Grade D");

}

else {

    alert("Grade F");

}
