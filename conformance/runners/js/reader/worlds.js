// Enumerate unresolved facts on demand. A successful unknown schema may
// also contribute annotations. These are queried only by unevaluated*.
class Branch {
  constructor(key) { this.key = key }
}

export function classify(run) {
  const stack = [new Map()]
  const external = new Set()
  const leaves = []
  let attempts = 0
  while (stack.length) {
    if (++attempts > 4095) return 'declined'
    const choices = stack.pop()
    function choose(origin, ...parts) {
      const key = JSON.stringify([origin, ...parts])
      if (origin === 'external') external.add(key)
      if (!choices.has(key)) throw new Branch(key)
      return choices.get(key)
    }
    try {
      leaves.push({result:run(choose), choices})
    } catch (error) {
      if (!(error instanceof Branch)) throw error
      stack.push(new Map(choices).set(error.key, false), choices.set(error.key, true))
    }
  }
  const first = leaves[0].result
  if (leaves.every(x => x.result === first)) return first ? 'satisfies' : 'fails'
  if (!external.size) return 'undefined'
  // For each possible external assignment, can undefined choices still
  // change the verdict? A branch that skipped a choice accepts either bit.
  if (external.size > 12) return 'declined'
  const bits = [...external]
  const patterns = leaves.map(({result, choices}) => {
    let mask = 0, value = 0
    bits.forEach((key, i) => {
      if (choices.has(key)) mask |= 1 << i
      if (choices.get(key)) value |= 1 << i
    })
    return {mask, value, result}
  })
  for (let i = 0; i < (1 << bits.length); i++) {
    let outcomes = 0
    for (const p of patterns) {
      if ((i & p.mask) === p.value) outcomes |= p.result ? 1 : 2
      if (outcomes === 3) break
    }
    if (outcomes !== 3) return 'external'
  }
  return 'undefined'
}
