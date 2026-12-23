import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('reported-bug-3820', function () {
  it('should keep LaTeX commands separated from boolean words', function () {
    assert.strictEqual(math.parse('true and false').toTex(), 'true\\wedge false')
    assert.strictEqual(math.parse('true or false').toTex(), 'true\\vee false')
    assert.strictEqual(math.parse('true xor false').toTex(), 'true\\veebar false')
    assert.strictEqual(math.parse('not true').toTex(), '\\neg true')
  })

  it('should keep chained relational operators separated from boolean words', function () {
    assert.strictEqual(math.parse('true <= false <= true').toTex(), 'true\\leq false\\leq true')
  })

  it('should not change already valid LaTeX output', function () {
    assert.strictEqual(math.parse('true').toTex(), 'true')
    assert.strictEqual(math.parse('x and y').toTex(), ' x\\wedge y')
    assert.strictEqual(math.parse('1 < 2').toTex(), '1<2')
  })
})
