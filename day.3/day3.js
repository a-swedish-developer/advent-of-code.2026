'use strict'

module.exports = { day3part1Answer, day3part2Answer }

function day3part1Answer({ fs }) {
  const foggyMap = getFoggyMap(fs)

  for (const fm of foggyMap) console.log(fm)

  for (let i = 0; i < foggyMap.length; i++) {
    const row = foggyMap[i]
    const chars = row.split('')
    for (let j = 0; j < chars.length; j++) {
      const currentChar = chars[j]
      console.log(currentChar)

      if (currentChar === '#') {
        for (let l = j + 1; l < chars.length - j; l++) {
          //
        }
      }
    }
  }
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
