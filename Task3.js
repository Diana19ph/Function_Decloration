// 1-dən verilən ədədə qədər olan cüt ədədlərin cəmini hesablayan funksiya yaz.
function sumEvenNumbers(x) {
  let sum = 0;
  for (let i = 1; i <= x; i++) {
    if (i % 2 === 0) {
      sum += i;
    }
  }
  return sum;
}
console.log(sumEvenNumbers(19));
