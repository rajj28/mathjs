import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('reported-bug-3883: corr with large timestamps', function () {
  it('should return 1 for perfectly correlated Unix timestamps', function () {
    assert.strictEqual(math.corr([1700000000, 1700000001, 1700000002], [10, 20, 30]), 1)
  })

  it('should return 1 for timestamps correlated with themselves', function () {
    assert.strictEqual(math.corr([1700000000, 1700000001, 1700000002], [1700000000, 1700000001, 1700000002]), 1)
  })

  it('should keep working for small values', function () {
    assert.strictEqual(math.corr([1, 2, 3, 4, 5], [4, 5, 6, 7, 8]), 1)
    assert.strictEqual(math.corr([1, 2.2, 3, 4.8, 5], [4, 5.3, 6.6, 7, 8]), 0.9569941688503644)
  })
})
