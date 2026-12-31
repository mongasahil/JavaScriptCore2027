let count = 1;
while (count <= 10) {
  if (count % 2 == 0) {
    count++;
    continue;
  }
  console.log(count);
  count++;
}
