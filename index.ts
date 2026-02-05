let myNum: number = 100;
let myFname: string = "ajay kumar";

// console.log(typeof myNum); // number
// console.log(typeof myNum.toString()); // string

let val: number = Math.sqrt(16);
// console.log("Value", val);
let nanValue: number = NaN;
// console.log(typeof nanValue);

let fname: string = "Ajay";
let lname: string = " kumar";
let fullname: string = fname + lname;
// console.log(fullname.toLocaleUpperCase());
// console.log(fullname.toLocaleLowerCase());

///////////////////////////////////////////
function isEven(a: number): boolean {
  return a % 2 === 0;
}

// console.log(isEven(8));
////////////////////////////////////////////

let num1: any = 20;
num1 = "ajay";
// console.log(num1);
///////////////////////////////////////////////////
let num2: unknown;
num2 = 12;
num2 = "Ajay";

if (typeof num2 === "number") {
  console.log(num2 + 5);
} else if (typeof num2 === "string") {
  console.log(num2.toLocaleUpperCase());
}

let mynam: unknown = "ajay";
mynam = 85;
console.log(mynam);
////////////////
const number1: number[] = [1, 2, 3, 4, 5];
console.log(number1);
////////////////
const number2: number[] = new Array(1, 2, 3, 4, 5);
console.log(number2);
////////////////
const number3 = Array.of("a", "b", "c");
console.log(number3);
