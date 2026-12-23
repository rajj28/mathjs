import assert from 'assert'
import math from '../../../src/defaultInstance.js'

function assertRelative (actual, expected, tolerance = 1e-10) {
  assert.ok(Number.isFinite(actual), `expected a finite number, got ${actual}`)
  assert.ok(
    Math.abs(actual - expected) <= tolerance * Math.abs(expected),
    `expected ${actual} to be within ${tolerance} of ${expected}`
  )
}

describe('combinations large results', function () {
  it('should return finite values for large combinations that fit in a number', function () {
    assertRelative(math.combinations(280, 139), 9.189269586344626e82)
    assertRelative(math.combinations(300, 150), 9.375970277282745e88)
    assertRelative(math.combinations(1000, 500), 2.7028824094543655e299)
  })

  it('should keep small exact results exact', function () {
    assert.strictEqual(math.combinations(7, 5), 21)
    assert.strictEqual(math.combinations(52, 5), 2598960)
  })
})
