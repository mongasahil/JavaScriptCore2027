let err = "DataValidation";
if (err === "Error") {
  console.log(`>> Retry ...`);
} else if (err === "Assertion Error") {
  console.log(`>> Fail the test`);
} else if (err === "DataValidation") {
  console.log(`>> Read the test data file`);
} else {
  console.log(`>> Print the error message`);
}
