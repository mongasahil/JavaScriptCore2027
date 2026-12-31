let windows = ["Google", "Amazon", "Youtube"];
console.log(`Size of the array windows is: ${windows.length}`);
let window;
for (let i = 0; i < windows.length; i++) {
  window = windows[i];
  if (window === "Amazon") {
    console.log(`We meet our condition, therefore hit the break`);
    break;
  }
  console.log(` Details of array is ${window}`);
}
