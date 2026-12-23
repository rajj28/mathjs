import assert from 'assert'
import math from '../../../src/defaultInstance.js'

const zeta = math.zeta

function approxEqual (actual, expected, epsilon = 1e-12) {
  assert.ok(
    Math.abs(actual - expected) < epsilon,
    `${actual} ~= ${expected} (epsilon: ${epsilon})`
  )
}

describe('reported-bug-3766: zeta accuracy for negative arguments', function () {
  it('should return zero at negative even integers', function () {
    approxEqual(zeta(-6), 0)
    approxEqual(zeta(-8), 0)
  })

  it('should be accurate between -9.5 and -3', function () {
    approxEqual(zeta(-7.5), 0.00326903957260022)
    approxEqual(zeta(-9.0686), -0.00775027580602894)
  })

  it('should keep nearby values accurate', function () {
    approxEqual(zeta(-0.5), -0.2078862249773549)
    approxEqual(zeta(-2.5), 0.00851692877785033)
    approxEqual(zeta(0.5), -1.4603545088095868)
  })
})
