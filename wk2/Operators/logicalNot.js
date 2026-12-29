let firstName = "Rob";
let lastName;
if (firstName) {
  console.log(firstName);
}
if (!lastName) {
  console.log(`Given value: ${typeof lastName} is not a valid data`);
} else {
  console.log(`Given value: ${typeof lastName} is a valid data`);
}
