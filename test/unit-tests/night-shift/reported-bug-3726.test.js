import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('reported-bug-3726', function () {
  it('should throw Too few arguments for and with missing arguments', function () {
    assert.throws(function () { math.evaluate('and(true)') }, /Too few arguments/)
    assert.throws(function () { math.evaluate('and()') }, /Too few arguments/)
  })

  it('should throw Too few arguments for bitAnd and bitOr with missing arguments', function () {
    assert.throws(function () { math.evaluate('bitAnd()') }, /Too few arguments/)
    assert.throws(function () { math.evaluate('bitAnd(1)') }, /Too few arguments/)
    assert.throws(function () { math.evaluate('bitOr()') }, /Too few arguments/)
    assert.throws(function () { math.evaluate('bitOr(1)') }, /Too few arguments/)
  })

  it('should throw Too few arguments for nullish with missing arguments', function () {
    assert.throws(function () { math.evaluate('nullish()') }, /Too few arguments/)
    assert.throws(function () { math.evaluate('nullish(1)') }, /Too few arguments/)
  })

  it('should keep working with enough arguments', function () {
    assert.strictEqual(math.evaluate('and(true, true)'), true)
    assert.strictEqual(math.evaluate('and(true, false)'), false)
    assert.strictEqual(math.evaluate('bitAnd(53, 131)'), 1)
    assert.strictEqual(math.evaluate('bitOr(1, 2)'), 3)
    assert.strictEqual(math.evaluate('nullish(null, 42)'), 42)
    assert.strictEqual(math.evaluate('nullish(0, 42)'), 0)
  })

  it('should keep skipping arguments that are not needed', function () {
    assert.strictEqual(math.evaluate('and(false, x)'), false)
    assert.strictEqual(math.evaluate('bitAnd(0, x)'), 0)
    assert.strictEqual(math.evaluate('bitOr(-1, x)'), -1)
    assert.strictEqual(math.evaluate('nullish(5, x)'), 5)
  })
})
