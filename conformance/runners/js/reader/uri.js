// RFC 3986 §§2-5. Parse generic URI references without URL normalization.
import { isIPv6 } from 'node:net'

const registered = /^(?:[A-Za-z0-9._~!$&'()*+,;=-]|%[a-fA-F0-9]{2})*$/u
const future = /^[Vv][A-Fa-f0-9]+\.[A-Za-z0-9._~!$&'()*+,;=:-]+$/u
const pathChars = /^(?:[A-Za-z0-9._~!$&'()*+,;=:@/-]|%[a-fA-F0-9]{2})*$/u

function authorityOK(value) {
  const at = value.indexOf('@')
  if (at !== -1 && !value.slice(0, at).split(':').every(s => registered.test(s))) return false
  const hostPort = value.slice(at + 1)
  const host = hostPort.replace(/:[0-9]*$/u, '')
  if (!host.startsWith('[')) return registered.test(host)
  if (!host.endsWith(']')) return false
  const literal = host.slice(1, -1)
  return future.test(literal) || (!literal.includes('%') && isIPv6(literal))
}

export function parseURI(text) {
  if (typeof text !== 'string') return null
  const parts = /^(?:([a-zA-Z][a-zA-Z0-9+.-]*):)?(?:\/\/([^/?#]*))?([^?#]*)(?:\?([^#]*))?(?:#(.*))?$/su.exec(text)
  if (!parts) return null
  const [, scheme, authority, path, query, fragment] = parts
  if (authority !== undefined && !authorityOK(authority)) return null
  if (!scheme && authority === undefined && path.split('/', 1)[0].includes(':')) return null
  if (!pathChars.test(path)) return null
  for (const component of [query, fragment]) {
    if (component !== undefined && !pathChars.test(component.replaceAll('?', '/'))) return null
  }
  return {scheme, authority, path, query, fragment}
}

function removeDots(path) {
  const out = []
  let i = 0
  while (i < path.length) {
    const slash = path[i] === '/'
    const begin = slash ? i + 1 : i
    const next = path.indexOf('/', begin)
    const end = next < 0 ? path.length : next
    const segment = path.slice(begin, end)
    if (segment === '.' || segment === '..') {
      if (slash && segment === '..') out.pop()
      if (slash && next < 0) out.push('/')
      i = slash ? end : end + 1
    } else {
      out.push(path.slice(i, end))
      i = end
    }
  }
  return out.join('')
}

// The caller keeps an absent base distinct from a resource with an empty path.
export function resolve(ref, base) {
  if (!ref || (!ref.scheme && !base)) return null
  let {scheme, authority, path, query, fragment} = ref
  if (!scheme) {
    scheme = base.scheme
    if (authority === undefined) {
      authority = base.authority
      if (path === '') {
        path = base.path
        query ??= base.query
      } else if (!path.startsWith('/')) {
        const prefix = authority !== undefined && !base.path
          ? '/' : base.path.slice(0, base.path.lastIndexOf('/') + 1)
        path = prefix + path
      }
    }
  }
  return {scheme, authority, path: removeDots(path), query, fragment}
}

export function resourceKey(uri, keepFragment = false) {
  let key = uri.scheme + ':'
  if (uri.authority !== undefined) key += '//' + uri.authority
  key += uri.path
  if (uri.query !== undefined) key += '?' + uri.query
  if (keepFragment && uri.fragment) key += '#' + uri.fragment
  return key
}
