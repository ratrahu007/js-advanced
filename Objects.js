// // How to manipulate objects in JavaScript

// let Student ={
//     sName : "Bhadwa",
//     rollNo : 55,
//     marks : 99,
// }

// console.log(Object.keys(Student)); // Output: [ 'sName', 'rollNo', 'marks' ]

// Student.grade ="A--";

// console.log(Student);
// delete Student.marks;

// console.log(Student); // Output: { sName: 'Bhadwa', rollNo: 55, grade: 'A--' }




// // Function as property of an object
// // This object contains properties and a method to calculate interest based on principal, rate, and time
// let ClacluateSi={
//     prinicipal :10000,
//     rate : 5,
//     time : 2,
//     intrest : function(){
//         return (this.prinicipal * this.rate * this.time)

//     }
// } 


// // Functions can be used as properties of an object, allowing you to encapsulate related functionality within the object.
// let BankBalance = {
//     balance:1000,
//     deposit : function(amount)
//     {
//         this.balance += amount;
//         return this.balance
//         },
//     withdraw : function(amount)
//     {
//         if(amount > this.balance)
//         {
//             console.log("Insufficient balance");
//             return this.balance;
//         }
//         this.balance -= amount;
//         return this.balance;
//     }   
// }
// console.log(BankBalance.deposit(500)); // Output: 1500
// console.log(BankBalance.withdraw(200)); // Output: 1300


// // Computed property names
// // This allows you to use an expression in square brackets to define a property name dynamically.

// let deveLoper= "name";

// let Developer = {
//     [deveLoper] : "Khsushal",
//     role: "Software Engineer",
//     age : 25,
//     skills : ["JavaScript", "React", "Node.js"],
//     getDetails: function() {
//         return `${this.name} is ${this.role} and  ${this.age} years old and has skills in ${this.skills.join(", ")}`;
//     }
// }
// console.log(Developer.getDetails()); // Output: Khsushal is 25 years old and has skills in JavaScript, React, Node.js

// // Property Shorthand

// let brand ="Nike";

// let price =25000;


// let Shoes = {
//     brand,
//     price

// }

// console.log(Shoes); // Output: { brand: 'Nike', price: 25000 }

// let student ={
//     name :"Kiran",
//     subjects : {
//         math:90,
//         science: 65
//     }
// };

// let refStudent =student;

// console.log(refStudent); // Output: { name: 'Kiran', subjects: { math: 90, science: 65 } }

// let shalloStudent = {...student};
// shalloStudent.subjects,math=100;
// console.log(shalloStudent); // Output: { name: 'Kiran', subjects: { math: 100, science: 65 } }
// console.log(student); // Output: { name: 'Kiran', subjects: { math: 90, science: 65 } }

// let deepStudent = JSON.parse(JSON.stringify(student));
// deepStudent.subjects.math = 100;
// console.log(deepStudent);



//Optiona l Chaining and Nullish Coalescing
// Optional chaining allows you to safely access deeply nested properties without having to check if each level exists.
// Nullish coalescing allows you to provide a default value when the left-hand side is null or undefined.
// let user1 = {
//     name :"Riya",
//     address :{city : "Pune ", state : "Maharashtra"}

// }

// let user2 = {
//     name :"Siya"
// }

// console.log(user1.address?.city?? "City not found"); // Output: Pune
// console.log(user2.address?.city?? "City not found"); // Output: Address not found



//object destructuring
// let person = {
//     name: "John",
//     age: 30,    
// };

// let { name, age } = person;
// console.log(name); // Output: John
// console.log(age);  // Output: 30


// let person2 = {
//     name: "Jane",
//     age: 25,
//     address: { 
//         city: "New York",
//         country: "USA"
// }
// }

// let { name: personName, address: { city, country } } = person2;
// console.log(personName);
// console.log(city);    // Output: New York
// console.log(country); // Output: USA


function fullName(city, country) {
  console.log(this.firstName + " " + this.lastName + " from " + city + ", " + country);
}

const person1 = { firstName: "Rahul", lastName: "Rathod" };
const person2 = { firstName: "Aditi", lastName: "Patel" };
const person3 = { firstName: "Khushal", lastName: "Sharma" };

// 🔥 Run same function for all objects (no need to copy function inside them)
fullName.call(person1, "Mumbai", "India");   
fullName.call(person2, "Delhi", "India");    
fullName.call(person3, "Berlin", "Germany");



function printDetails(year,age)
{
    console.log(`Name: ${this.name}, Age: ${age}, City: ${this.city}, Year: ${year}`);
    
}

let s1= {name: "Riya", city: "Pune"};
let s2= {name: "Siya", city: "Mumbai"};     
let s3= {name: "Kiran", city: "Delhi"};

printDetails.call(s1,  25,2025); // Output: Name: Riya, Age: 25, City: Pune
printDetails.bind(s2,  30,2009)(); // Output: Name: Siya, Age: 30, City: Mumbai
printDetails.apply(s3, [28,2021]); // Output: Name: Kiran, Age: 28, City: Delhi