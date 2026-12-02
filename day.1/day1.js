'use strict'

module.exports = { answerDay1Part1, answerDay1Part2 }

function answerDay1Part1({ fs, howMany = 3 }) {
  const sortedInputIds = getSortedInputs(fs)

  const frequencyArray = getFrequencyArray(sortedInputIds)

  const mostCommonIds = getFirstItems(frequencyArray, howMany).map(
    (item) => item.id,
  )

  return getProductOfArray(mostCommonIds)
}

function answerDay1Part2({ fs, howMany = 3 }) {
  const sortedInputIds = getSortedInputs(fs)

  console.log(getLastItems(sortedInputIds))

  const frequencyArray = getFrequencyArray(sortedInputIds)

  // remove later
  const leastCommonIds = getLastItems(frequencyArray, howMany)
  //   console.log(leastCommonIds)

  //   const leastCommonIds = getLastItems(frequencyArray, howMany).map(
  //     (item) => item.id,
  //   )

  //   console.log(leastCommonIds)

  //   return getProductOfArray(leastCommonIds)
}

function getProductOfArray(arr) {
  let result = 1

  for (let i = 0; i < arr.length; i++) {
    result *= arr[i]
  }

  return result
}

function getLastItems(arr, howMany) {
  // TODO right only last 3

  const last = []
  for (let i = arr.length - 1; i >= 0; i--) {
    last.push(arr[i])
  }

  //   console.log('last', last)

  return last
}

function getFirstItems(arr, howMany) {
  const first = []
  for (let i = 0; i < howMany; i++) {
    first.push(arr[i])
  }
  return first
}

/**
 *
 * @param {number[]} sortedInputIds
 * @returns {{id: number; frequency: number; }[]}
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

  //   console.log(getLastItems(infoArray))

  return infoArray
}

function getSortedInputs(fs) {
  const input = fs.readFileSync(`${__dirname}/day1.input.txt`, {
    encoding: 'utf8',
    flag: 'r',
  })

  return input
    .split('\n')
    .map((item) => parseInt(item))
    .filter((item) => Number.isInteger(item))
    .sort((a, b) => a - b)
}
