function checkContent(a, b) {
  if (a.length !== b.length) return false;

  const sortedA = a.split('').sort().join('');
  const sortedB = b.split('').sort().join('');

  return sortedA === sortedB;
}

console.log(checkContent("mitgroup", "gmtiprou"));
console.log(checkContent("mitgroup", "mitgroup1"));