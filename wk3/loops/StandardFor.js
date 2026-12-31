// for (let i = 0; i <= 10; i++) {
//   console.log(i);
// }
// Advance use case with an Array
let arr = ["Apple", 10, "Orange", 20, "Grapes", 30];
let sum = 0;
console.log(`Lenght of the array is: ${arr.length}`); // 6
for (let i = 0; i < arr.length; i++) {
  let value = arr[i];
  if (typeof value === "string") {
    continue;
  }
  sum += value;
  console.log(`${arr[i]} its type is ${typeof value}`);
}
console.log(`Total sum is ${sum}`);
