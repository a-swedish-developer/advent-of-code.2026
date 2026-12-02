'use strict'

module.exports = { answerDay1 }

function answerDay1({ fs }) {
  const input = fs.readFileSync(`${__dirname}/day1.input.txt`, {
    encoding: 'utf8',
    flag: 'r',
  })

  const sortedInputIds = input
    .split('\n')
    .map((item) => parseInt(item))
    .sort((a, b) => a - b)

  console.log(sortedInputIds)

  const frequencyTable = {}

  for (let i = 0; i < sortedInputIds.length; i++) {
    const current = sortedInputIds[i]

    if (Object.hasOwn(frequencyTable, current)) {
      frequencyTable[current] = frequencyTable[current] + 1
      continue
    }

    frequencyTable[current] = 1
  }

  console.log(frequencyTable)

  const frequencyKeys = Object.keys(frequencyTable)
  const infoArray = []

  for (let i = 0; i < frequencyKeys.length; i++) {
    const current = frequencyKeys[i]
    const info = {
      id: current,
      frequency: frequencyTable[current],
    }

    infoArray.push(info)
  }

  infoArray.sort((a, b) => b.frequency-a.frequency)

  console.log(infoArray)

  return 0
}
