import assert from 'assert'
import math from '../../../src/defaultInstance.js'
import { modNumber } from '../../../src/plain/number/arithmetic.js'

describe('reported-bug-3787 mod large integers', function () {
  it('should return exact remainders for large integer numbers', function () {
    assert.strictEqual(math.mod(1999999999999, 1000000000000), 999999999999)
    assert.strictEqual(math.mod(1e17, 7), 5)
  })

  it('should return exact remainders for large integer BigNumbers', function () {
    assert.deepStrictEqual(
      math.mod(math.bignumber('1999999999999'), math.bignumber('1000000000000')),
      math.bignumber('999999999999')
    )
    assert.deepStrictEqual(
      math.mod(math.bignumber('1e17'), math.bignumber('7')),
      math.bignumber('5')
    )
  })

  it('should return exact remainders from modNumber for large integers', function () {
    assert.strictEqual(modNumber(1999999999999, 1000000000000), 999999999999)
    assert.strictEqual(modNumber(1e17, 7), 5)
  })

  it('should preserve sign rules and fractional results', function () {
    assert.strictEqual(math.mod(-10, 4), 2)
    assert.strictEqual(math.mod(-5, 3), 1)
    assert.strictEqual(math.mod(10, -4), -2)
    assert.strictEqual(math.mod(-8, 4), 0)
    assert.strictEqual(math.mod(7, 0), 7)
    assert.ok(Math.abs(math.mod(8.2, 3) - 2.2) < 1e-12)
    assert.ok(Math.abs(math.mod(4, 1.5) - 1) < 1e-12)
    assert.ok(Math.abs(math.mod(0.1, 0.01)) < 1e-12)
    assert.ok(Math.abs(math.mod(0.15, 0.05)) < 1e-12)
    assert.ok(Math.abs(math.mod(1.23456789, 1e-11)) < 1e-12)
    assert.deepStrictEqual(math.mod(math.bignumber(-10), math.bignumber(4)), math.bignumber(2))
    assert.deepStrictEqual(math.mod(math.bignumber(10), math.bignumber(-4)), math.bignumber(-2))
  })
})
