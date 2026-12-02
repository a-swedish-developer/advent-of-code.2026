'use strict'

module.exports = { answerDay1 }

function answerDay1({ fs }) {
  const input = fs.readFileSync(`${__dirname}/day1.input.txt`, {
    encoding: 'utf8',
    flag: 'r',
  })

  const sortedInputNumbers = input
    .split('\n')
    .map((item) => parseInt(item))
    .sort((a, b) => a - b)

  console.log(sortedInputNumbers)

  const frequencyTable = {}

  //   const object = {
  //     prop: 'exists',
  //   }

  //   console.log(Object.hasOwn(object, 'prop'))
  //   // Expected output: true

  //   console.log(Object.hasOwn(object, 'toString'))
  //   // Expected output: false

  //   console.log(Object.hasOwn(object, 'undeclaredPropertyValue'))
  //   // Expected output: false

  for (let i = 0; i < sortedInputNumbers.length; i++) {
    const current = sortedInputNumbers[i]

    if (Object.hasOwn(frequencyTable, current)) {
      frequencyTable[current] = frequencyTable[current] + 1
      continue
    }

    frequencyTable[current] = 1
  }

  console.log(frequencyTable)

  return 0
}
