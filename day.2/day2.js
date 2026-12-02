'use strict'

module.exports = { day2part1Answer, day2part2Answer }

// https://adventofcode.com/2026/day/2

// obbvb
// should be 16

function day2part1Answer({fs}) {
  const waypointsMap = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
  }

  let steps = 0

  const programInstructions = ['o', 'b',] // getProgramInstructions(fs)

  for (let i = 0; i < programInstructions.length; i++) {
    const current = programInstructions[i]
    steps = steps + waypointsMap[current]
  }

  return steps
}

function day2part2Answer() {}

function getProgramInstructions(fs) {
    return 'obbvb'.split('')
}
