'use strict'

module.exports = { answerDay1 }

// const data = fs.readFileSync('./input.txt', { encoding: 'utf8', flag: 'r' });

function answerDay1({ fs }) {
  const input = fs.readFileSync(`${__dirname}/day1.input.txt`, {
    encoding: 'utf8',
    flag: 'r',
  })

  console.log(input)

  const inputAsArray = input.split('\n')
  
  console.log(inputAsArray)

  return 0
}
