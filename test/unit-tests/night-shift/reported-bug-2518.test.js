import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('reported-bug-2518', function () {
  it('should compare temperatures with different offset units as equal', function () {
    assert.strictEqual(math.equal(math.unit('0 degC'), math.unit('273.15 K')), true)
    assert.strictEqual(math.equal(math.unit('100 degC'), math.unit('212 degF')), true)
    assert.strictEqual(math.unequal(math.unit('0 degC'), math.unit('273.15 K')), false)
  })

  it('should compare temperatures with different offset units correctly', function () {
    assert.strictEqual(math.compare(math.unit('100 degC'), math.unit('212 degF')), 0)
    assert.strictEqual(math.larger(math.unit('20 degC'), math.unit('280 K')), true)
    assert.strictEqual(math.smaller(math.unit('20 degC'), math.unit('280 K')), false)
    assert.strictEqual(math.largerEq(math.unit('0 degC'), math.unit('273.15 K')), true)
    assert.strictEqual(math.smallerEq(math.unit('0 degC'), math.unit('273.15 K')), true)
  })

  it('should keep comparing units without offset and same-unit temperatures working', function () {
    assert.strictEqual(math.equal(math.unit('100cm'), math.unit('1m')), true)
    assert.strictEqual(math.equal(math.unit('100cm'), math.unit('10inch')), false)
    assert.strictEqual(math.compare(math.unit('100cm'), math.unit('10inch')), 1)
    assert.strictEqual(math.equal(math.unit('20 degC'), math.unit('20 degC')), true)
    assert.strictEqual(math.compare(math.unit('20 degC'), math.unit('20 degC')), 0)
    assert.strictEqual(math.larger(math.unit('20 degC'), math.unit('10 degC')), true)
  })
})
