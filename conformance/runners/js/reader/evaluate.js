import {RegExpValidator} from '@eslint-community/regexpp'
import {Decimal, equal} from './decimal.js'
import {pointer} from './check.js'
import {inventory} from './inventory.js'
import {classify} from './worlds.js'

const grammar = new RegExpValidator({ecmaVersion:2020})
const own = Object.hasOwn
function matchesType(t, x) {
  switch (t) {
    case 'integer': return x instanceof Decimal && x.power >= 0n
    case 'number': return x instanceof Decimal
    case 'array': return Array.isArray(x)
    case 'null': return x === null
    case 'object': return x !== null && typeof x === 'object' && !Array.isArray(x) && !(x instanceof Decimal)
    default: return typeof x === t
  }
}

function countOK(count, min, max) {
  const n = new Decimal(String(count))
  return (!min || n.compare(min) >= 0) && (!max || n.compare(max) <= 0)
}

function assertions(s, x, match) {
  if (s.type && ![s.type].flat().some(t => matchesType(t, x))) return false
  if (own(s,'const') && !equal(s.const,x)) return false
  if (s.enum && !s.enum.some(v => equal(x,v))) return false
  if (x instanceof Decimal) {
    if (s.minimum && x.compare(s.minimum) < 0 || s.maximum && x.compare(s.maximum) > 0) return false
    if (s.exclusiveMinimum && x.compare(s.exclusiveMinimum) <= 0 ||
        s.exclusiveMaximum && x.compare(s.exclusiveMaximum) >= 0) return false
    if (s.multipleOf && !x.multipleOf(s.multipleOf)) return false
  }
  if (typeof x === 'string') {
    if (!countOK([...x].length,s.minLength,s.maxLength)) return false
    if (own(s,'pattern') && !match(s.pattern,x)) return false
  }
  if (Array.isArray(x)) {
    if (!countOK(x.length,s.minItems,s.maxItems)) return false
    if (s.uniqueItems && x.some((v,i) => x.slice(0,i).some(w => equal(v,w)))) return false
  }
  if (matchesType('object',x)) {
    if (!countOK(Object.keys(x).length,s.minProperties,s.maxProperties)) return false
    if (s.required?.some(key => !own(x,key))) return false
  }
  return true
}

function marks() { return {keys:new Set(), uncertain:[]} }
function merge(into, from) {
  for (const key of from.keys) into.keys.add(key)
  into.uncertain.push(...from.uncertain)
}

export function evaluator(doc, resources, positions) {
  const {owners,lookup} = inventory(doc,resources,positions)
  const regex = new Map()
  return function evaluate(schema,value) {
    if (schema === undefined) return 'no-schema'
    return classify(choose => {
      const active = new Set()
      function match(pattern,text) {
        if (!regex.has(pattern)) {
          try {
            grammar.validatePattern(pattern,0,pattern.length,{unicode:true})
            regex.set(pattern,new RegExp(pattern,'u'))
          } catch (error) {
            if (!(error instanceof SyntaxError)) throw error
            regex.set(pattern,null)
          }
        }
        return regex.get(pattern)?.test(text) ?? choose('undefined','pattern',pattern,text)
      }

      // Null denotes failure. Success carries annotations at this location.
      function visit(s,x,path,scope) {
        if (typeof s === 'boolean') return s ? marks() : null
        const node = owners.get(s)
        if (!node) return unknown('undefined','unindexed',x)
        const {owner,serial} = node
        const key = JSON.stringify([serial,path])
        if (active.has(key)) return unknown('undefined',['loop',serial],x)
        if (owner.draft === null) return unknown('undefined',['dialect',serial],x)
        const nested = scope.includes(owner) ? scope : [...scope,owner]
        active.add(key)
        try {
          return apply(s,x,path,nested,owner,serial)
        } finally { active.delete(key) }
      }

      function unknown(reason,key,x) {
        const identity = [reason,key,JSON.stringify(x)]
        if (!choose(...identity)) return null
        const result = marks()
        result.uncertain.push(k => choose(...identity,'covered',k))
        return result
      }

      function apply(s,x,path,scope,owner,serial) {
        const legacy = owner.draft === 7
        const same = sub => visit(sub,x,path,scope)
        const child = (sub,k) => visit(sub,x[k],pointer(path,k),scope)
        const done = marks()
        const covered = k => done.keys.has(k) || done.uncertain.some(fn => fn(k))
        const add = result => {
          if (!result) return false
          merge(done,result)
          return true
        }
        for (const kw of legacy ? ['$ref'] : ['$ref','$dynamicRef']) {
          if (!own(s,kw)) continue
          const found = lookup(owner,s[kw],kw === '$dynamicRef',scope)
          const result = found.unknown
            ? unknown(found.unknown,found.key ?? [serial,kw],x) : same(found.schema)
          if (legacy) return result
          if (!add(result)) return null
        }
        if (!assertions(s,x,match)) return null
        for (const sub of s.allOf ?? []) if (!add(same(sub))) return null
        for (const kw of ['anyOf','oneOf']) {
          if (!s[kw]) continue
          let count = 0
          for (const sub of s[kw]) if (add(same(sub))) count++
          if (!count || kw === 'oneOf' && count !== 1) return null
        }
        if (own(s,'not') && same(s.not)) return null
        if (own(s,'if')) {
          const branch = add(same(s.if)) ? 'then' : 'else'
          if (own(s,branch) && !add(same(s[branch]))) return null
        }
        if (matchesType('object',x)) {
          const keys = Object.keys(x)
          for (const [key,deps] of Object.entries((legacy ? s.dependencies : s.dependentRequired) ?? {})) {
            if (!own(x,key)) continue
            if (Array.isArray(deps)) {
              if (!deps.every(k => own(x,k))) return null
            } else if (!add(same(deps))) return null
          }
          if (!legacy) {
            for (const [key,sub] of Object.entries(s.dependentSchemas ?? {})) {
              if (own(x,key) && !add(same(sub))) return null
            }
          }
          for (const k of keys) {
            if (own(s,'propertyNames') && !visit(s.propertyNames,k,pointer(path,k)+'@name',scope)) return null
            let applied = false
            if (s.properties && own(s.properties,k)) {
              if (!child(s.properties[k],k)) return null
              applied = true
            }
            for (const [pattern,sub] of Object.entries(s.patternProperties ?? {})) {
              if (!match(pattern,k)) continue
              if (!child(sub,k)) return null
              applied = true
            }
            if (!applied && own(s,'additionalProperties')) {
              if (!child(s.additionalProperties,k)) return null
              applied = true
            }
            if (applied) done.keys.add(k)
          }
          if (!legacy && own(s,'unevaluatedProperties')) {
            for (const k of keys) {
              if (!covered(k) && !child(s.unevaluatedProperties,k)) return null
              done.keys.add(k)
            }
          }
        }
        if (Array.isArray(x)) {
          const tuple = legacy && Array.isArray(s.items)
          const prefix = legacy ? (tuple ? s.items : []) : (s.prefixItems ?? [])
          const rest = tuple ? s.additionalItems : s.items
          let matches = 0
          for (let i = 0; i < x.length; i++) {
            const sub = i < prefix.length ? prefix[i] : rest
            if (sub !== undefined) {
              if (!child(sub,i)) return null
              done.keys.add(i)
            }
            if (own(s,'contains') && child(s.contains,i)) {
              matches++
              if (!legacy) done.keys.add(i)
            }
          }
          if (own(s,'contains')) {
            const lo = !legacy && s.minContains || new Decimal('1')
            if (!countOK(matches,lo,!legacy && s.maxContains)) return null
          }
          if (!legacy && own(s,'unevaluatedItems')) {
            for (let i = 0; i < x.length; i++) {
              if (!covered(i) && !child(s.unevaluatedItems,i)) return null
              done.keys.add(i)
            }
          }
        }
        return done
      }
      return !!visit(schema,value,'',[])
    })
  }
}
