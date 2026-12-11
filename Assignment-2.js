//JAVASCRIPT ASSIGNMENT: FOR LOOPS AND WHILE LOOPS
//ITERATION USING FOR AND WHILE LOOPS
//PART A
//NO. 1 Write a for loop that prints numbers from 1 to 20.
for (let i = 1; i <= 20; i++) {
    console.log(i);
}

//NO. 2 Write a program that prints all even numbers between 1 and 50.
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

//NO. 3 Write a program that prints all odd numbers between 1 and 30.
for (let i = 1; i <= 30; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

//NO. 4 Use a for loop to print numbers from 50 down to 1.
for (let i = 30; i >= 1; i--) {
    console.log(i);
}

//NO. 5  Write a program that displays the multiplication table of 7 from 1 to 12.
for (let i = 1; i <= 12; i++) {
    console.log("7 x " + i + " = " + (7 * i));
}

//NO. 6 Write a program that calculates the sum of all numbers from 1 to 100 using a for loop.
let sum = 0;

for (let i = 1; i <= 100; i++) {
    sum += i;
}
console.log("The sum is: " + sum);

//NO. 7 Create an array containing 10 names of your classmates.
let classmates = [
    "John",
    "Peter",
    "Mary",
    "David",
    "Grace",
    "James",
    "Esther",
    "Michael",
    "Sarah",
    "Daniel"
];

for (let i = 0; i < classmates.length; i++) {
    console.log(classmates[i]);
}

while (i < classmates.length) {
    console.log(classmates[i]);
    i++;
}

//NO. 8 Use a while loop to print numbers from 1 to 15.
let i = 1;
while (i <= 15) {
    console.log(i);
    i++;
}

//NO. 9 Write a program that counts backwards from 30 to 1 using a while loop.
let i = 30;
while (i >= 1) {
    console.log(i);
    i--;
}

//NO. 10 Use a while loop to calculate the sum of numbers from 1 to 50.
let i = 1;
let sum = 0;

while (i <= 50) {
    sum = sum + i;
    i++;
}

//NO. 11 Write a program that displays the multiplication table of 9 using a while loop.
let num = 9;
let i = 1;

while (i <= 12) {
    console.log(num + " x " + i + " = " + (num * i));
    i++;
}

//NO. 12 Use a while loop to print all numbers between 1 and 100 that are divisible by 5.
let i = 1;

while (i <= 100) {
    if (i % 5 === 0) {
        console.log(i);
    }
    i++;
}

// NO. 13 Create an array containing five favourite programming languages.
//Use a while loop to display each language.
//Part C: Problem-Solving Challenges
//These questions require students to think beyond basic loop syntax.
let programLang = ["Javascript", "React", "NextJS", "Python", "Java"];
let i = 0;
while (i < languages.length) {
    console.log(languages[i]);
    i++;
}

//NO. 14 let scores = [45, 78, 90, 32, 65, 85, 40, 55];
let i = 0;
let passed = 0;
let failed = 0;

while (i < scores.length) {

    console.log("Score:", scores[i]);

    if (scores[i] >= 50) {
        passed++;
    } else {
        failed++;
    }

    i++;
}

console.log("Total Students Passed:", passed);
console.log("Total Students Failed:", failed);

//NO. 15 Find the largest number
//Given: let numbers = [12, 45, 7, 89, 34, 100, 23];
//Use a loop to find and display the largest number in the array.
let numbers = [12, 45, 7, 89, 34, 100, 23];

let largest = numbers[0];
let i = 1;

while (i < numbers.length) {

    if (numbers[i] > largest) {
        largest = numbers[i];
    }

    i++;
}

console.log("The largest number is:", largest);

//NO. 16 Create a program that uses a while loop to check a list of attempted passwords until the correct password is found.

let correctPassword = "javascript123";

let passwordAttempts = ["hello123", "password", "admin123", "javascript123", "welcome"];
let i = 0;
let accessGranted = false;

while (i < passwordAttempts.length && accessGranted === false) {
    if (passwordAttempts[i] === correctPassword) {
    console.log("Access granted!");
    accessGranted = true;
     } else {
        console.log("Incorrect password. Try again.");
    }  i++;
}

if (accessGranted === false) {
    console.log("Access denied!");
}

//NO. 17 Use a for loop to produce this output:
let printOut = ["*", "**", "*", "**", "***"];
for (let i=0; i<printOut.length; i++) {
    console.log(printOut[i]);
}

//NO. 18 FIZZBUZZ CHALLENGE
for (let i = 1; i <= 50; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    }  else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
         console.log("Buzz");
    } else {
        console.log(i);
    }
}