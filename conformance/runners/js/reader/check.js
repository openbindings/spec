// The rules of openbindings.md section 10 on one JSON text.
import Ajv2020 from 'ajv/dist/2020.js'
import derived from '../../../../openbindings.schema.json' with {type: 'json'}
import {parseBytes} from './parse.js'
import {parseURI, resolve, resourceKey} from './uri.js'

// Only fixed inputs are compiled. Document schemas are instances throughout.
const engine = new Ajv2020({
  allErrors: true, ownProperties: true, strict: false, strictNumbers: true,
  unicodeRegExp: true, validateFormats: false
})
const dialect = 'https://json-schema.org/draft/2020-12/schema'
const meta = engine.getSchema(dialect)
if (!meta) throw new Error('Missing 2020-12 meta-schema')
const structural = engine.compile(derived)
const semver = new RegExp(derived.properties.openbindings.pattern, 'u')
const anchorPattern = /^[A-Za-z_][-A-Za-z0-9._]*$/u
const isObject = x => x !== null && typeof x === 'object' && !Array.isArray(x)
const entries = x => isObject(x) ? Object.entries(x) : []
const pointer = (path, key) => path + '/' + String(key).replaceAll('~', '~0').replaceAll('/', '~1')

// Ajv's optimized string index can miss repeated "__proto__" strings.
// Cover every string list with uniqueItems in these two fixed validators.
function checkUnique(list, path, rule, fail) {
  if (!Array.isArray(list)) return
  const seen = new Set()
  for (const name of list) {
    if (typeof name !== 'string') continue
    if (seen.has(name)) {
      fail(rule, path, 'Repeated string')
      return
    }
    seen.add(name)
  }
}

function checkNames(doc, fail) {
  const identifiers = new Map()
  function checkName(value, path, owner = undefined) {
    if (typeof value !== 'string' || value.length === 0) {
      fail(4, path, 'Invalid map key or alias')
    }
    if (owner !== undefined && typeof value === 'string') {
      if (identifiers.has(value) && identifiers.get(value) !== owner) fail(5, path, 'Repeated operation identifier')
      identifiers.set(value, owner)
    }
  }
  for (const map of ['operations', 'sources', 'bindings', 'dependencies', 'schemas']) {
    for (const [key, value] of entries(doc[map])) {
      const path = pointer('/' + map, key)
      checkName(key, path, map === 'operations' ? key : undefined)
      if (!isObject(value)) continue
      if (map === 'operations') {
        for (const [example] of entries(value.examples)) {
          checkName(example, pointer(path + '/examples', example))
        }
        if (Array.isArray(value.aliases)) {
          value.aliases.forEach((alias, i) => checkName(alias, path + '/aliases/' + i, key))
        }
      }
      if (map === 'dependencies') checkUnique(value.kinds, path + '/kinds', 2, fail)
      if (map === 'bindings' || map === 'dependencies') {
        if (Object.hasOwn(value, 'operation') && !hasKey(doc.operations, value.operation)) {
          fail(map === 'bindings' ? 6 : 8, path + '/operation', 'Unknown operation key')
        }
        if (map === 'bindings' && Object.hasOwn(value, 'source') && !hasKey(doc.sources, value.source)) {
          fail(7, path + '/source', 'Unknown source key')
        }
      }
    }
  }
}

function hasKey(map, key) {
  return isObject(map) && typeof key === 'string' && Object.hasOwn(map, key)
}

function* roots(doc) {
  for (const [name, op] of entries(doc.operations)) {
    if (!isObject(op) || Object.hasOwn(op,'$ref')) continue
    for (const keyword of ['input', 'output']) {
      if (Object.hasOwn(op, keyword)) yield [pointer('/operations', name) + '/' + keyword, op[keyword]]
    }
  }
  for (const [key, schema] of entries(doc.schemas)) yield [pointer('/schemas', key), schema]
}

const single = ['additionalProperties', 'propertyNames', 'items', 'contains', 'not',
  'if', 'then', 'else', 'unevaluatedItems', 'unevaluatedProperties', 'contentSchema']
const maps = ['$defs', 'properties', 'patternProperties', 'dependentSchemas', 'definitions', 'dependencies']
const arrays = ['prefixItems', 'allOf', 'anyOf', 'oneOf']

function* children(path, schema) {
  for (const key of single) {
    if (Object.hasOwn(schema, key)) yield [path + '/' + key, schema[key]]
  }
  for (const key of maps) {
    for (const [name, sub] of entries(schema[key])) yield [pointer(path + '/' + key, name), sub]
  }
  for (const key of arrays) {
    if (!Array.isArray(schema[key])) continue
    for (const [index, sub] of schema[key].entries()) yield [path + '/' + key + '/' + index, sub]
  }
}

function checkSchemas(doc, fail, positionsToCheck = roots(doc)) {
  const document = {path: '', anchors: new Set(), base: null}
  const resources = new Map()
  const positions = new Set()
  const pending = []

  function beginResource(path, id, parent) {
    const parsed = parseURI(id)
    if (parent === document && !parsed?.scheme) fail(11, path + '/$id', 'Expected an absolute URI')
    const base = resolve(parsed, parent.base)
    const resource = {path, base, anchors: new Set()}
    if (base) {
      const key = resourceKey(base, true)
      if (resources.has(key)) {
        fail(13, path + '/$id', 'Duplicate resolved identifier')
        resources.set(key, null) // ambiguous resource, already a violation
      } else resources.set(key, resource)
    }
    return resource
  }

  function visit(path, schema, parent) {
    if (!isObject(schema) && typeof schema !== 'boolean') return
    positions.add(path)
    if (typeof schema === 'boolean') return
    const resource = Object.hasOwn(schema, '$id') ? beginResource(path, schema.$id, parent) : parent
    if (Object.hasOwn(schema, '$schema') && schema.$schema !== dialect && schema.$schema !== dialect + '#') {
      fail(9, path + '/$schema', 'Expected the 2020-12 dialect')
    }
    for (const field of ['required', 'type']) checkUnique(schema[field], path + '/' + field, 10, fail)
    for (const field of ['dependentRequired', 'dependencies']) {
      for (const [name, list] of entries(schema[field])) {
        checkUnique(list, pointer(path + '/' + field, name), 10, fail)
      }
    }
    if (resource === document && Object.hasOwn(schema, '$dynamicAnchor')) {
      fail(14, path + '/$dynamicAnchor', 'Dynamic anchor in the document resource')
    }
    for (const keyword of ['$anchor', '$dynamicAnchor']) {
      const name = schema[keyword]
      if (typeof name !== 'string' || !anchorPattern.test(name)) continue
      if (resource.anchors.has(name)) {
        if (resource === document) fail(13, path + '/' + keyword, 'Duplicate document anchor')
        resource.duplicates ??= new Set()
        resource.duplicates.add(name)
      }
      resource.anchors.add(name)
    }
    for (const keyword of ['$ref', '$dynamicRef']) {
      if (!Object.hasOwn(schema, keyword)) continue
      const value = schema[keyword]
      const parsed = parseURI(value)
      const local = value === '' || (typeof value === 'string' && value.startsWith('#'))
      const at = path + '/' + keyword
      if (resource === document) {
        if (!parsed || (!parsed.scheme && !local)) {
          fail(11, at, 'Expected an absolute URI or a same-document reference')
          continue
        }
      } else if (!resource.base || !parsed) continue
      const target = resolve(parsed, resource.base)
      pending.push({at, key: target ? resourceKey(target) : null, fragment: parsed.fragment ?? ''})
    }
    for (const [subpath, sub] of children(path, schema)) visit(subpath, sub, resource)
  }

  for (const [path, schema] of positionsToCheck) {
    if (!meta(schema)) fail(10, path, 'Invalid schema')
    visit(path, schema, document)
  }
  // Resolve after collecting every declaration. Each possible JSON Pointer
  // to a schema has exactly one decoded spelling (including array indexes).
  for (const {at, key, fragment} of pending) {
    const target = key === null ? document : resources.get(key)
    if (!target) continue
    let decoded
    try {
      decoded = decodeURIComponent(fragment)
    } catch (error) {
      if (!(error instanceof URIError)) throw error
      fail(12, at, 'Fragment is not UTF-8')
      continue
    }
    const found = decoded === '' || decoded.startsWith('/')
      ? positions.has(target.path + decoded)
      : target.anchors.has(decoded) && !target.duplicates?.has(decoded)
    if (!found) fail(12, at, 'Reference does not identify a contained schema')
  }
}

export function check(bytes) {
  const {problem, declarations, value} = parseBytes(bytes)
  const match = declarations === 1 && typeof value.openbindings === 'string'
    ? semver.exec(value.openbindings) : null
  if (match && (match[1] !== '0' || match[2] !== '2' || match[4] !== undefined)) {
    return {assessed: false, rules: []}
  }
  const rules = new Set()
  // Each call also gives a place and a reason, for whoever debugs the reader.
  const fail = number => rules.add('OBI-' + String(number).padStart(2, '0'))
  if (problem) {
    fail(1, '', problem)
  } else {
    if (!structural(value)) fail(2, '', 'Not valid against the derived schema')
    if (!match) fail(3, '/openbindings', 'Missing or invalid SemVer declaration')
    if (isObject(value)) {
      checkNames(value, fail)
      checkSchemas(value, fail)
    }
  }
  return {assessed: true, rules: [...rules]}
}

export {roots, children, pointer, checkSchemas, checkNames, semver, isObject, entries}
export function conformsTo(role, obj) {
  return engine.getSchema(derived.$id+'#/$defs/'+role)(obj)
}
