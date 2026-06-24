// Verilən ədədin tərsini tapan funksiya yaz.
// I hal ("ededin tersi 1/x")
function reverse(x) {
  if (a === 0) {
    return "Sifirin tersi yoxdur";
  }
  return 1 / x;
}
let a = prompt("eded daxil edin");
console.log(reverse(a));

// II hal (Reqemlerin tersi While loop)
function reversefind(number) {
  let reverse = 0;
  while (number > 0) {
    let qaliq = number % 10;
    reverse = reverse * 10 + qaliq;
    number = Math.floor(number / 10);
  }
  return reverse;
}
console.log(reversefind(2123));
console.log(reversefind(2129889999993));
