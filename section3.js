// STRINGS &STRING METHODS
//Beginner

// 1.Declare a string variable containing your full name .Print
//The length
//The first character
//The last character

let name = "Favour Kendi";   //Declaring a variable containing my full name

console.log(name);           //Accessing the value of the variable
console.log(name.length);    // finding the length of my name 
console.log(name[0]);        //Accessing the first character of my name using indexing
console.log(name[11]);       //Accessing the last character of my name using Indexing
//Nice work, but your last solution in gettting the last index of the characters is correct but weak. If a character is added to the string of checked characters, your solution will fail. Check for an efficient solution

// 2. Write a program to convert a string  to Uppercase  and Lowercase

let animal = "monkey";    //Declaring and assigning a variable to a value

console.log(animal);      // Accesing the value of the variable
console.log(animal.toUpperCase());        //to convert to uppercase we use .toUpperCase
console.log(animal.toLowerCase());        //to convert to lowercase we use .toLowerCase

// Intermediate (Test)
// 1. Given the string  let text = "Javascript is awesome"
// 2. Do the following
// Extract "Javascript" using slice()
// Replace "awesome" with "powerful"
// Check if the script includes "script"

let text = "javascript is awesome";
// Extract "javascript" using slice
 let part = text.slice(0,10);                 //we use .slice()
 console.log(part);

 //Replace "awesome" with "powerful"
 let section = text.replace("awesome", "powerful");         //to replace we use .replace()
 console.log(section);

 //Check if the script includes "script"
 let include = text.includes("script");
 console.log(include);

 // 3.Split the string into an array of words "Learn Javascript Step by Step"   //here you split them word by word
 let separate = "Learn Javascript Step by Step"
 let splitting = separate.split(); //this doesn't split the string into words
 console.log(splitting);

 // 3. method 2

 let splitting1 = separate.split("");
 console.log(splitting);


 //nice work


