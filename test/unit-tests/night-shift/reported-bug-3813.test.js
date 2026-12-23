import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('reported-bug-3813: parentheses around nested comparisons', function () {
  it('keeps parentheses around a relational left operand in auto mode', function () {
    assert.strictEqual(
      math.parse('(x < 2) == y').toString({ parenthesis: 'auto' }),
      '(x < 2) == y'
    )
  })

  it('keeps parentheses around a relational right operand in auto mode', function () {
    assert.strictEqual(
      math.parse('y == (x < 2)').toString({ parenthesis: 'auto' }),
      'y == (x < 2)'
    )
  })

  it('keeps parentheses after simplify', function () {
    assert.strictEqual(
      math.simplify('(x < 2) == y').toString(),
      '(x < 2) == y'
    )
  })

  it('preserves the meaning when the printed expression is evaluated', function () {
    const printed = math.parse('(x < 2) == y').toString({ parenthesis: 'auto' })
    assert.strictEqual(math.evaluate(printed, { x: 1, y: true }), true)
  })

  it('still drops unnecessary parentheses', function () {
    assert.strictEqual(
      math.parse('a + (b + c)').toString({ parenthesis: 'auto' }),
      'a + b + c'
    )
    assert.strictEqual(
      math.parse('(a * b) + c').toString({ parenthesis: 'auto' }),
      'a * b + c'
    )
  })

  it('still prints chained comparisons correctly', function () {
    assert.strictEqual(
      math.parse('1 < 2 < 3').toString({ parenthesis: 'auto' }),
      '1 < 2 < 3'
    )
    assert.strictEqual(
      math.parse('(1 < 2 < 3) == (6 > 5 > 4)').toString({ parenthesis: 'auto' }),
      '(1 < 2 < 3) == (6 > 5 > 4)'
    )
  })
})
