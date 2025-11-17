// ARRAY AND ARRAY METHODS
//Create an Array of 5 colors: .Log
//The first color

const colors = ["black" ,"yellow" ,"white" ,"green" ,"red"];   //Array of 5 colors
console.log(colors);            //Displaying the colors
console.log(colors[0]);        //Accessing the first color using indexing

// The last Color
console.log(colors[4]); //this code works, but not efficient. When the length of the the array increases or decreases, the code produces a wrong result.

// The Array Length

console.log(colors.length);

//Add a new color to the end using push()
console.log(colors.push("pink")); //push before you print next time.
console.log(colors);        //To check if the color has been added

// Remove the first color using shift()  
console.log(colors.shift("black")); //remove from array before you print.
console.log(colors);     //Check if the color has been removed

//intermediate (Test)
// 1.Given: let nums = [4,8,2,15,23,7];
//2.Write logic to :
// sort the array

let nums = [4, 8, 2, 15, 23, 7];

// Sort in ascending order
nums.sort((a, b) => a - b);

console.log(nums); 

// Filter Numbers greater than 10
let num1 = [4, 12, 7, 20, 9, 15];

let result = num1.filter(num => num > 10);

console.log(result); // [12, 20, 15]

// 3. Multiply  each number by 2 using for-loop

let multiplied = [];

for (let i = 0; i < nums.length; i++) {
  multiplied.push(nums[i] * 2);
}

console.log(multiplied);


// 4. combine two arrays into one

let a = ["A", "B"];
let b = ["C", "D"];

let combined = a.concat(b);
console.log(combined);


// ADVANCED
// Count how many times a value appears in an array

let arr = [1, 2, 3, 2, 4, 2, 5];
let target = 2;
let count2 = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === target) {
    count2++;
  }
}

console.log(count2);  // Output: 3

//Great work, rockstar coder

