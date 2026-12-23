import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('S8786 trailing zero removal in number formatters', function () {
  it('formats a long BigNumber without catastrophic regex backtracking', function () {
    const n = 200000
    const value = math.bignumber('1' + '0'.repeat(n) + '1')

    const start = Date.now()
    const result = math.format(value)
    const elapsed = Date.now() - start

    assert.strictEqual(result, '1.' + '0'.repeat(n) + '1e+' + (n + 1))
    assert.ok(elapsed < 1000, `expected < 1000ms, got ${elapsed}ms`)
  })
})
