// OBI-01, §8.1. The first parse checks grammar before any transformation.
// A second pass sees even members that JSON.parse would silently overwrite.
const decoder = new TextDecoder('utf-8', {fatal: true, ignoreBOM: true})

// The fixed schemas observe only sign, integrality and the two safe-integer
// bounds. Preserve those predicates exactly, including for overflow/underflow.
// No numeric equality or arithmetic on submitted values is needed.
function representative(token) {
  const sign = token.startsWith('-') ? '-' : ''
  const [coefficient, exponent = '0'] = token.slice(sign.length).split(/[Ee]/u)
  const [whole, fraction = ''] = coefficient.split('.')
  const digits = (whole + fraction).replace(/^0+/u, '')
  if (!digits) return '0'
  let end = digits.length
  while (digits[end - 1] === '0') end--
  const significant = digits.slice(0, end)
  // Only exponents within a JS string length of zero can require precision.
  const zeros = Number(exponent) - fraction.length + (digits.length - significant.length)
  if (zeros < 0) return sign + '0.5'
  if (significant.length + zeros > 16) return sign + '9007199254740992'
  const integer = significant + '0'.repeat(zeros)
  return sign + (integer.length === 16 && integer > '9007199254740991'
    ? '9007199254740992' : integer)
}

export function parseBytes(bytes) {
  let text
  try {
    text = decoder.decode(bytes)
  } catch (error) {
    if (!(error instanceof TypeError)) throw error
    return {problem: 'Input is not valid UTF-8'}
  }
  if (text.startsWith('\uFEFF')) return {problem: 'Leading byte-order mark'}
  try {
    JSON.parse(text)
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error
    return {problem: 'Invalid JSON syntax'}
  }

  const stack = []
  let problem, declarations = 0
  const tokens = /"(?:[^"\\]|\\.)*"|[{}\[\]]|-?[0-9]+(?:\.[0-9]+)?(?:[Ee][+-]?[0-9]+)?/gsu
  const projected = text.replace(tokens, (token, offset) => {
    switch (token[0]) {
      case '{': stack.push(new Set()); break
      case '[': stack.push(null); break
      case ']':
      case '}': stack.pop(); break
      case '"': {
        const value = JSON.parse(token)
        if (!value.isWellFormed()) problem ??= 'Unpaired surrogate in string at UTF-16 offset ' + offset
        let i = offset + token.length
        while (i < text.length && ' \n\r\t'.includes(text[i])) i++
        if (text[i] === ':') {
          const names = stack.at(-1)
          if (names.has(value)) problem ??= 'Duplicate member name at UTF-16 offset ' + offset
          names.add(value)
          if (stack.length === 1 && value === 'openbindings') declarations++
        }
        break
      }
      default: return representative(token)
    }
    return token
  })
  return {value: JSON.parse(projected), declarations, problem}
}
