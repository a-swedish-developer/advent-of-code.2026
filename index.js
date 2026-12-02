'use strict'

// require
const fs = require('fs')
const path = require('path')

const { answerDay1Part1, answerDay1Part2 } = require('./day.1/day1')

console.log('answerDay1Part1', answerDay1Part1({fs, howMany: 3}))
console.log('answerDay1Part2', answerDay1Part2({fs, howMany: 3}))
