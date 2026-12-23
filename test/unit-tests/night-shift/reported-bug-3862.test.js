import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('Parser.set reserved keyword', function () {
  it('should reject the reserved keyword end and leave the parser usable', function () {
    const parser = math.parser()

    assert.throws(() => parser.set('end', 5), /reserved keyword/)
    assert.strictEqual(parser.get('end'), undefined)
    assert.strictEqual(parser.evaluate('1 + 1'), 2)
  })

  it('should still set and evaluate valid variable names', function () {
    const parser = math.parser()

    assert.strictEqual(parser.set('x', 5), 5)
    assert.strictEqual(parser.evaluate('x + 1'), 6)
    assert.strictEqual(parser.set('var123', 100), 100)
    assert.strictEqual(parser.evaluate('var123'), 100)
  })
})
