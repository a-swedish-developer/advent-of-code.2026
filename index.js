'use strict'

// require
const fs = require('fs')

// const { answerDay1Part1, answerDay1Part2 } = require('./day.1/day1')
const { day2part1Answer, day2part2Answer } = require('./day.2/day2')

// console.log('answerDay1Part1', answerDay1Part1({ fs, howMany: 3 }))
// console.log('answerDay1Part2', answerDay1Part2({ fs, howMany: 3 }))

console.log('day2part1Answer', day2part1Answer({fs}))
console.log('day2part2Answer', day2part2Answer({fs}))
