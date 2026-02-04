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
function isEven(a:number):boolean {
    return a%2===0
}

console.log(isEven(7));
//