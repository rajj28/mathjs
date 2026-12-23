import { factory } from '../../utils/factory.js'

const name = 'corr'
const dependencies = ['typed', 'matrix', 'mean', 'sqrt', 'sum', 'add', 'subtract', 'multiply', 'pow', 'divide']

export const createCorr = /* #__PURE__ */ factory(name, dependencies, ({ typed, matrix, mean, sqrt, sum, add, subtract, multiply, pow, divide }) => {
  /**
   * Compute the correlation coefficient of a two list with values, For matrices, the matrix correlation coefficient is calculated.
   *
   * Syntax:
   *
   *     math.corr(A, B)
   *
   * Examples:
   *
   *     math.corr([1, 2, 3, 4, 5], [4, 5, 6, 7, 8])     // returns 1
   *     math.corr([1, 2.2, 3, 4.8, 5], [4, 5.3, 6.6, 7, 8])     //returns 0.9569941688503644
   *     math.corr([[1, 2.2, 3, 4.8, 5], [4, 5.3, 6.6, 7, 8]],[[1, 2.2, 3, 4.8, 5], [4, 5.3, 6.6, 7, 8]])   // returns [1,1]
   *
   * See also:
   *
   *     median, mean, min, max, sum, prod, std, variance
   *
   * @param {Array | Matrix} A The first array or matrix to compute correlation coefficient
   * @param {Array | Matrix} B The second array or matrix to compute correlation coefficient
   * @return {*} The correlation coefficient
   */
  return typed(name, {
    'Array, Array': function (A, B) {
      return _corr(A, B)
    },
    'Matrix, Matrix': function (A, B) {
      const res = _corr(A.toArray(), B.toArray())
      return Array.isArray(res) ? matrix(res) : res
    }
  })
  /**
   * Calculate the correlation coefficient between two arrays or matrices.
   * @param {Array | Matrix} A
   * @param {Array | Matrix} B
   * @return {*} correlation coefficient
   * @private
   */
  function _corr (A, B) {
    const correlations = []
    if (Array.isArray(A[0]) && Array.isArray(B[0])) {
      if (A.length !== B.length) {
        throw new SyntaxError('Dimension mismatch. Array A and B must have the same length.')
      }
      for (let i = 0; i < A.length; i++) {
        if (A[i].length !== B[i].length) {
          throw new SyntaxError('Dimension mismatch. Array A and B must have the same number of elements.')
        }
        correlations.push(correlation(A[i], B[i]))
      }
      return correlations
    } else {
      if (A.length !== B.length) {
        throw new SyntaxError('Dimension mismatch. Array A and B must have the same number of elements.')
      }
      return correlation(A, B)
    }
  }
  function correlation (A, B) {
    const n = A.length
    if (n === 0) {
      return NaN
    }
    const meanX = mean(A)
    const meanY = mean(B)
    const deviationsX = A.map(x => subtract(x, meanX))
    const deviationsY = B.map(y => subtract(y, meanY))
    const numerator = sum(deviationsX.map((x, index) => multiply(x, deviationsY[index])))
    const sumXSquare = sum(deviationsX.map(x => pow(x, 2)))
    const sumYSquare = sum(deviationsY.map(y => pow(y, 2)))
    const centered = divide(numerator, sqrt(multiply(sumXSquare, sumYSquare)))

    // Keep the legacy raw-moment result when it agrees with the centered
    // result, so existing exact floating-point results stay unchanged.
    const sumX = sum(A)
    const sumY = sum(B)
    const sumXY = A.reduce((acc, x, index) => add(acc, multiply(x, B[index])), 0)
    const rawSumXSquare = sum(A.map(x => pow(x, 2)))
    const rawSumYSquare = sum(B.map(y => pow(y, 2)))
    const rawNumerator = subtract(multiply(n, sumXY), multiply(sumX, sumY))
    const rawDenominator = sqrt(multiply(subtract(multiply(n, rawSumXSquare), pow(sumX, 2)), subtract(multiply(n, rawSumYSquare), pow(sumY, 2))))
    const raw = divide(rawNumerator, rawDenominator)
    const rawNumber = Number(raw)
    const centeredNumber = Number(centered)
    if (Number.isFinite(rawNumber) && Math.abs(rawNumber - centeredNumber) <= 1e-12) {
      return raw
    }
    return centered
  }
})
