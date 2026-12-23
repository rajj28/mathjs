import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('mode with Object.prototype property names', function () {
  it('should return the mode for constructor, toString, valueOf, hasOwnProperty and __proto__', function () {
    assert.deepStrictEqual(math.mode(['constructor', 'constructor', 'x']), ['constructor'])
    assert.deepStrictEqual(math.mode(['toString', 'toString', 'x']), ['toString'])
    assert.deepStrictEqual(math.mode(['valueOf', 'valueOf', 'x']), ['valueOf'])
    assert.deepStrictEqual(math.mode(['hasOwnProperty', 'hasOwnProperty', 'x']), ['hasOwnProperty'])
    assert.deepStrictEqual(math.mode(['__proto__', '__proto__', 'x']), ['__proto__'])
  })

  it('should keep working for ordinary strings, numbers and mixed values', function () {
    assert.deepStrictEqual(math.mode(['a', 'a', 'b']), ['a'])
    assert.deepStrictEqual(math.mode([1, 2, 2, 3]), [2])
    assert.deepStrictEqual(math.mode(1, 'a', 'a'), ['a'])
  })
})
