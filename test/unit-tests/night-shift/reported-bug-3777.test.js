import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('reported-bug-3777 gamma and factorial with BigNumber NaN', function () {
  it('returns NaN for gamma and factorial of BigNumber NaN', function () {
    assert.ok(math.gamma(math.bignumber(NaN)).isNaN())
    assert.ok(math.factorial(math.bignumber(NaN)).isNaN())
  })

  it('keeps Infinity and -Infinity behaviour for gamma', function () {
    assert.strictEqual(math.gamma(math.bignumber(Infinity)).toString(), 'Infinity')
    assert.ok(math.gamma(math.bignumber(-Infinity)).isNaN())
  })

  it('still computes gamma and factorial for finite BigNumbers', function () {
    assert.strictEqual(math.gamma(math.bignumber(5)).toString(), '24')
    assert.strictEqual(math.factorial(math.bignumber(5)).toString(), '120')
  })
})
