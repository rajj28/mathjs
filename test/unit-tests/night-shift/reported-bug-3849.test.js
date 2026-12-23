import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('reported-bug-3849: exact psi and hp conversion factors', function () {
  it('converts psi to Pa with the exact value', function () {
    assert.strictEqual(math.unit(1, 'psi').toNumber('Pa'), 6894.757293168361)
  })

  it('converts hp to W with the exact value', function () {
    assert.strictEqual(math.unit(1, 'hp').toNumber('W'), 745.6998715822702)
  })

  it('keeps nearby imperial conversions exact', function () {
    assert.strictEqual(math.unit(1, 'lbf').toNumber('N'), 4.4482216152605)
    assert.strictEqual(math.unit(1, 'ft').toNumber('m'), 0.3048)
    assert.strictEqual(math.unit(1, 'atm').toNumber('Pa'), 101325)
  })
})
