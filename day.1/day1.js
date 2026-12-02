'use strict'

module.exports = { answerDay1 }

function answerDay1({ fs }) {
  const input = fs.readFileSync(`${__dirname}/day1.input.txt`, {
    encoding: 'utf8',
    flag: 'r',
  })

  const inputAsArray = input.split('\n').map((item) => parseInt(item))

  console.log(inputAsArray)

  return 0
}
