document.write("<hr>");
document.write("Question #1 <br>") 
document.write("<hr>");


var a = 10;

        document.write("Result:<br>");
        document.write("The value of a is: " + a);

        document.write("The value of ++a is: " + (++a) + "<br>");
        document.write("Now the value of a is: " + a + "<br><br>");

        document.write("The value of a++ is: " + (a++) + "<br>");
        document.write("Now the value of a is: " + a + "<br><br>");

        document.write("The value of --a is: " + (--a) + "<br>");
        document.write("Now the value of a is: " + a + "<br><br>");

        document.write("The value of a-- is: " + (a--) + "<br>");
        document.write("Now the value of a is: " + a + "<br><br>");

document.write("<hr>");
document.write("Question #2 <br>") 
document.write("<hr>");

 var a = 2, b = 1;

        var result = --a - --b + ++b + b--;

        document.write("a is: " + a + "<br>");
        document.write("b is: " + b + "<br>");
        document.write("result is: " + result + "<br><br>");

document.write("<hr>");
document.write("Question #3 <br>") 
document.write("<hr>"); 

var userName = prompt("Enter your name:");

        document.write("Hello " + userName + "! Welcome.<br><br>");
       
document.write("<hr>");
document.write("Question #5 <br>") 
document.write("<hr>");

    var number = prompt("Enter a number:");

        if (number === null || number.trim() === "") {
            number = 5;
        } else {
            number = Number(number);
        }

        document.write("<h3>Table of " + number + "</h3>");

        for (var i = 1; i <= 10; i++) {
            document.write(
                number + " x " + i + " = " + (number * i) + "<br>");
            }

document.write("<hr>");
document.write("Question #6 <br>") 
document.write("<hr>");

var s1 = prompt("Enter first subject name:");
var s2 = prompt("Enter second subject name:");
var s3 = prompt("Enter third subuject name:");

var total = 100;

var m1 = +prompt("Enter marks 1");
var m2 = +prompt("Enter marks 2");
var m3 = +prompt("Enter marks 3");

var obtained = m1 + m2 + m3;
var percentage = obtained / 300 * 100;

document.write("<table border='1'>");

document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");

document.write("<tr><td>" + s1 + "</td><td>100</td><td>" + m1 + "</td><td>" + m1 + "%</td></tr>");

document.write("<tr><td>" + s2 + "</td><td>100</td><td>" + m2 + "</td><td>" + m2 + "%</td></tr>");

document.write("<tr><td>" + s3 + "</td><td>100</td><td>" + m3 + "</td><td>" + m3 + "%</td></tr>");

document.write("<tr><th>Total</th><th>300</th><th>" + obtained + "</th><th>" + percentage + "%</th></tr>");

document.write("</table><br>");


// Q7: City Name
var city = prompt("Enter your city name");

if (city === "Karachi") {
    alert("Welcome to city of lights");
}


// Q8: Gender
var gender = prompt("Enter your gender");

if (gender === "male") {
    alert("Good Morning Sir");
}

if (gender === "female") {
    alert("Good Morning Ma'am");
}


// Q9: Traffic Signal
var color = prompt("Enter traffic signal color");

if (color === "red") {
    alert("Must Stop");
}

if (color === "yellow") {
    alert("Ready to move");
}

if (color === "green") {
    alert("Move now");
}


// Q10: Remaining Fuel
var fuel = +prompt("Enter remaining fuel in litres");

if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}



// Q11 (a)
var a = 4;

if (++a === 5) {
    alert("given condition for variable a is true");
}


// Q11 (b)
var b = 82;

if (b++ === 83) {
    alert("given condition for variable b is true");
}


// Q11 (c)
var c = 12;

if (c++ === 13) {
    alert("condition 1 is true");
}

if (c === 13) {
    alert("condition 2 is true");
}

if (++c < 14) {
    alert("condition 3 is true");
}

if (c === 14) {
    alert("condition 4 is true");
}


// Q11 (d)
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;

if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
}


// Q11 (e)
if (true) {
    alert("True");
}

if (false) {
    alert("False");
}


// Q11 (f)
if ("car" < "car") {
    alert("car is smaller than cat");
}

// Q12: Marks Sheet
var subject1 = +prompt("Enter marks of Subject 1");
var subject2 = +prompt("Enter marks of Subject 2");
var subject3 = +prompt("Enter marks of Subject 3");

var totalMarks = 300;
var obtainedMarks = subject1 + subject2 + subject3;

var percentage = (obtainedMarks / totalMarks) * 100;

var grade;
var remarks;

if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
}
else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
}
else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
}
else {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("<h1>Marks Sheet</h1>");
document.write("<h2>Total Marks : " + totalMarks + "</h2>");
document.write("<h2>Marks Obtained : " + obtainedMarks + "</h2>");
document.write("<h2>Percentage : " + percentage.toFixed(2) + "%</h2>");
document.write("<h2>Grade : " + grade + "</h2>");
document.write("<h2>Remarks : " + remarks + "</h2>");


// Q13: Guess Game
var secretNumber = 7;
var guess = +prompt("Guess the secret number (1 to 10)");

if (guess === secretNumber) {
    alert("Bingo! Correct answer");
}
else if (guess + 1 === secretNumber) {
    alert("Close enough to the correct answer");
}


// Q8: Divisible by 3
var number = +prompt("Enter a number");

if (number % 3 === 0) {
    alert("The number is divisible by 3");
}


// Q9: Even or Odd
var num = +prompt("Enter a number");

if (num % 2 === 0) {
    alert("The number is even");
}
else {
    alert("The number is odd");
}


// Q10: Temperature
var temperature = +prompt("Enter temperature");

if (temperature > 40) {
    alert("It is too hot outside.");
}
else if (temperature > 30) {
    alert("The Weather today is Normal.");
}
else if (temperature > 20) {
    alert("Today's Weather is cool.");
}
else if (temperature > 10) {
    alert("OMG! Today's weather is so Cool.");
}


// Q11: Calculator
var num1 = +prompt("Enter first number");
var num2 = +prompt("Enter second number");
var operation = prompt("Enter operation (+, -, *, /, %)");

var result;

if (operation === "+") {
    result = num1 + num2;
}
else if (operation === "-") {
    result = num1 - num2;
}
else if (operation === "*") {
    result = num1 * num2;
}
else if (operation === "/") {
    result = num1 / num2;
}
else if (operation === "%") {
    result = num1 % num2;
}
else {
    alert("Invalid operation");
}

if (operation === "+" || operation === "-" ||
    operation === "*" || operation === "/" ||
    operation === "%") {
    alert("Result = " + result);
}