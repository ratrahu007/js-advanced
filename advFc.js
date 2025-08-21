//example of first-class function in <JavaScript></JavaScript>
let greet = (name)=>{
    console.log(`Hello, ${name}!`);
}

console.log(greet("Rahul")); // Output: Hello, Rahul!

//using of map
let numbers=[1, 2, 3, 4, 5];
let squareNum=()=>{
    return numbers.map((number) => number * number);
}
console.log(squareNum()); // Output: [1, 4, 9, 16, 25]

// using of filter
let filterNum=()=>{
    return numbers.filter((number) => number > 2);
}
console.log(filterNum()); // Output: [3, 4, 5]