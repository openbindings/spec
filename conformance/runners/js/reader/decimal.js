// Exact base-10 values from the original source tokens, including signed zero.
export class Decimal {
  constructor(source) {
    this.source = source
    const [mantissa, e = '0'] = source.split(/[eE]/u)
    const [integer, fraction = ''] = mantissa.replace(/^-/, '').split('.')
    let digits = (integer + fraction).replace(/^0+/u, '')
    this.sign = !digits ? 0 : source.startsWith('-') ? -1 : 1
    let end = digits.length
    while (digits[end - 1] === '0') --end
    this.digits = digits.slice(0, end) || '0'
    this.power = this.sign ? BigInt(e) + BigInt(digits.length - end - fraction.length) : 0n
  }

  toJSON() { return JSON.rawJSON(this.source) }
  compare(other) {
    if (this.sign !== other.sign) return this.sign - other.sign
    if (!this.sign) return 0
    const a = this.power + BigInt(this.digits.length)
    const b = other.power + BigInt(other.digits.length)
    if (a !== b) return this.sign * (a < b ? -1 : 1)
    // Equal order of magnitude. A longer common-prefix coefficient
    // necessarily has a nonzero tail after normalization.
    if (this.digits === other.digits) return 0
    return this.sign * (this.digits < other.digits ? -1 : 1)
  }

  multipleOf(divisor) {
    if (!this.sign) return true
    let difference = this.power - divisor.power
    if (difference < 0n) return false
    const modulus = BigInt(divisor.digits)
    let residue = BigInt(this.digits) % modulus
    let factor = 10n
    while (difference && residue) {
      if (difference & 1n) residue = (residue * factor) % modulus
      factor = (factor * factor) % modulus
      difference >>= 1n
    }
    return residue === 0n
  }
}

export function parseExact(raw) {
  return JSON.parse(raw, (_, value, context) =>
    typeof value === 'number' ? new Decimal(context.source) : value)
}

export function equal(a, b) {
  if (a === b) return true
  if (a instanceof Decimal || b instanceof Decimal) {
    return a instanceof Decimal && b instanceof Decimal && a.compare(b) === 0
  }
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false
  if (Array.isArray(a) !== Array.isArray(b)) return false
  const keys = Object.keys(a)
  return keys.length === Object.keys(b).length &&
    keys.every(k => Object.hasOwn(b, k) && equal(a[k], b[k]))
}
