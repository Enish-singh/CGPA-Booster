const decimalPattern = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i

export function validateNumber(input, type) {
  const value = String(input ?? '').trim()

  if (!value) return 'Enter a value.'
  if (!decimalPattern.test(value) || !Number.isFinite(Number(value))) {
    return 'Enter a finite number.'
  }

  const number = Number(value)
  if (type === 'credits' || type === 'remainingCredits') {
    if (type === 'remainingCredits' && number === 0) {
      return 'You need remaining credits to use this planner.'
    }
    if (!Number.isInteger(number) || number <= 0) {
      return 'Enter a positive whole number.'
    }
  } else if (number < 0 || number > 10) {
    return 'Enter a grade between 0 and 10.'
  }

  return ''
}
