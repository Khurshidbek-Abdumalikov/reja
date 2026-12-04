// homework


function countLetter(letter, word) {
  let count = 0;
  for (const character of word) {
    if (character === letter) {
      count++;
    }
  }
  return count;
}

console.log(countLetter("e", "engineer"));