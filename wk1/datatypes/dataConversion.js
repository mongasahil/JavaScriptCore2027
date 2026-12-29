let val1 = "5";
let val2 = "5.5";
let val3 = "11.12";
console.log(`The type of val1:${typeof val1}`); // String
console.log(`Teh type of val2: ${typeof val2}`); // String

// Convert string to Number
numVal1 = parseInt(val1);
numVal2 = parseFloat(val2);
numVal3 = +val3;
console.log(
  `The type of numVal1: ${typeof numVal1}, and the value will be : ${numVal1}`,
); // number
console.log(
  `The type of numVal2: ${typeof numVal2}, and the value will be : ${numVal2}`,
); // number

console.log(
  `The type of numVal3: ${typeof numVal3}, and the value will be : ${numVal3}`,
);

let strVal = numVal1.toString();
console.log(
  `The type of numVal3: ${typeof strVal}, and the value will be : ${strVal}`,
);
