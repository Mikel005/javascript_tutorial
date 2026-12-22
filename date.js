// displaying the current date and time
const currentDate = new Date();
console.log("Current Date and Time:", currentDate.toString());

// getting the current year
const currentYear = currentDate.getFullYear();
console.log("Current Year:", currentYear);

// getting the current month (0-11)
const currentMonth = currentDate.getMonth();
console.log("Current Month (0-11):", currentMonth);

// getting the current date (1-31)
const currentDay = currentDate.getDate();
console.log("Current Date (1-31):", currentDay);

// getting the current day of the week (0-6)
const currentDayOfWeek = currentDate.getDay();
console.log("Current Day of the Week (0-6):", currentDayOfWeek);

// getting the current hours (0-23)
const currentHours = currentDate.getHours();
console.log("Current Hours (0-23):", currentHours);

// getting the current minutes (0-59)
const currentMinutes = currentDate.getMinutes();
console.log("Current Minutes (0-59):", currentMinutes); 

// getting the current seconds (0-59)
const currentSeconds = currentDate.getSeconds();
console.log("Current Seconds (0-59):", currentSeconds);

// getting the current milliseconds (0-999)
const currentMilliseconds = currentDate.getMilliseconds();
console.log("Current Milliseconds (0-999):", currentMilliseconds);

// getting the current timestamp (milliseconds since January 1, 1970)
const currentTimestamp = currentDate.getTime();
console.log("Current Timestamp (milliseconds since January 1, 1970):", currentTimestamp);


// display date in string format
const dateString = currentDate.toDateString();
console.log("Date in String Format:", dateString);

const independenceDay = new Date(1977,7,15); // August 15, 1977 (Note: Month is 0-indexed)
console.log("Independence Day:", independenceDay.toDateString());


const classStart = new Date(2024, 0, 15, 9, 30); // January 15, 2024 at 9:30 AM
console.log("Class Start Date and Time:", classStart.toDateString());
console.log("Class Start Date and Time:", classStart.toString());



//const futureDate = new Date(2025, 11, 25, 15t09); // December 25, 2025


// how to get the age of a person given their date of birth
function calculateAge(dateOfBirth) {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
}
