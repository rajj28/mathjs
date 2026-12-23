import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('broadcasting shape mismatch error dimension', function () {
  it('should name the mismatching dimension for the reported shapes (2,2) and (3,2)', function () {
    assert.throws(
      () => math.add([[1, 2], [3, 4]], [[1, 2], [3, 4], [5, 6]]),
      /shape mismatch: mismatch is found in arg with shape \(2,2\) not possible to broadcast dimension 1 with size 2 to size 3/
    )
  })

  it('should name the mismatching dimension for the documented shapes (2,1) and (3,1)', function () {
    assert.throws(
      () => math.add([[1], [2], [3]], [[4], [5]]),
      /shape mismatch: mismatch is found in arg with shape \(2,1\) not possible to broadcast dimension 1 with size 2 to size 3/
    )
  })

  it('should name dimension 0 for a one-dimensional mismatch', function () {
    assert.throws(
      () => math.add([1, 2], [3, 4, 5]),
      /shape mismatch: mismatch is found in arg with shape \(2\) not possible to broadcast dimension 0 with size 2 to size 3/
    )
  })

  it('should name the last dimension as dimension 0 when the second dimension mismatches', function () {
    assert.throws(
      () => math.add([[1, 2], [3, 4]], [[1, 2, 3], [4, 5, 6]]),
      /shape mismatch: mismatch is found in arg with shape \(2,2\) not possible to broadcast dimension 0 with size 2 to size 3/
    )
  })

  it('should still broadcast compatible shapes', function () {
    assert.deepStrictEqual(math.add([[1, 2], [3, 4]], [[10, 20]]), [[11, 22], [13, 24]])
    assert.deepStrictEqual(math.add([1, 2], [3, 4]), [4, 6])
  })
})
