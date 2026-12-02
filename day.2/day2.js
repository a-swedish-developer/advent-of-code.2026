'use strict'

module.exports = { day2part1Answer, day2part2Answer }

// Starting at a red waypoint
// that was in part 1 too

// TODO waypoints default arr
function day2part1Answer({ fs }) {
  let totalSteps = 0

  const programInstructions = getProgramInstructions(fs)

  let start = 'r'

  for (let i = 0; i < programInstructions.length; i++) {
    const current = programInstructions[i]

    const steps = doSteps(start, current)
    totalSteps = totalSteps + steps

    start = current
  }

  return totalSteps
}

function day2part2Answer({ fs }) {
  const programInstructions = getProgramInstructions(fs)

  const waypointsMap = {
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
    r: 6,
  }

  const waypoints = ['r', 'o', 'y', 'g', 'b', 'v']

  console.log(programInstructions)

  // to sort after the most distant waypoints descending
  programInstructions.sort((a, b) => waypointsMap[b] - waypointsMap[a])

  console.log(programInstructions)

  const totalSteps = getTotalSteps(waypoints, programInstructions)

  return totalSteps
}

function getTotalSteps(waypoints, programInstructions) {
  let totalSteps = 0

  programInstructions

  let start = waypoints[0]

  for (let i = 0; i < programInstructions.length; i++) {
    const current = programInstructions[i]

    const steps = doSteps(start, current)
    totalSteps = totalSteps + steps

    start = current
  }

  return totalSteps
}

function doSteps(start = 'r', end) {
  // TODO param see above, ... pattern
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
  // TODO låt stå
  // obbvb = 16, works
  // roygbv = 11, works
  // vbgyor = 30, works
  // vvvvvv = 35, works

  //   return 'rr' // 12
  //   return 'r' // 6

  //   const input = fs.readFileSync(`${__dirname}/day2input.txt`, {
  //     encoding: 'utf8',
  //     flag: 'r',
  //   })

  // The program vrvbvg could be rearranged into rvvvbg, a total distance of 33.
  const input = 'vrvbvg'

  return input
    .split('')
    .filter((str) => ['r', 'o', 'y', 'g', 'b', 'v'].includes(str))
}
