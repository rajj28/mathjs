import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('reported-bug-3888', function () {
  it('should convert a Fraction value with nano prefix to meters', function () {
    const result = math.unit(math.fraction(3), 'nm').toNumeric('m')
    assert.deepStrictEqual(result, math.fraction(3, 1000000000))
  })

  it('should convert a Fraction value from meters to nano prefix', function () {
    const result = math.unit(math.fraction(3), 'm').toNumeric('nm')
    assert.deepStrictEqual(result, math.fraction(3000000000))
  })

  it('should not consider different nano values equal', function () {
    assert.strictEqual(
      math.unit(math.fraction(1), 'nm').equals(math.unit(math.fraction(2), 'nm')),
      false
    )
  })

  it('should still convert Fraction values with micro prefix', function () {
    const result = math.unit(math.fraction(3), 'um').toNumeric('m')
    assert.deepStrictEqual(result, math.fraction(3, 1000000))
  })

  it('should still convert number and BigNumber values with nano prefix', function () {
    assert.ok(Math.abs(math.unit(3, 'nm').toNumeric('m') - 3e-9) < 1e-20)
    assert.deepStrictEqual(
      math.unit(math.bignumber(3), 'nm').toNumeric('m'),
      math.bignumber(3e-9)
    )
  })
})
