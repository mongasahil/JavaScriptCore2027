let windows = ["Google", "Amazon", "Youtube"];

let obj = {
  a: 10,
  b: 20,
  c: 30,
};

for (let key in obj) {
  console.log(key); // Get all keys
  console.log(obj[key]); // Get all the values
}
console.log("**************");

for (let ele of windows) {
  console.log(ele);
}
