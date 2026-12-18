function countVowels(text) {
  const vowels = "aeiouAEIOU";
  let count = 0;

  for (const letter of text) {
    if (vowels.includes(letter)) {
      count++;
    }
  }

  return count;
}
console.log(countVowels("staaaring")); 
console.log(countVowels("Hello World"));