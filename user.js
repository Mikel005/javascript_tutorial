let user = {
    firstname: prompt("What is your name?"),
    age: Number(prompt("How old are you?")),
    isStudent: confirm("Are you a student?")
};

console.log(`Name: ${user.firstname}`);
console.log(`Age: ${user.age}`);
console.log(`${user.firstname} is ${user.isStudent ? "" : "not "}a student.`);

document.getElementById("greeting").textContent =
    `Name: ${user.firstname} | Age: ${user.age} | Student: ${user.isStudent ? "Yes" : "No"}`;