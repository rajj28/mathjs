import assert from 'assert'
import math from '../../../src/defaultInstance.js'

describe('isPrime large BigNumber Miller-Rabin bases', function () {
  it('should reject a large composite that is a strong pseudoprime to a single base', function () {
    assert.strictEqual(math.isPrime(math.bignumber('83663917427990661188781511')), false)
  })

  it('should accept a known large prime and nearby cases', function () {
    assert.strictEqual(math.isPrime(math.bignumber('618970019642690137449562111')), true)
    assert.strictEqual(math.isPrime(math.bignumber('2305843009213693951')), true)
    assert.strictEqual(math.isPrime(math.bignumber('230584300921369395')), false)
  })
})
