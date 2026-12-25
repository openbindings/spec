import {roots, children, pointer} from './check.js'
import {parseURI, resolve, resourceKey} from './uri.js'
import {parseExact} from './decimal.js'

function dialect(uri) {
  if (!uri || /^https:\/\/json-schema\.org\/draft\/2020-12\/schema#?$/u.test(uri)) return 2020
  if (/^https?:\/\/json-schema\.org\/draft-07\/schema#?$/u.test(uri)) return 7
  return null
}

function resource(base, path, index, draft) {
  return {base, path, index, draft, anchors: new Map(), dynamic: new Map()}
}

// A pointer selects the target at its physical position. The node there
// retains its native resource even when the pointer crossed an $id boundary.
export function inventory(doc, resources = [], positions = roots(doc)) {
  const registered = new Map()
  const owners = new WeakMap()
  const document = resource(null, '', new Map(), 2020)
  let serial = 0
  function register(base, root) {
    if (!base) return
    const key = resourceKey(base, true)
    if (!registered.has(key)) registered.set(key, root)
  }
  function visit(path, schema, parent, supplied) {
    if (typeof schema !== 'boolean' && (!schema || typeof schema !== 'object' || Array.isArray(schema))) return
    let owner = parent
    if (Object.hasOwn(schema, '$id')) {
      const base = resolve(parseURI(schema.$id), parent.base)
      const draft = supplied && schema.$schema ? dialect(schema.$schema) : parent.draft
      owner = resource(base, path, parent.index, draft)
      register(base, owner)
    }
    const node = {schema, owner, serial: ++serial}
    owner.index.set(path, node)
    if (typeof schema === 'boolean') return node
    owners.set(schema, node)
    for (const kw of ['$anchor', '$dynamicAnchor']) {
      const name = schema[kw]
      if (typeof name !== 'string' || owner.draft === 7) continue
      owner.anchors.set(name, owner.anchors.has(name) ? null : node)
      if (kw === '$dynamicAnchor') owner.dynamic.set(name, node)
    }
    for (const [subpath, child] of children(path, schema)) visit(subpath, child, owner, supplied)
    if (owner.draft === 7) {
      if (Array.isArray(schema.items)) {
        schema.items.forEach((sub, i) => visit(pointer(path + '/items', i), sub, owner, supplied))
      }
      visit(path + '/additionalItems', schema.additionalItems, owner, supplied)
    }
    return node
  }
  for (const [path, s] of positions) visit(path, s, document, false)
  const records = Array.isArray(resources) ? resources :
    Object.entries(resources).map(([uri, document]) => ({uri, document}))
  for (const r of [...defaults, ...records]) {
    const s = r.documentJson === undefined ? r.document : parseExact(r.documentJson)
    const base = resolve(parseURI(r.uri), null)
    if (!base || typeof s !== 'object' && typeof s !== 'boolean' || s === null) continue
    const parent = resource(base, '', new Map(), dialect(s.$schema))
    const root = visit('', s, parent, true)
    if (root) register(base, root.owner)
  }

  function lookup(owner, ref, dynamic, scope) {
    const parsed = parseURI(ref)
    if (!parsed) return {unknown:'undefined'}
    const resolved = resolve(parsed, owner.base)
    let target
    if (resolved) {
      const key = resourceKey(resolved)
      target = registered.get(key)
      if (!target) return {unknown:'external', key:resourceKey(resolved, true)}
    } else if (owner === document && (!ref || ref.startsWith('#'))) target = document
    else return {unknown:'undefined'}
    let fragment
    try { fragment = decodeURIComponent(parsed.fragment ?? '') }
    catch { return {unknown:'undefined'} }
    let node
    if (!fragment || fragment.startsWith('/')) node = target.index.get(target.path + fragment)
    else {
      node = target.anchors.get(fragment)
      if (dynamic && node && target.dynamic.has(fragment)) {
        for (const r of scope) {
          if (r.dynamic.has(fragment)) {
            node = r.dynamic.get(fragment)
            break
          }
        }
      }
    }
    return node ?? {unknown:'undefined'}
  }
  return {owners, lookup}
}

import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
const require = createRequire(import.meta.url)
function published(path) {
  const file = require.resolve('ajv/dist/refs/json-schema-2020-12/'+path+'.json')
  const documentJson = readFileSync(file,'utf8')
  return {uri: JSON.parse(documentJson).$id, documentJson}
}
const main = published('schema')
const defaults = [main,...JSON.parse(main.documentJson).allOf.map(s=>published(s.$ref))]
