'use strict'

module.exports = { day2part1Answer, day2part2Answer }

function day2part1Answer({ fs }) {
  let totalSteps = 0

  const programInstructions = getProgramInstructions(fs)
  console.log(programInstructions)

  let start = 'r'

  for (let i = 0; i < programInstructions.length; i++) {
    const current = programInstructions[i]

    const steps = doSteps(start, current)
    totalSteps = totalSteps + steps

    start = current

    console.log(current)
    console.log('steps', steps)
    console.log('total', totalSteps)
  }

  //   return totalSteps
}

function day2part2Answer() {}

function doSteps(start = 'r', end) {
  const waypoints = ['r', 'o', 'y', 'g', 'b', 'v', 'R', 'O', 'Y', 'G', 'B', 'V']

  let steps = 0

  const startIndex = waypoints.indexOf(start)
  let endIndex = waypoints.indexOf(end)

  if (endIndex <= startIndex) {
    endIndex = waypoints.indexOf(end.toUpperCase())
  }

  for (let i = startIndex; i < endIndex; i++) {
    steps = steps + 1
  }

  return steps
}

function getProgramInstructions(fs) {
  // obbvb = 16, works
  // roygbv = 11, works
  // vbgyor = 30, works
  // vvvvvv = 35, works

  const input = fs.readFileSync(`${__dirname}/day2input.txt`, {
    encoding: 'utf8',
    flag: 'r',
  })

  return input.split('')
  // .filter((item) => Number.isInteger(item))
}
