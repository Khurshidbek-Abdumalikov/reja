function reverseSentence(gap) {
  const words = gap.split(" ");
  const reversedWords = words.map(w => w.split("").reverse().join(""));
  return reversedWords.join(" ");
}

console.log(reverseSentence("we like coding")); // "ew ekil gnidoc"