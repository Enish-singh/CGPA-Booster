import assert from 'node:assert/strict'
import { test } from 'node:test'
import { calculateBooster, calculateWeightedAverage, formatRequiredAverage } from '../src/utils/calculations.js'
import { validateNumber } from '../src/utils/validation.js'

test('SGPA weights subject grades by credits', () => {
  const result = calculateWeightedAverage([{ credits: '4', grade: '8' }, { credits: '3', grade: '9' }])
  assert.equal(result.average.toFixed(2), '8.43')
  assert.equal(result.totalCredits, 7)
  assert.equal(result.weightedPoints, 59)
})

test('CGPA weights semester SGPAs by credits', () => {
  const result = calculateWeightedAverage([{ credits: '20', grade: '8' }, { credits: '24', grade: '9' }])
  assert.equal(result.average.toFixed(2), '8.55')
  assert.equal(result.totalCredits, 44)
  assert.equal(result.weightedPoints, 376)
})

const projections = [
  ['feasible target', 7.7, 8.5, 40, 40, '9.30', '8.85', true],
  ['impossible target', 7.7, 9.5, 40, 40, '11.30', '8.85', false],
  ['exact maximum', 8, 9, 20, 20, '10.00', '9.00', true],
  ['target below current CGPA', 9, 8, 20, 20, '7.00', '9.50', true],
  ['negative required average', 9, 2, 40, 20, '0.00', '9.33', true],
  ['round required average upward', 8, 8.01, 20, 30, '8.02', '9.20', true],
]

for (const [label, current, target, completed, remaining, display, maximum, feasible] of projections) {
  test(label, () => {
    const result = calculateBooster({ current, target, completed, remaining })
    assert.equal(formatRequiredAverage(result.requiredAverage), display)
    assert.equal(result.maximumCgpa.toFixed(2), maximum)
    assert.equal(result.feasible, feasible)
    if (label === 'negative required average') assert.ok(result.requiredAverage < 0)
  })
}

test('feasibility uses the raw average rather than the nearest displayed CGPA', () => {
  const result = calculateBooster({ current: 8, target: 9.000001, completed: 20, remaining: 20 })
  assert.equal(result.maximumCgpa.toFixed(2), result.targetCgpa.toFixed(2))
  assert.equal(result.feasible, false)
  assert.equal(formatRequiredAverage(result.requiredAverage), '10.01')
})

test('uses a consistent rounding and feasibility tolerance at the maximum', () => {
  const result = calculateBooster({ current: 8, target: 9.0000000001, completed: 20, remaining: 20 })
  assert.equal(result.feasible, true)
  assert.equal(formatRequiredAverage(result.requiredAverage), '10.00')
})

test('allows grade boundaries and decimal grades', () => {
  for (const value of ['0', '10', ' 7.25 ', '.5']) assert.equal(validateNumber(value, 'grade'), '')
  assert.equal(calculateWeightedAverage([{ credits: '1', grade: '0' }]).average, 0)
  assert.equal(calculateBooster({ current: 0, target: 0, completed: 1, remaining: 1 }).requiredAverage, 0)
})

test('rejects blank, nonfinite, malformed, and out-of-range grades', () => {
  for (const grade of ['', ' ', 'NaN', 'Infinity', '1e999', '0xA', '7,5', '11', '-1']) {
    assert.notEqual(validateNumber(grade, 'grade'), '')
    assert.equal(calculateWeightedAverage([{ credits: '4', grade }]), null)
  }
})

test('rejects blank, zero, negative, and fractional credits', () => {
  for (const credits of ['', '0', '-3', '1.5', Infinity]) {
    assert.notEqual(validateNumber(credits, 'credits'), '')
    assert.equal(calculateWeightedAverage([{ credits, grade: '8' }]), null)
  }
  assert.match(validateNumber('0', 'remainingCredits'), /need remaining credits/)
  assert.equal(calculateBooster({ current: 8, target: 9, completed: 20, remaining: 0 }), null)
})

test('guards against empty rows and numeric overflow', () => {
  assert.equal(calculateWeightedAverage([]), null)
  assert.equal(calculateWeightedAverage([{ credits: '1e308', grade: '9' }]), null)
  assert.equal(calculateBooster({ current: 8, target: 9, completed: '1e308', remaining: '1e308' }), null)
})
