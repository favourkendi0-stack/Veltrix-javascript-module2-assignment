// LOOPS (WHILE LOOP)
//BEGINNER
//1. print numbers from 1 to 5

let i = 1;

while (i <= 5) {
  console.log(i);
  i++;
}


//INTERMEDIATE
// 1. Count down from 10 to 1

let n = 10;

while (n >= 1) {
  console.log(n);
  n--;
}


// 2. Keep adding numbers until sum reaches 100

let total = 0;
let x = 1;

while (total < 100) {
  total += x;
  x++;
}

console.log(total);

// ADVANCED
//Given

let text = "banana";

// Count how many times "a" appears

let index = 0;
let count = 0;

while (index < text.length) {
  if (text[index] === "a") {
    count++;
  }
  index++;
}

console.log(count);

// Bonus Advanced Logical Question
//Remove all falsy values from this array




let arr2 = [0, 1, false, 2, "", 3, null, "Hello"];
let clean = [];

for (let i = 0; i < arr2.length; i++) {
  if (arr2[i]) {
    clean.push(arr2[i]);
  }
}

console.log(clean);


//Rockstar coder
