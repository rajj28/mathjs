import { isInteger } from '../../utils/number.js'
import { product } from '../../utils/product.js'

export function combinationsNumber (n, k) {
  if (!isInteger(n) || n < 0) {
    throw new TypeError('Positive integer value expected in function combinations')
  }
  if (!isInteger(k) || k < 0) {
    throw new TypeError('Positive integer value expected in function combinations')
  }
  if (k > n) {
    throw new TypeError('k must be less than or equal to n')
  }

  const nMinusk = n - k

  let answer = 1
  const firstnumerator = (k < nMinusk) ? nMinusk + 1 : k + 1
  let nextdivisor = 2
  const lastdivisor = (k < nMinusk) ? k : nMinusk
  // balance multiplications and divisions to try to keep intermediate values
  // in exact-integer range as long as possible
  for (let nextnumerator = firstnumerator; nextnumerator <= n; ++nextnumerator) {
    answer *= nextnumerator
    while (nextdivisor <= lastdivisor && answer % nextdivisor === 0) {
      answer /= nextdivisor
      ++nextdivisor
    }
  }
  // for big n, k, floating point may have caused weirdness in remainder
  if (nextdivisor <= lastdivisor) {
    answer /= product(nextdivisor, lastdivisor)
  }
  if (!isFinite(answer) || answer === 0) {
    // The balanced loop above can overflow intermediate values for large n and k.
    // Recompute with a recurrence that keeps intermediate values bounded by the result.
    const kk = Math.min(k, n - k)
    answer = 1
    for (let i = 1; i <= kk; ++i) {
      const numerator = n - kk + i
      if (answer > Number.MAX_VALUE / numerator) {
        answer = (answer / i) * numerator
      } else {
        answer = (answer * numerator) / i
      }
    }
  }
  return answer
}
combinationsNumber.signature = 'number, number'
