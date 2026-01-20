const factoralOfNumber = require('../factorial/index')
const ratioOfTwoNumbers = require('../ratio/index')

function ratioAndFactorial(num1, num2, num) {
  const ratio = ratioOfTwoNumbers(num1, num2)
  const factorial = factoralOfNumber(num)
  return {ratio, factorial}
}

module.exports = ratioAndFactorial
