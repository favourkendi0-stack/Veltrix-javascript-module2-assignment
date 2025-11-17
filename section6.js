// Beginner
//Print numbers from 1 to 10

for (let i = 1; i <= 10; i++) {
  console.log(i);
}


// 2. Print all even numbers from 1 to 20

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}


// INTERMEDIATE
//Given:

let fruits = ["Apple", "Banana", "Mango"];

// 1.print each fruit

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}


// 2. Loop numbers 1-100 and print only numbers >50

for (let i = 1; i <= 100; i++) {
  if (i > 50) {
    console.log(i);
  }
}


//ADVANCED
// 1. Find the sum of all numbers in an array

let numbers = [4, 7, 1, 9, 3];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}

console.log(sum);


// 2. Reverse an array manually (no reverse())

let arr = [1, 2, 3, 4, 5];
let reversed = [];

for (let i = arr.length - 1; i >= 0; i--) {
  reversed.push(arr[i]);
}

console.log(reversed);

//Rockstar Coder
