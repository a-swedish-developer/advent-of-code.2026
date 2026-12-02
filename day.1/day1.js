'use strict'

module.exports = { answerDay1 }

function answerDay1({ fs, howMany = 3 }) {
  const input = fs.readFileSync(`${__dirname}/day1.input.txt`, {
    encoding: 'utf8',
    flag: 'r',
  })

  const sortedInputIds = input
    .split('\n')
    .map((item) => parseInt(item))
    .sort((a, b) => a - b)

  const frequencyArray = getFrequencyArray(sortedInputIds)

  const mostCommonIds = getItems(frequencyArray, howMany).map((item) => item.id)

  return getProductOfArray(mostCommonIds)
}

function getProductOfArray(arr) {
  let result = 1

  for (let i = 0; i < arr.length; i++) {
    result *= arr[i]
  }

  return result
}

function getItems(arr, howMany) {
  const mostCommon = []
  for (let i = 0; i < howMany; i++) {
    mostCommon.push(arr[i])
  }
  return mostCommon
}

/**
 *
 * @param {number[]} sortedInputIds
 * @returns {const infoArray: {id: number; frequency: number; }[]
 */
function getFrequencyArray(sortedInputIds) {
  const frequencyTable = {}

  for (let i = 0; i < sortedInputIds.length; i++) {
    const current = sortedInputIds[i]

    if (Object.hasOwn(frequencyTable, current)) {
      frequencyTable[current] = frequencyTable[current] + 1
      continue
    }

    frequencyTable[current] = 1
  }

  const frequencyKeys = Object.keys(frequencyTable).map((key) => parseInt(key))
  const infoArray = []

  for (let i = 0; i < frequencyKeys.length; i++) {
    const current = frequencyKeys[i]
    const info = {
      id: current,
      frequency: frequencyTable[current],
    }

    infoArray.push(info)
  }

  infoArray.sort((a, b) => b.frequency - a.frequency)

  return infoArray
}
