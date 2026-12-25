// Answers one case of the corpus. A request holds the case's id, action and
// input, never what is expected of it.
import {assess} from './native.js'
import {parseExact} from './decimal.js'
import {evaluator} from './evaluate.js'

function entry(map, key) {
  if (!map || !Object.hasOwn(map, key)) throw new Error('Unknown map entry')
  return map[key]
}

function identify(doc, name) {
  for (const [operationKey, op] of Object.entries(doc.operations)) {
    if (operationKey !== name && !op.aliases?.includes(name)) continue
    const bindingKeys = Object.keys(doc.bindings ?? {})
      .filter(k => doc.bindings[k].operation === operationKey).sort()
    return {status: 'identified', operationKey, bindingKeys}
  }
  return {status: 'not-found'}
}

function dependencyKind(doc, given) {
  const {kinds} = entry(doc.dependencies, given.dependency)
  const {kind} = entry(doc.sources, entry(doc.bindings, given.binding).source)
  return {status: !kinds || kinds.includes(kind) ? 'meets' : 'does-not-meet'}
}

function compareBindings(doc, keys) {
  const [a, b] = keys.map(key => entry(doc.bindings, key))
  const deprecatedKeys = keys.filter(key => doc.bindings[key].deprecated === true).sort()
  const comparable = a.operation === b.operation && a.preference && b.preference
  const difference = comparable ? a.preference.compare(b.preference) : 0
  if (difference === 0) return {status: 'no-order', deprecatedKeys}
  return {status: 'stronger', bindingKey: keys[difference > 0 ? 0 : 1], deprecatedKeys}
}

function exampleClaims(op, evaluate) {
  const examples = Object.create(null)
  for (const [key, example] of Object.entries(op.examples ?? {})) {
    const claims = examples[key] = {}
    for (const side of ['input', 'output']) {
      if (!Object.hasOwn(example, side)) continue
      const result = evaluate(op[side], example[side])
      claims[side] = {'no-schema': 'no-claim', satisfies: 'true', fails: 'false'}[result] ?? result
    }
  }
  return examples
}

function answer(action, given) {
  const {report, doc, positions} = assess(Buffer.from(given.documentBase64, 'base64'), given.nativeResources)
  if (action === 'validate-document' || report.status !== 'conformant') return report
  if (action === 'identify-operation') return identify(doc, given.name)
  if (action === 'check-dependency-kind') return dependencyKind(doc, given)
  if (action === 'compare-bindings') return compareBindings(doc, given.bindings)
  const op = entry(doc.operations, given.operation)
  const evaluate = evaluator(doc, given.resources, positions.get(given.operation))
  if (action === 'validate-operation-values') return {results: given.values.map(v => evaluate(op[given.side], v))}
  if (action === 'check-examples') return {examples: exampleClaims(op, evaluate)}
  throw new Error('Unknown action')
}

export function observe(line) {
  const {id, action, given} = parseExact(line)
  return {id, ...answer(action, given)}
}
