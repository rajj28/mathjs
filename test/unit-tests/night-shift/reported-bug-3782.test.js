import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('reported-bug-3782 combinationsWithRep precision', function () {
  it('should return the exact integer for combinationsWithRep(33, 12)', function () {
    assert.strictEqual(math.combinationsWithRep(33, 12), 21090682613)
  })

  it('should keep nearby small results exact', function () {
    assert.strictEqual(math.combinationsWithRep(7, 5), 462)
    assert.strictEqual(math.combinationsWithRep(8, 33), 18643560)
  })
})
