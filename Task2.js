// Verilən ədədin neçə rəqəmdən ibarət olduğunu tapan funksiya yaz.
function reqemSayi(number) {
  let say = 0;
  if (number === 0) {
    return 1;
  }
  while (number > 0) {
    say += 1;
    number = Math.floor(number / 10);
  }
  return say;
}
console.log(reqemSayi(1230));
console.log(reqemSayi(1234567892847));
