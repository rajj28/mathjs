import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('reported-bug-3729: BigNumber engineering notation with extreme exponents', function () {
  it('should format large BigNumbers in engineering notation', function () {
    assert.strictEqual(math.format(math.bignumber('1e324'), { notation: 'engineering' }), '1e+324')
    assert.strictEqual(math.format(math.bignumber('1.23e324'), { notation: 'engineering' }), '1.23e+324')
  })

  it('should format very small BigNumbers in engineering notation', function () {
    assert.strictEqual(math.format(math.bignumber('1e-400'), { notation: 'engineering' }), '100e-402')
  })

  it('should keep formatting ordinary BigNumbers in engineering notation', function () {
    assert.strictEqual(math.format(math.bignumber('1.23e6'), { notation: 'engineering' }), '1.23e+6')
    assert.strictEqual(math.format(math.bignumber('0.003'), { notation: 'engineering' }), '3e-3')
  })
})
