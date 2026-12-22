import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('S8786 map callback parameter extraction', function () {
  it('extracts callback parameters in linear time', function () {
    const callback = function () { return 1 }
    callback.toString = () => ')' + '('.repeat(200000)

    const start = Date.now()
    const result = math.map([1], [2], callback)
    const elapsed = Date.now() - start

    assert.deepStrictEqual(result, [1])
    assert.ok(elapsed < 1000, `expected < 1000ms, got ${elapsed}ms`)
  })
})
