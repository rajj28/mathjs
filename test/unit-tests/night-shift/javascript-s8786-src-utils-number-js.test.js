import assert from 'assert'
import { format } from '../../../src/utils/number.js'

describe('format auto trailing-zero trim (javascript:S8786)', function () {
  it('trims trailing zeros after a long fraction in linear time', function () {
    const zeros = '0'.repeat(200000)
    const input = '1.' + zeros + '1' + '00'
    const start = Date.now()
    const result = format(input, { notation: 'auto' })
    const elapsed = Date.now() - start
    assert.strictEqual(result, '1.' + zeros + '1')
    assert.ok(elapsed < 1000, 'format took ' + elapsed + ' ms')
  })
})
