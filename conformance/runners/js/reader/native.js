// Independent document-graph reader. All storage is scoped to one assessment.
import {check, checkNames, checkSchemas, conformsTo, semver, isObject, entries, roots, pointer} from './check.js'
import {parseBytes} from './parse.js'
import {parseExact} from './decimal.js'
import {parseURI} from './uri.js'

const roles = {operations:'Operation',sources:'SourceEntry',bindings:'BindingEntry',
               dependencies:'DependencyEntry',examples:'OperationExample'}
const own = Object.hasOwn
function parseTarget(text) {
  const uri = parseURI(text)
  if (!uri || (!uri.scheme && !text.startsWith('#'))) return null
  let fragment
  try { fragment = decodeURIComponent(uri.fragment ?? '') } catch { return null }
  if (fragment && (!fragment.startsWith('/') || /~(?![01])/u.test(fragment))) return null
  const path = fragment.split('/').slice(1).map(t=>t.replaceAll('~1','/').replaceAll('~0','~'))
  return {source:text.split('#')[0],path}
}
function select(doc,path) {
  for (const token of path) {
    if (Array.isArray(doc)) {
      if (!/^(?:0|[1-9][0-9]*)$/u.test(token) || Number(token)>=doc.length) return undefined
    } else if (!isObject(doc) || !own(doc,token)) return undefined
    doc=doc[token]
  }
  return doc
}
function* isolated(path,op) {
  const location = path.reduce(pointer,'')
  for (const key of ['input','output']) {
    if (own(op,key)) yield [pointer(location,key),op[key]]
  }
}
function load(bytes) {
  const parsed=parseBytes(bytes)
  if (parsed.problem) return {bad:true}
  return {plain:parsed.value,exact:parseExact(bytes.toString('utf8'))}
}
export function assess(bytes,registrations) {
  const base = check(bytes)
  const violations = new Set(base.rules)
  if (!base.assessed || violations.has('OBI-01')) {
    return {report:{status:base.assessed?'non-conformant':'not-assessed',rules:base.rules,complete:true,contradiction:false}}
  }
  const inputs = new Map(registrations.map(r=>[r.uri,r]))
  const files = new Map([['',load(bytes)]])
  const consumer=files.get('').plain
  const positions=new Map(), checked=new Set(['']), pending=new Map()
  const projected={...consumer}, doc={...files.get('').exact}
  const fail = n=>violations.add('OBI-'+String(n).padStart(2,'0'))
  let contradiction=false
  function reach(source,path,role) {
    const visited=new Set()
    while (true) {
      const identity=JSON.stringify([source,path])
      if (visited.has(identity)) { fail(16); return }
      visited.add(identity)
      if (!files.has(source)) {
        const input=inputs.get(source)
        if (!input || input.unavailable) {
          const group = pending.get(identity) ?? new Set()
          group.add(role)
          pending.set(identity,group)
          return
        }
        if (input.absent) { fail(16); return }
        files.set(source,load(Buffer.from(input.documentBase64,'base64')))
      }
      const file=files.get(source)
      if (file.bad) { fail(1); return }
      const plain=select(file.plain,path)
      if (plain===undefined) { fail(16); return }
      if (!isObject(plain) || !own(plain,'$ref')) {
        if (!conformsTo(roles[role],plain)) fail(2)
        return {plain, exact:select(file.exact,path),file,source,path}
      }
      if (!conformsTo('NativeReference',plain)) { fail(2); fail(15); return }
      const next=parseTarget(plain.$ref)
      if (!next) { fail(15); return }
      source=next.source || source
      path=next.path
    }
  }
  for (const role of ['operations','sources','bindings','dependencies']) {
    projected[role]=Object.create(null)
    doc[role]=Object.create(null)
    for (const [key] of entries(consumer?.[role])) {
      projected[role][key]={}
      const target=reach('',[role,key],role)
      if (!target || !isObject(target.plain)) continue
      const {plain,exact,file,source,path}=target
      projected[role][key]=plain
      doc[role][key]=exact
      if (role!=='operations') continue
      const v=file.plain?.openbindings
      const m=typeof v==='string' && semver.exec(v)
      const full=path.length===2 && path[0]==='operations' && isObject(file.plain.operations)
              && m && m[1]==='0' && m[2]==='2' && m[4]===undefined
      const environment=full?source:JSON.stringify([source,path])
      if (!checked.has(environment)) {
        checkSchemas(file.plain,fail,full?roots(file.plain):isolated(path,plain))
        checked.add(environment)
      }
      positions.set(key,full?[...roots(file.exact)]:[...isolated(path,exact)])
      const examples=Object.create(null)
      for (const [name] of entries(plain.examples)) {
        const item=reach(source,[...path,'examples',name],'examples')
        if (item) examples[name]=item.exact
      }
      doc.operations[key]={...exact,examples}
    }
  }
  checkNames(projected,fail)
  for (const uses of pending.values()) {
    if ((uses.has('bindings') || uses.has('dependencies')) && !entries(consumer?.operations).length)
      contradiction=true
    if (uses.has('bindings') && !entries(consumer?.sources).length) contradiction=true
    if (uses.size>1 && !(uses.size===2 && uses.has('operations') && uses.has('examples')))
      contradiction=true
  }
  const complete=!pending.size
  const status=violations.size || contradiction?'non-conformant':complete?'conformant':'undetermined'
  return {doc,positions,report:{status,rules:[...violations].sort(),complete,contradiction}}
}
