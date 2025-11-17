//Beginner
// 1. Write a switch statement that prints the name of the day when given a number from 1-7 (Sunday -Monday)

let day =Number(prompt("Enter the number of the Day :"));



switch(day){
    case 1:
    console.log("Sunday");
    break;

    case 2:
    console.log(" Monday");
    break;

    case 3:
    console.log("Tuesday");
    break;

    case 4:
    console.log("Wednesday");
    break;

    case 5:
    console.log("Thursday");
    break;

    case 6:
    console.log("Friday");
    break;

    case 7:
    console.log("Saturday");
    break;

    default:
        console.log("Invalid Number ! Enter a Number from 1-7");
    

}

// Intermediate (Test)

// 1. Create a Variable trafficLight and assign a value "yellow"

//Use switch to print what the trafficLight should print :
//"Stop"
//"Get Ready"
// "Go"

let trafficLight = "yellow";


switch(trafficLight){
    case "yellow":
    console.log("Get Ready");
    break;

    case "Red":
    console.log("Stop");
    break;

    case "green":
    console.log("Go");
    break;

    default:
        console.log("Invalid  trafficLight Color ! Try another color");

}

// Advanced (Challenge Accepted)

// 1. Write a switch program that takes a fruit name and prints its price :
// Apple -200
// Banana -150
// Orange -100
// Default - "Fruit not available"

let fruit = prompt("Enter the name of the fruit :");

switch (fruit){
    case "apple":
        console.log("The price is 200 Shillings");
        break;

    case "banana":
        console.log("The price is 150 Shillings");
        break;

    case "orange":
        console.log("The price is 100 shillings");
        break;


    default:
        console.log("Fruit is not Available");

    
}

//This is impressive, 
console.log("Kennedy Chukwu says your a Rockstar Coder")
