'use strict'

module.exports = { day2part1Answer, day2part2Answer }

// https://adventofcode.com/2026/day/2

// obbvb
// should be 16

function day2part1Answer({ fs }) {
  const waypoints = ['r', 'o', 'y', 'g', 'b', 'v']

  let totalSteps = 0

  const programInstructions = ['o', 'b'] // getProgramInstructions(fs)

  // actually should be 4
  // actually, distance

  // distance to next
  // index of next

  // well no, works for first
  // minus first

  // how many steps until
  let start = 'r'

  for (let i = 0; i < programInstructions.length; i++) {
    const current = programInstructions[i]
    
    const steps = doSteps(start, current)
    totalSteps = totalSteps + steps

    start = current

    console.log('total', totalSteps)
  }

  return totalSteps
}

function day2part2Answer() {}

function doSteps(start = 'r', end) {
  const waypoints = ['r', 'o', 'y', 'g', 'b', 'v']

  let steps = 0

  const startIndex = waypoints.indexOf(start)
  const endIndex = waypoints.indexOf(end)

  for (let i = startIndex; i < endIndex; i++) {
    steps = steps + 1
  }

  return steps
}

function getProgramInstructions(fs) {
  return 'obbvb'.split('')
}
