for (let i = 1; i <= 10; i++) {
  if (i === 6) {
    for (let j = 0.1; j <= 0.5; j += 0.1) {
      if (j == 0.4) {
        continue;
      }
      console.log(`${i + j}`);
    }
  } else if (i == 8) {
    break;
  }
  console.log(i);
}
console.log(`>> After the for loop`);
