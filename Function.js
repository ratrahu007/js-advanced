function sum(min ,max) {// function declaration
    // This function calculates the sum of all integers from min to max, inclusive.
    // It uses a for loop to iterate through each integer in the range and adds them to a total.
    let total=0;
    for(let i=min; i<=max;i++){
        total += i;
    }
    return total;
    
}


let tot=sum(1, 10); // returns 55
console.log(tot); // Output: 55

// Function expression
// This is a function expression that defines a function to calculate the sum of integers from min to max.  

let sumUsingExxpression = function (min, max)  {
    let total = 0;
    for (let i = min; i <= max; i++) {
        total += i;
    }   
    return total;
}

let sumUsingExpression = sumUsingExxpression(10, 20);
console.log(sumUsingExpression); // Output: 55

// Arrow function
// This is an arrow function that performs the same operation as the previous functions.
// It uses a concise syntax to define the function and calculate the sum of integers from min to max.
let sumUsingArrowFunction = (min, max) => {
    let total = 0;      
    for (let i = min; i <= max; i++) {
        total += i;
    }
    return total;
}
let sumArrow = sumUsingArrowFunction(11, 30);
console.log(sumArrow); // Output: 55

function greet(name)
{
    return `Hello ${name}`
}

console.log(greet("Rahul")); // Output: Hello Rahul