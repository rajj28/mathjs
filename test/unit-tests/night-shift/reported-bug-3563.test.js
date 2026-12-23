// test parse: unary percentage followed by a spaced + or -
import assert from 'assert'
import math from '../../../src/defaultInstance.js'

import { approxEqual } from '../../../tools/approx.js'

describe('reported-bug-3563', function () {
  it('should read a unary percentage followed by a spaced plus as addition, not modulo', function () {
    // Before the fix, '10% + 20%' was parsed as 10 mod (+20%) and returned 0.
    // A percentage on the right is taken of the left operand (as in 100 + 10% = 110):
    // 10% = 0.1, so 0.1 + 0.1 * 0.2 = 0.12
    const result = math.evaluate('10% + 20%')
    assert.notStrictEqual(result, 0)
    approxEqual(result, 0.12)
  })

  it('should read a unary percentage followed by a spaced minus as subtraction', function () {
    approxEqual(math.evaluate('10% - 5'), -4.9)
  })

  it('should keep unary percentage with addition of a plain number', function () {
    approxEqual(math.evaluate('100+3%'), 103)
    approxEqual(math.evaluate('3% + 100'), 100.03)
  })

  it('should keep binary modulo for an unspaced percentage followed by a sign', function () {
    assert.strictEqual(math.evaluate('3%+100'), 3)
  })
})
