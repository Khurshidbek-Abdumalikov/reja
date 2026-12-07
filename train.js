// homework

function raqam(str) {
  let count = 0;

  for (const son of str) {
    if (son >= '0' && son <= '9') {
      count++;
    }
  }
  return count;
}
console.log(raqam("ad2a232354y79wet0sfgb9"));