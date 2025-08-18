// How to manipulate objects in JavaScript

let Student ={
    sName : "Bhadwa",
    rollNo : 55,
    marks : 99,
}

console.log(Object.keys(Student)); // Output: [ 'sName', 'rollNo', 'marks' ]

Student.grade ="A--";

console.log(Student);
delete Student.marks;

console.log(Student); // Output: { sName: 'Bhadwa', rollNo: 55, grade: 'A--' }




// Function as property of an object
// This object contains properties and a method to calculate interest based on principal, rate, and time
let ClacluateSi={
    prinicipal :10000,
    rate : 5,
    time : 2,
    intrest : function(){
        return (this.prinicipal * this.rate * this.time)

    }
} 


// Functions can be used as properties of an object, allowing you to encapsulate related functionality within the object.
let BankBalance = {
    balance:1000,
    deposit : function(amount)
    {
        this.balance += amount;
        return this.balance
        },
    withdraw : function(amount)
    {
        if(amount > this.balance)
        {
            console.log("Insufficient balance");
            return this.balance;
        }
        this.balance -= amount;
        return this.balance;
    }   
}
console.log(BankBalance.deposit(500)); // Output: 1500
console.log(BankBalance.withdraw(200)); // Output: 1300


// Computed property names
// This allows you to use an expression in square brackets to define a property name dynamically.

let deveLoper= "name";

let Developer = {
    [deveLoper] : "Khsushal",
    role: "Software Engineer",
    age : 25,
    skills : ["JavaScript", "React", "Node.js"],
    getDetails: function() {
        return `${this.name} is ${this.role} and  ${this.age} years old and has skills in ${this.skills.join(", ")}`;
    }
}
console.log(Developer.getDetails()); // Output: Khsushal is 25 years old and has skills in JavaScript, React, Node.js

// Property Shorthand

let brand ="Nike";

let price =25000;


let Shoes = {
    brand,
    price

}

console.log(Shoes); // Output: { brand: 'Nike', price: 25000 }