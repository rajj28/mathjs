import { factory } from '../../utils/factory.js'
import { cothNumber } from '../../plain/number/index.js'

const name = 'coth'
const dependencies = ['typed', 'BigNumber', 'Complex']

export const createCoth = /* #__PURE__ */ factory(name, dependencies, ({ typed, BigNumber, Complex }) => {
  /**
   * Calculate the hyperbolic cotangent of a value,
   * defined as `coth(x) = 1 / tanh(x)`.
   *
   * To avoid confusion with the matrix hyperbolic cotangent, this function
   * does not apply to matrices.
   *
   * Syntax:
   *
   *    math.coth(x)
   *
   * Examples:
   *
   *    // coth(x) = 1 / tanh(x)
   *    math.coth(2)         // returns 1.0373147207275482
   *    1 / math.tanh(2)     // returns 1.0373147207275482
   *
   * See also:
   *
   *    sinh, tanh, cosh
   *
   * @param {number | BigNumber | Complex} x  Function input
   * @return {number | BigNumber | Complex} Hyperbolic cotangent of x
   */
  return typed(name, {
    number: cothNumber,
    Complex: x => {
      // For large |re|, cosh(2 * re) overflows in complex.js and yields NaN.
      // The asymptotic limit is sign(re) + 0i.
      if (Math.abs(x.re) > 355) {
        return new Complex(x.re > 0 ? 1 : -1, 0)
      }
      return x.coth()
    },
    BigNumber: x => new BigNumber(1).div(x.tanh())
  })
})
