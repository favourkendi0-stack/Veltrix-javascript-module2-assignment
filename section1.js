// 1.Write a program that checks if a number is positive ,negative or zero

//So in this program youll be checking the number using line 4 youll be changing the numbers saving and checking them in the console
//Using if condition
// num = 0; // missing declaration
const num = 0 // correction

if (num>0){
    console.log("Your Number is a Positive Number");

}else if(num<0){
    console.log("Your Number is a Negative Number");
}else{
    console.log("Your Number is a Zero");
}
console.log("Kennedy Chukwu(Veltrix instructor): Weldone Favour, you missed your declaration")
//using switch and case method

//you will be changing the value of number in line 20 to check if a number is positive ,negative or zero

// number = 0; //Missing declaration
const number = 0; //correction
switch(true){
    case (number>0):
    console.log("Your Number is a positive Number");
    break;

    case (number<0):
    console.log("Your Number is a Negative Number");
    break;

    default:
    console.log("Your number is Zero");

    
}

// 2.Write a program that checks whether a user's age is 18 or older and prints "Access Granted" or "Access Denied"

//You will check the age on line 39 ,you will be changing the values to check if your access is granted or denied
// age = 21; //missing ceclaration
const age = 21; //correction

if (age>=18){
    console.log("Access Granted");
}else{
    console.log("Access Denied ");
}

/*Intermediate (Test)
1. A student score is stored in a variable : let score = 74;
2.Use if...elseif...else to print
A(>=80)
B(>=70)
C(>=60)
D (>=50)
F (below 50)

*/

let score = 85; // missing declaration

if (score >=80){
    console.log("You have scored an A plain");
}else if(score >=70){
    console.log("You have Scored a B plain");
}else if (score>=60){
    console.log("You have scored a C plain");
}else if(score>=50){
    console.log("You have Scored a D plain ")
}else{
    console.log("You have Failed the Test");
}

/*Ask the user for a number.if it's
Even -print "Even Number"
Odd  -print "Odd Number"
Not a Number -print "Invalid input"
*/

// In this program you when you will get a prompt to enter your number to check if it is odd or even or not a number

//The program will give you a pop up to add the number so when you add it will show you if its even ,odd or Not a Number
let number1 = prompt("Enter your Number :");
number1 = Number(number1);

if (number1 %2==0){
    console.log("Even number");
}else if(isNaN(number1)){
    console.log("Invalid Input");
}else{
    console.log("Odd Number");
}


// Advanced (challenge Accepted) 
// 1.Given Three Numbers ,Write logic to determine and print the largest Number

let a = prompt("Enter the First Number :");
let b = prompt("Enter the Second Number :");
let c = prompt("Enter the third Number :");

console.log(Math.max(a,b,c));  //Math.max will give me the maximum(largest)number of the three numbers

// 2.Write a Program that checks if a password is Strong
// Must be atleast 8 characters
// Must include a number
// Must include an Uppercase
// print "Strong Password" or "Weak Password".

//so this program you will add your password and it will check if its strong or weak password

let password = prompt("Enter your Password:");  //Asking for user input (prompt)
let hasMinLength = password.length>=8;
let hasNumber = /[0-9]/.test(password);
let hasUpperCase = /[A-Z]/.test(password);

//using if condition to pass logic

if (hasUpperCase&& hasNumber&& hasMinLength&& password){
    console.log("Strong Password");

}else{
    console.log("Weak Password");
}

// END OF SECTION 1

console.log("Nice from Kennedy Chukwu")
