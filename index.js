"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let myNum = 100;
let myFname = "ajay kumar";
// console.log(typeof myNum); // number
// console.log(typeof myNum.toString()); // string
let val = Math.sqrt(16);
// console.log("Value", val);
let nanValue = NaN;
// console.log(typeof nanValue);
let fname = "Ajay";
let lname = " kumar";
let fullname = fname + lname;
// console.log(fullname.toLocaleUpperCase());
// console.log(fullname.toLocaleLowerCase());
///////////////////////////////////////////
function isEven(a) {
    return a % 2 === 0;
}
// console.log(isEven(8));
////////////////////////////////////////////
let num1 = 20;
num1 = "ajay";
// console.log(num1);
///////////////////////////////////////////////////
let num2;
num2 = 12;
num2 = "Ajay";
if (typeof num2 === "number") {
    console.log(num2 + 5);
}
else if (typeof num2 === "string") {
    console.log(num2.toLocaleUpperCase());
}
let mynam = "ajay";
mynam = 85;
console.log(mynam);
////////////////
const number1 = [1, 2, 3, 4, 5];
console.log(number1);
////////////////
const number2 = new Array(1, 2, 3, 4, 5);
console.log(number2);
////////////////
const number3 = Array.of("a", "b", "c");
console.log(number3);
//# sourceMappingURL=index.js.map