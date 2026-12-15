// aylantir('salom')

//==========================================================

function findDoublers(soz) {
  for (let i = 0; i < soz.length; i++) {
    if (soz.slice(i + 1).includes(soz[i])) {
      return true
    }
  }
  return false
}

const result = findDoublers('sslom')
console.log(result)