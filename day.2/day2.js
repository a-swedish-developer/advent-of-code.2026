'use strict'

module.exports = { day2part1Answer, day2part2Answer }

function day2part1Answer({ fs, waypoints = ['r', 'o', 'y', 'g', 'b', 'v'] }) {
  const programInstructions = getProgramInstructions(fs, waypoints)

  const totalSteps = getTotalSteps(waypoints, programInstructions)

  return totalSteps
}

function day2part2Answer({
  fs,
  waypoints = ['r', 'o', 'y', 'g', 'b', 'v'],
  waypointsMap = {
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
    r: 6,
  },
}) {
  const programInstructions = getProgramInstructions(fs, waypoints)

  // to sort after the most distant waypoints descending
  programInstructions.sort((a, b) => waypointsMap[b] - waypointsMap[a])

  const totalSteps = getTotalSteps(waypoints, programInstructions)

  return totalSteps
}

/**
 *
 * @param {string[]} waypoints
 * @param {string[]} programInstructions
 * @returns {number}
 */
function getTotalSteps(waypoints, programInstructions) {
  let totalSteps = 0

  programInstructions

  let start = waypoints[0]

  for (let i = 0; i < programInstructions.length; i++) {
    const current = programInstructions[i]

    const steps = doSteps(waypoints, start, current)
    totalSteps = totalSteps + steps

    start = current
  }

  return totalSteps
}

/**
 * @param {string[]} waypoints 
 * @param {number} start 
 * @param {number} end 
 * @returns {number}
 */
function doSteps(waypoints, start, end) {
  // example: ['r', 'o', 'y', 'g', 'b', 'v', 'R', 'O', 'Y', 'G', 'B', 'V']
  const waypointsAndNextWaypoints = [
    ...waypoints,
    ...waypoints.map((wp) => wp.toUpperCase()),
  ]

  let steps = 0

  const startIndex = waypointsAndNextWaypoints.indexOf(start)
  let endIndex = waypointsAndNextWaypoints.indexOf(end)

  if (endIndex <= startIndex) {
    endIndex = waypointsAndNextWaypoints.indexOf(end.toUpperCase())
  }

  for (let i = startIndex; i < endIndex; i++) {
    steps = steps + 1
  }

  return steps
}

/**
 * @param {*} fs 
 * @param {string[]} waypoints 
 * @returns {string[]}
 */
function getProgramInstructions(fs, waypoints) {
  const input = fs.readFileSync(`${__dirname}/day2input.txt`, {
    encoding: 'utf8',
    flag: 'r',
  })

  return input.split('').filter((str) => waypoints.includes(str))
}
