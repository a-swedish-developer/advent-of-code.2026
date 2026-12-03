'use strict'

module.exports = { day3part1Answer, day3part2Answer }

function day3part1Answer({ fs }) {
  const foggyMap = getFoggyMap(fs)
  
  for (const fm of foggyMap) console.log(fm)
}

function day3part2Answer({ fs }) {}

function getFoggyMap(fs) {
  return `
#.###
.##.#
##.##
.#.#.
.##.#
`
    .split('\n')
    .filter((row) => row != '')
}
