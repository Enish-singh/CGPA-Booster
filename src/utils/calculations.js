import { validateNumber } from './validation.js'

const TOLERANCE = 1e-9

export function calculateWeightedAverage(rows) {
  if (!rows.length) return null

  let totalCredits = 0
  let weightedPoints = 0

  for (const { credits, grade } of rows) {
    if (validateNumber(credits, 'credits') || validateNumber(grade, 'grade')) return null

    totalCredits += Number(credits)
    weightedPoints += Number(credits) * Number(grade)
  }

  const average = weightedPoints / totalCredits
  if (![totalCredits, weightedPoints, average].every(Number.isFinite)) return null

  return { average, totalCredits, weightedPoints }
}

export function calculateBooster({ current, target, completed, remaining }) {
  const fields = [
    [current, 'grade'],
    [target, 'grade'],
    [completed, 'credits'],
    [remaining, 'remainingCredits'],
  ]
  if (fields.some(([value, type]) => validateNumber(value, type))) return null

  const currentCgpa = Number(current)
  const targetCgpa = Number(target)
  const completedCredits = Number(completed)
  const remainingCredits = Number(remaining)
  const totalCredits = completedCredits + remainingCredits

  const requiredAverage = (targetCgpa * totalCredits - currentCgpa * completedCredits) / remainingCredits
  const maximumCgpa = (currentCgpa * completedCredits + 10 * remainingCredits) / totalCredits
  if (![totalCredits, requiredAverage, maximumCgpa].every(Number.isFinite)) return null

  return {
    currentCgpa,
    targetCgpa,
    requiredAverage,
    maximumCgpa,
    feasible: requiredAverage <= 10 + TOLERANCE,
  }
}

export function formatRequiredAverage(average) {
  const scaled = Math.max(0, average) * 100
  if (!Number.isFinite(scaled)) return average.toFixed(2)
  return (Math.ceil(scaled - 100 * TOLERANCE) / 100).toFixed(2)
}
