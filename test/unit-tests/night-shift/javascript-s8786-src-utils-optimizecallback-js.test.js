import assert from 'assert'
import { optimizeCallback } from '../../../src/utils/optimizeCallback.js'

describe('night-shift javascript-s8786 utils/optimizeCallback', function () {
  it('detects a unary callback quickly when its source has a long run of unclosed "("', function () {
    // Only the source text is inspected, so give a one-parameter function a source
    // whose first '(' is followed by a long run of '(' and no ')'.
    // The old unanchored regex /\(.*?\)/ restarts at every '(' and scans to the end
    // of the source, which is quadratic in the length of the source.
    const source = 'function f' + '('.repeat(200000)
    const callback = function (a) { return a }
    callback.toString = () => source
    assert.strictEqual(callback.length, 1)

    const start = Date.now()
    const optimized = optimizeCallback(callback, undefined, 'map')
    const elapsed = Date.now() - start

    assert.strictEqual(optimized.isUnary, true)
    assert.ok(elapsed < 1000, `optimizeCallback took ${elapsed} ms`)
  })
})
