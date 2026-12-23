import assert from 'assert'
import math from '../../../src/defaultInstance.js'
import { approxDeepEqual } from '../../../tools/approx.js'

describe('reported-bug-2967', function () {
  it('should return the asymptotic limit of tanh for large complex real parts', function () {
    const positive = math.tanh(math.complex(1000, 1))
    assert.strictEqual(positive.re, 1)
    assert.strictEqual(positive.im, 0)

    const negative = math.tanh(math.complex(-1000, 1))
    assert.strictEqual(negative.re, -1)
    assert.strictEqual(negative.im, 0)
  })

  it('should return the asymptotic limit of coth for large complex real parts', function () {
    const positive = math.coth(math.complex(1000, 1))
    assert.strictEqual(positive.re, 1)
    assert.strictEqual(positive.im, 0)

    const negative = math.coth(math.complex(-1000, 1))
    assert.strictEqual(negative.re, -1)
    assert.strictEqual(negative.im, 0)
  })

  it('should keep moderate complex tanh and coth results unchanged', function () {
    approxDeepEqual(math.tanh(math.complex(2, 1)), math.complex(1.0147936161466, 0.033812826079897))
    approxDeepEqual(math.tanh(math.complex(300, 1)), math.complex(1, 4.819997531428953e-261))
    approxDeepEqual(math.coth(math.complex(2, 1)), math.complex(0.98432922645819, -0.032797755533753))
    approxDeepEqual(math.coth(math.complex(300, 1)), math.complex(1, -4.819997531428953e-261))
  })
})
