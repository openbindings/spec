# `openbindings.openapi-3.1` kind

**Status: unpublished candidate.** This document defines the candidate kind
`openbindings.openapi-3.1@1`. The project has not published it under the
[binding-specification lifecycle](../README.md#publication-lifecycle), so it may
change in place ([PB-03](../PROJECT-POLICY.md#pb-03-published-meaning-and-revisions)).

## 1. Status and identifier

**[convention]** A source's kind says what the source's data, and the data of each
binding naming the source, mean (Core §6). A source of this kind carries or addresses an OpenAPI 3.1
description, and a binding naming it identifies one operation in it. This document says
what acting on such a binding means: the HTTP request that results, how the response
becomes the operation's value or outcome, which choices the caller supplies, and where
credentials may go.

**[convention]** The candidate identifier is `openbindings.openapi-3.1@1`, spelled as
[PB-01](../PROJECT-POLICY.md#pb-01-exact-project-identifiers) prescribes. It is an
unpublished candidate under PB-03: this text changes in place, and the identifier names
nothing an implementation may claim. Until publication, implementations use private kind
strings of their own, so a stored document cannot change meaning when the candidate does
(OA31-01).

**[convention]** The kind covers the OpenAPI 3.1 line alone, as OAS §4.1 puts the feature
set in `major.minor`; other lines, 2.0 included, are outside it (§5.2, §11).

## 2. Conventions

**[incorporated]** The key words MUST, MUST NOT, REQUIRED, SHOULD, SHOULD NOT, MAY and
OPTIONAL are interpreted as described in BCP 14
([RFC 2119](https://www.rfc-editor.org/rfc/rfc2119),
[RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)) only when they appear in all
capitals.

**[convention]** Every normative paragraph, list item and table row carries one of six
provenance labels:

| Label | Meaning |
| --- | --- |
| `[incorporated]` | The cited source states the rule. |
| `[pin]` | The cited authority is ambiguous or silent on something that changes the effect at the target or the caller's values or outcome, and this document decides, naming the losing reading where it is not obvious. |
| `[convention]` | No authority speaks; this document decides. |
| `[configuration point]` | The caller supplies the choice, in context (§9). |
| `[exclusion]` | Outside the accepted domain, with what would reopen it. |
| `[limit]` | Admitted, with what is not covered. |

The status line, the overview (§4), §13, examples, and paragraphs marked informative or
explaining the rule before them carry no label and add no requirement.

**[convention]** Terms:

- **Target**: the Operation Object a binding identifies (§6.2).
- **Invocation**: one act on a binding, with at most one input value and one context,
  ending in one outcome (§8.1).
- **Refused**: completed unsuccessfully before any request of the operation is sent;
  obtaining the description (§5.3) may have happened. What **cannot be sent** is refused.
- **Unusable**: said of a declaration the kind cannot act on; targets depending on it
  cannot be sent (§5.4).
- **Native request**: the JSON value standing for one HTTP request (§7.2).
- **Destination origin**: the origin of the invocation's first request (§7.5).

**[convention]** "OAS §x" cites OpenAPI 3.1.2 and "Core §x" OpenBindings 0.2.0; RFCs
are cited by number and section at §3's editions; `OA31-NN` numbers rules of §14.

**[convention]** Refusing before any effect is always allowed. This document says what
acting on a binding means, never what an implementation must support.

## 3. Authorities

**[pin]** The OpenBindings Core authority is one exact version.
This kind incorporates [OpenBindings Specification 0.2.0](../../openbindings.md).

**[pin]** Each other authority is incorporated at one edition:

| Authority | Edition | Governs |
| --- | --- | --- |
| OpenAPI Specification | [3.1.2](https://spec.openapis.org/oas/v3.1.2.html) | The description: paths, parameters, media, servers, security |
| JSONata | The documentation of jsonata-js at tag v2.2.2, commit `6c7e95fdbf4405a1e741852a7cd8cd985b4305bb`, directory [`docs`](https://github.com/jsonata-js/jsonata/tree/6c7e95fdbf4405a1e741852a7cd8cd985b4305bb/docs) | The expressions of `output`, `failure` and a string `input` (§10) |
| YAML | [1.2.2](https://yaml.org/spec/1.2.2/) | Description text (§5.2) |
| JSON | [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259) | Values and content |
| JSON Schema | Draft 2020-12, [Core](https://json-schema.org/draft/2020-12/json-schema-core.html) and [Validation](https://json-schema.org/draft/2020-12/json-schema-validation.html), the dialect OAS §4.8.24 incorporates | The data schemas (§5.1, §6.1) and the property schemas a form body reads (§7.4) |
| URI | [RFC 3986](https://www.rfc-editor.org/rfc/rfc3986) | `location`, references, request targets |
| URI templates | [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570), through OAS Appendix C | Parameter styles |
| JSON Pointer | [RFC 6901](https://www.rfc-editor.org/rfc/rfc6901), through OAS §4.6 | Reference fragments |
| HTTP semantics | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110) | The exchange |
| HTTP caching | [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111) | Reusing a retrieved description (§5.3) |
| Cookies | [RFC 6265](https://www.rfc-editor.org/rfc/rfc6265) | Cookie parameters and API keys |
| Origins | [RFC 6454](https://www.rfc-editor.org/rfc/rfc6454) | Destination and credential keys (§9.2) |
| URL Standard | [Review Draft of 18 August 2026](https://url.spec.whatwg.org/review-drafts/2026-08/) | Host form and target stability (§7.5) |
| Bearer tokens | [RFC 6750](https://www.rfc-editor.org/rfc/rfc6750) | `bearer`, `oauth2`, `openIdConnect` credentials |
| Basic authentication | [RFC 7617](https://www.rfc-editor.org/rfc/rfc7617) | `basic` credentials |
| Base64 | [RFC 4648](https://www.rfc-editor.org/rfc/rfc4648) | Octet values |
| Form data | [RFC 7578](https://www.rfc-editor.org/rfc/rfc7578), through OAS §4.8.15.3 | `multipart/form-data` content |
| MIME media types | [RFC 2046](https://www.rfc-editor.org/rfc/rfc2046) | Grounds of the text charset pin (§8.2) |
| ECMAScript | ECMA-262, 11th edition (2020), the edition Core §13.1 cites | Regular expressions in expressions (§10) |

Informative: W3C Secure Contexts (§7.6), the WHATWG Fetch Standard (§7.8) and IEEE 754
(§10) are named as grounds of pins whose content this document states in full.

**[convention]** Core governs first, then OAS 3.1.2 with what it incorporates, then this
document where those are silent or ambiguous. Where two incorporated authorities differ,
the rule meeting the difference names its choice.

**[pin]** JSONata means what the pinned documentation says; where it is silent, the
behaviour of jsonata-js at the same commit governs, except where §10 says otherwise
(OA31-39).

## 4. Overview (informative)

A binding names one operation of the source's OpenAPI document by path and method. The
caller's input value becomes a native request, `{path, query, header, cookie, body}`,
directly, through a member map naming the input member that fills each slot, or through
a JSONata expression. The kind serializes it into one HTTP request as OpenAPI describes,
sends it to the server the document and context select with the credentials context holds
for that destination, and turns the final response into at most one output value or an
outcome. This OBI binds `getTask` to an embedded description:

```json
{
  "openbindings": "0.2.0",
  "operations": {
    "getTask": {
      "input": {
        "type": "object",
        "properties": {
          "id": {"type": "string"},
          "fields": {"type": "array", "items": {"type": "string"}}
        },
        "required": ["id"]
      },
      "output": {"$ref": "#/schemas/Task"}
    }
  },
  "sources": {
    "tasks": {
      "kind": "openbindings.openapi-3.1@1",
      "data": {
        "location": "https://api.example.com/openapi.json",
        "document": {
          "openapi": "3.1.1",
          "info": {"title": "Tasks", "version": "1.4.0"},
          "servers": [{"url": "https://api.example.com/v1"}],
          "security": [{"apiKey": []}],
          "paths": {
            "/tasks/{taskId}": {
              "get": {
                "operationId": "getTask",
                "parameters": [
                  {"name": "taskId", "in": "path", "required": true, "schema": {"type": "string"}},
                  {"name": "fields", "in": "query", "explode": false, "schema": {"type": "array", "items": {"type": "string"}}}
                ],
                "responses": {
                  "200": {"description": "The task.", "content": {"application/json": {}}},
                  "404": {"description": "No such task.", "content": {"application/problem+json": {}}}
                }
              }
            }
          },
          "components": {
            "securitySchemes": {
              "apiKey": {"type": "apiKey", "in": "header", "name": "X-API-Key"}
            }
          }
        }
      }
    }
  },
  "bindings": {
    "getTask.tasks": {
      "operation": "getTask",
      "source": "tasks",
      "data": {
        "path": "/tasks/{taskId}",
        "method": "get",
        "input": {"path": {"taskId": "id"}, "query": {"fields": "fields"}}
      }
    }
  },
  "schemas": {
    "Task": {
      "type": "object",
      "properties": {
        "id": {"type": "string"},
        "title": {"type": "string"},
        "done": {"type": "boolean"}
      },
      "required": ["id", "title"]
    }
  }
}
```

The caller invokes `getTask.tasks` with this input:

```json
{"id": "t-42", "fields": ["title", "done"]}
```

and this context:

```json
{"credentials": {"https://api.example.com": {"apiKey": "k-123"}}}
```

The member map in `input` puts the input member `id` in the path parameter `taskId` and
`fields` in the query parameter `fields`, giving the native request
`{"path": {"taskId": "t-42"}, "query": {"fields": ["title", "done"]}}`.
The embedded document's one server applies as written, so the destination origin is
`https://api.example.com`, and context holds a credential for the one security
alternative, `apiKey`, under that origin. The request is:

```http
GET /v1/tasks/t-42?fields=title,done HTTP/1.1
Host: api.example.com
Accept: application/json, application/problem+json
X-API-Key: k-123
```

An implementation also sends `Accept-Encoding` and its own `User-Agent` (§7.7). The
server answers:

```http
HTTP/1.1 200 OK
Content-Type: application/json

{"id": "t-42", "title": "Write the kind specification", "done": false}
```

The invocation succeeds with that JSON value as its one output value. A `404` would
complete unsuccessfully with `openbindings.openapi.status` and no value, because the
binding has no `failure` expression; §8.3 shows one that maps it.

## 5. Source data

### 5.1 Forms

**[convention]** Source data is an object holding `document`, `location`, or both.
Members whose names begin with `x-` carry no meaning, after Core §12. Absent data, other
values and any other member are not valid under this kind, and every use of the source
is refused (OA31-04):

| Member | Value | Meaning |
| --- | --- | --- |
| `document` | An object, or a string | The entry document: an object is its JSON value, a string is its text (§5.2) |
| `location` | A string holding an absolute URI with no fragment (RFC 3986 §4.3) | The entry document's retrieval URI and base (§5.3) |

**[convention]** This schema states which source data is valid; §5.2 adds what a schema
cannot express:

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "document": {
      "oneOf": [
        {
          "type": "object",
          "required": ["openapi"],
          "properties": {"openapi": {"type": "string", "pattern": "^3\\.1\\.(0|[1-9][0-9]*)$"}}
        },
        {"type": "string"}
      ]
    },
    "location": {"type": "string", "pattern": "^[A-Za-z][A-Za-z0-9+.-]*:[^#]*$"}
  },
  "patternProperties": {"^x-": true},
  "additionalProperties": false,
  "anyOf": [{"required": ["document"]}, {"required": ["location"]}]
}
```

**[pin]** With `document` alone, the entry document is embedded and has no base URI.
With `location` alone, it is the representation obtained by dereferencing `location`
when the source is used (§5.3). With both, `document` is the entry document and
`location` its retrieval URI (RFC 3986 §5.1.3) and base, never dereferenced to obtain
the entry document (OA31-05).

### 5.2 Accepted documents

**[pin]** An object `document` is the document's JSON value. A string `document`, or a
retrieved representation, is text read as a YAML 1.2 stream (YAML 1.2.2), which reads
any JSON text as the same value, holding exactly one document.
Nodes resolve under the JSON schema ruleset (YAML 1.2.2 §10.2), the restriction OAS §4.2
places on tags, and a plain scalar used as a mapping key is read as its text, so a key
written `200` is `"200"`. Another tag, a key that is not a scalar, or a repeated key in
one mapping makes the document unusable: YAML requires unique keys, OAS §4.2 unique
patterned fields, and a repeat would change which declaration applies. A retrieved
representation's octets are read as UTF-8 whatever its `Content-Type` says, and octets
that are not UTF-8 make it unusable. Choosing JSON or YAML by media type or file extension, the losing reading,
would let two implementations read the same octets differently (OA31-03).

**[incorporated]** The root is an object whose `openapi` is a string `3.1.` followed by a
patch number, and every such document is read under OAS 3.1.2: "the patch version SHOULD
NOT be considered by tooling" (OAS §4.1) (OA31-02).

**[convention]** A root that is not an object, or an `openapi` that is absent or names
another line, is outside this kind: embedded, the source data is not valid; retrieved,
the source is unusable for that use. These are the only conditions that make a whole
source unusable before its targets are considered (§5.4).

### 5.3 Obtaining a document by `location`

**[pin]** `location` is dereferenced under its scheme's own rules, and whether that
succeeded is the scheme's affair. For `http` and `https`, the representation is the
content of a complete final 2xx response, codings removed; anything else is a failure to
obtain it. A stored response that RFC 9111 §4 allows reusing counts. Retrieval follows
redirects as §7.8 does and attaches no credential (§11) (OA31-05).

**[pin]** A resource is obtained when the invocation or pull that needs it uses the
source. One invocation or pull acts on one reading of every resource it uses, the entry
document and each referenced resource alike. A failure to obtain one makes the source, or
the target depending on it, unusable for that use. Obtaining is a network request subject
to the host's destination policy (§12), and no part of the operation.

**[pin]** The base for references and relative servers is `location` as written, also when
retrieving it was redirected. RFC 3986 §5.1.3 would take the last URI of a redirected
retrieval, letting whoever serves the description move every relative destination.

### 5.4 References and defects

**[incorporated]** A relative reference resolves against the base of the document holding
it (OAS §4.6; RFC 3986 §5.2): `location` for the entry document, the retrieval URI for a
referenced one. A fragment in a JSON or YAML document is a JSON Pointer (RFC 6901; OAS
§4.6). An embedded document without `location` has no base, so a reference in it that is
neither same-document nor absolute cannot be resolved.

**[limit]** An external reference resolves by URI to a resource the implementation
obtains or the caller supplies outside the source; source data carries no other
resources. A multi-file description is used through `location` or bundled into one
document (OA31-06).

**[pin]** A security scheme name in a Security Requirement Object resolves against the
entry document's Components Object, also in a referenced document, as OAS §4.3.3
recommends where it leaves the choice open (OA31-08).

**[pin]** A defect stays with the declaration that owns it: an unresolvable reference, a
malformed declaration or a missing field makes only that declaration unusable, and only
targets that depend on it cannot be sent. A target depends on its Paths entry and Path
Item chain, its Operation Object, its effective parameters, its request body when content
is sent, its effective servers, its effective security and the schemes it names, and its
Response Objects' media keys (§7.7). A defect in `info`, `tags`, an unused component or
another operation affects it not at all. A document whose declared targets are all
defective is unusable as a whole; one that declares none is not defective (OAS §4.8.8)
(OA31-07).

## 6. Binding data and target

### 6.1 Members

**[convention]** Binding data is an object holding `path` and `method`, optionally
`media`, `input`, `output` and `failure`, and meaningless `x-` members. Absent data, other
values and any other member are not valid under this kind, and every invocation of the
binding is refused (OA31-09):

| Member | Value | Meaning |
| --- | --- | --- |
| `path` | A string | An exact key of the entry document's Paths Object (§6.2) |
| `method` | `get`, `put`, `post`, `delete`, `options`, `head`, `patch` or `trace` | The Path Item field holding the target |
| `media` | A string | The request content's media type, where §6.3 needs one |
| `input` | A member map, or a string | How the operation's input value becomes the native request: an object maps request slots to input members, a string is a JSONata expression (§7.2) |
| `output` | A string | A JSONata expression from a final 2xx response to the output value (§8.3) |
| `failure` | A string | A JSONata expression from a final non-2xx response to an output value or to none (§8.3) |

**[convention]** This schema states which binding data is valid:

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "path": {"type": "string", "pattern": "^/"},
    "method": {"enum": ["get", "put", "post", "delete", "options", "head", "patch", "trace"]},
    "media": {"type": "string"},
    "input": {
      "oneOf": [
        {"type": "string"},
        {
          "type": "object",
          "properties": {
            "path": {"$ref": "#/$defs/slots"},
            "query": {"$ref": "#/$defs/slots"},
            "header": {"$ref": "#/$defs/slots"},
            "cookie": {"$ref": "#/$defs/slots"},
            "body": {"type": "string"}
          },
          "additionalProperties": false
        }
      ]
    },
    "output": {"type": "string"},
    "failure": {"type": "string"}
  },
  "required": ["path", "method"],
  "patternProperties": {"^x-": true},
  "additionalProperties": false,
  "$defs": {
    "slots": {"type": "object", "additionalProperties": {"type": "string"}}
  }
}
```

**[pin]** An `output`, a `failure` or a string `input` that is not a JSONata expression
under the edition of §3 makes the binding unusable.

### 6.2 The target

**[pin]** `path` matches a key of the entry document's Paths Object exactly, with no
template matching, case folding or normalization, and `method` is the lowercase Path Item
field. A `path` naming no key, or a `method` naming no Operation Object in the resolved
Path Item, identifies no target, and the invocation is refused. Only the entry document's
Paths Object contributes targets, as only it contributes URLs (OAS §4.3.3) (OA31-10).

**[incorporated]** Webhooks and callbacks describe requests the API makes (OAS §4.8.1.1,
§4.8.18) and are never targets. An operation that declares callbacks is a target, and its
callbacks do not affect its request.

**[pin]** A Path Item `$ref` merges the Path Item it names into the referring one, field
by field through the whole chain. A field present in two Path Items of the chain, or a
cycle, makes the Path Item unusable; OAS §4.8.9.1 leaves both undefined.

**[incorporated]** The effective parameters are the Operation Object's and the Path Item's
that it does not override, a parameter being identified by `name` and `in` (OAS
§4.8.9.1, §4.8.10.1). A list holding one parameter twice is unusable.

**[pin]** Header parameter names compare ignoring ASCII case, as HTTP field names do (OAS
§4.8.12.1): an operation header parameter overrides a Path Item one equal ignoring case,
and two effective header parameters equal ignoring case make the target unusable. Other
names compare exactly: "Parameter names are case sensitive" (OAS §4.8.12.2.1) (OA31-11).

**[incorporated]** Each template expression in `path` corresponds to a path parameter (OAS
§4.8.12.2.1); a template expression without one, or a path parameter in no template
expression, makes the target unusable. A header parameter named `Accept`, `Content-Type`
or `Authorization` "SHALL be ignored": it is not an effective parameter.

### 6.3 Request media

**[pin]** When the native request has a `body`, its media type is chosen as follows; OAS
§4.8.13.1 says the most specific matching key applies, not who chooses among keys
(OA31-12):

1. With `media`, a concrete media type with no `*`, the applicable Media Type Object is
   the most specific declared key matching it: the same type and subtype, else `type/*`,
   else `*/*`. If none matches, the binding is unusable.
2. Without `media`, a single concrete declared key is the media type; among several keys,
   exactly one concrete JSON type (`application/json` or a `+json` subtype) is; a single
   key `*/*` or `application/*` resolves to `application/json`. Otherwise content cannot
   be sent.
3. Types and subtypes compare ignoring ASCII case (RFC 9110 §8.3.1), and parameters take
   no part. Two declared keys with the same type and subtype make the request body
   unusable.

So `{application/vnd.acme+json, */*}` sends `application/vnd.acme+json`, `{text/plain,
*/*}` and `{text/*}` need `media`, and `"media": "text/csv"` against `{text/*, */*}`
applies `text/*`. Media is binding data, not context, because it decides how the input
value becomes octets, which is part of what the binding claims (Core §5.3).

## 7. The interaction

### 7.1 One request

**[pin]** An invocation makes one HTTP request (RFC 9110) with the target's method, at the
URL §7.5 builds, plus the redirects it follows (§7.8), and never repeats it. The request is sent after input closes; a second input
value refuses the invocation before anything is sent (OA31-13).

### 7.2 The native request

**[incorporated]** The native request is a JSON object `{path, query, header, cookie,
body}`, each member optional. `path`, `query`, `header` and `cookie` are objects keyed by
the declared name of a parameter in that location, as OAS identifies a parameter by
`name` and `in`; `body` is the value of the request content.

**[convention]** `input` says how the operation's input value becomes the native request.
It takes one of three forms (OA31-14):

- **Absent.** The input value is the native request.
- **A member map.** An object of the native request's shape whose every value is the name
  of a top-level member of the input value, the member that supplies that slot:
  `{"path": {"id": "id"}, "query": {"limit": "limit"}, "body": "newTask"}`. A slot whose
  member is absent from the input value is omitted, and a member present as `null`
  supplies `null`. One member may supply several slots. Members the map does not name
  never reach the request. The map holds member names only, with no constants, defaults,
  nesting or computation, and nothing is evaluated; anything more is the string form.
- **A string.** One JSONata expression, evaluated over the input value alone (§10),
  produces the native request.

**[convention]** A member map is static binding data that, like `path` and `method`,
computes nothing, so it is no second transform language beside JSONata (PB-04). A slot
naming a parameter the target does not declare in that location, a `body` slot for a
target without a Request Body Object, or two `header` slots equal ignoring ASCII case,
makes the binding unusable. Slot names match declared names as native request members do
(below). An input value that is not an object has no members, so every slot is omitted.

**[pin]** With no input value, the native request is the empty object: without `input`
directly, under a member map because every slot is omitted, and under a string `input`
because the expression is evaluated with `$` undefined and an undefined result is the
empty native request. Core §5.1 lets a kind take an empty value or none.

**[pin]** The native request must be an object of the five members, with `path`,
`query`, `header` and `cookie` objects, or it cannot be sent. Members of `path`, `query`
and `cookie` match effective parameter names exactly, members of `header` ignoring ASCII
case, and two `header` members equal ignoring case cannot be sent. A member naming no
effective parameter in its location cannot be sent: an undeclared name gets no meaning.
An absent member contributes nothing, but an absent required parameter (every path
parameter, and any with `required: true`), an absent `body` whose Request Body Object has
`required: true`, and a `body` for a target without one cannot be sent.

**[incorporated]** An absent `body` sends no content, and `"body": null` is JSON null.

**[pin]** A repeated member name in the input value counts its last occurrence, as on
receipt (§8.2). In all three forms a number taken from the input value keeps its exact
value.

### 7.3 Parameter serialization

**[incorporated]** A parameter with `schema` is serialized by its `style` and `explode`,
with OAS's defaults (OAS §4.8.12.2.2, §4.8.12.3), as RFC 6570 expansion defines them (OAS
Appendix C), and the styles without an RFC 6570 equivalent as OAS §4.8.12.6 shows them. A
combination OAS marks `n/a` cannot be sent. A parameter with `content` is its value
represented under its one media type as request content would be (§7.4), percent-encoded
in a path or query (OAS §4.8.12.4) (OA31-15).

**[pin]** A string is its characters and a boolean `true` or `false`. A number is the
plain decimal numeral of its exact value: an optional `-`, digits, and a fraction only
when it is not an integer, with no trailing zeros and no exponent, so `1e2` and `100.0`
are both `100` and negative zero is `0`. OAS Appendix B leaves these conversions
implementation-defined, which would make `?limit=1e2` and `?limit=100` both correct
(OA31-16).

**[incorporated]** A null value, an empty array and an empty object serialize as OAS's
undefined values (OAS §4.8.12.6; RFC 6570 §2.3): `simple` gives the empty string, `form`
`name=`, `matrix` `;name` and `label` `.` (OA31-17).

**[pin]** An array item or object member value that is itself an array, an object or null
cannot be sent, as OAS Appendix C.1 leaves deeper compound values implementation-defined.
Object members serialize in the order the value presents them.

**[pin]** In a path or query, every character outside RFC 3986's unreserved set (§2.3) is
percent-encoded as its UTF-8 octets in uppercase hexadecimal (RFC 3986 §2.1), and in query
names and values `~` too, the "safest approach" of OAS §4.8.12.4 for form-urlencoded
content, which query strings are there. Style delimiters stay unencoded, except those OAS
§4.8.12.6 shows encoded: `%20` for `spaceDelimited`, `%7C` for `pipeDelimited`, `%5B` and
`%5D` in `deepObject` names. Query names encode like values (OAS Appendix C.3) (OA31-18).

**[pin]** Under `allowReserved: true`, reserved characters and valid percent-encoded
triples pass unencoded (RFC 6570 §3.2.3), except `#`, `&`, `+`, `[` and `]`, which OAS
§4.8.12.2.2 leaves to the application and which stay encoded, so a value never introduces
a query pair or a fragment.

**[pin]** A path value that would produce a `.` or `..` segment cannot be sent, because RFC
3986 §5.2.4 would remove it and change the target.

**[pin]** Query pairs of different parameters, and of query API keys (§7.6), follow no
order this kind defines; the pairs one parameter contributes keep their order. Pairs are
joined with `&` after `?`; with none there is no `?`.

**[incorporated]** A header parameter uses `simple` style, is never percent-encoded (OAS
§4.8.12.2.2), and is one field line.

**[pin]** A header name must be a token (RFC 9110 §5.6.2), and its value only visible
US-ASCII characters, space and tab, not beginning or ending with space or tab (RFC 9110
§5.5); otherwise it cannot be sent (OA31-19).

**[pin]** Each cookie parameter is one `name=value` cookie-pair, and a request's pairs go
in one `Cookie` field separated by `; ` (RFC 6265 §4.2.1), in no defined order. With
`schema` the pair is `form` style without the leading `?`, percent-encoded as in a path;
with `content` its value is the media representation, not percent-encoded (OAS Appendix
D.1). The name must be a token and the value cookie-octets (RFC 6265 §4.1.1); a
serialization that is not one such pair, as an exploded array or object gives, cannot be
sent (OAS Appendix D.1).

### 7.4 Request content

**[pin]** The body value becomes the request content under the media type §6.3 chose, the
inverse of how §8.2 reads a response. A body of a JSON type the row does not admit
cannot be sent (OA31-20):

| Media type | Body value | Content |
| --- | --- | --- |
| JSON: `application/json`, or a `+json` subtype | Any JSON value | Its JSON text (RFC 8259) in UTF-8, numbers exact |
| Text: `text/*`, or any type with a `charset` parameter | A string | Its UTF-8 octets. A `charset` other than `utf-8` or `us-ascii` cannot be sent, nor can a non-ASCII string under `us-ascii` |
| `application/x-www-form-urlencoded`, `multipart/form-data` | An object | As below |
| Any other | A string in canonical Base64: RFC 4648 §4 alphabet, padded, no whitespace | The octets it encodes |

**[convention]** `Content-Type` is the media type exactly as `media` or the chosen key
writes it, with no parameter added except the `boundary` of `multipart/form-data`.

**[incorporated]** Content goes with GET, HEAD and DELETE too when the target declares a
request body and the native request has a `body`; OAS §4.8.10.1 permits it without
well-defined semantics.

**[incorporated]** In a form body each member is a field named by the member name (OAS
§4.8.15; RFC 7578 §4.2); in `multipart/form-data` an array member is one part per item,
each with that name (OAS §4.8.15.3; RFC 7578 §4.3); a null member contributes nothing
(OAS §4.8.15.1.1). A member whose Encoding Object sets `style`, `explode` or
`allowReserved` serializes as a `query` parameter with those fields would (OAS
§4.8.15.1.2), in `multipart/form-data` without percent-encoding, each name and value
becoming a part (OAS Appendix C) (OA31-21).

**[pin]** Any other member has a media type: its Encoding Object's `contentType` when that
names one concrete media type, else OAS's default for the property's type (OAS
§4.8.15.1.1). The property schema is the member's entry in the `properties` of the Media
Type Object's `schema`, following `$ref`s; its type is its `type` when that is one type
name, or an array of one type name and `"null"`. With no `type` it takes OAS's row for an absent
type, `application/octet-stream`. With no property schema, or a `type` of any other
form, the JSON type of the member's value stands in. The member's content is its value
under that media type by the table above, a number or boolean under text being its text
(§7.3).

**[pin]** `application/x-www-form-urlencoded` content is `name=value` pairs joined by `&`,
encoded as query values are (§7.3), an array member without `style` giving one pair per
item. Each `multipart/form-data` part carries `Content-Disposition: form-data;
name="<name>"` and the member's `Content-Type`. Members go in the order the body presents
them. A name that is not ASCII, or holds `"`, CR or LF, cannot be sent; RFC 7578 §5.1
leaves non-ASCII names to practice.

**[limit]** A member whose `contentType` is a list or a range cannot be sent, since nothing
in the binding chooses among them. Encoding `headers` other than `Content-Type` are not
sent, and a required one makes the request body unusable.

**[exclusion]** A `multipart/form-data` string member whose property schema declares
`contentEncoding` cannot be sent: OAS §4.8.15.3 equates it with a
`Content-Transfer-Encoding` part header, which RFC 7578 §4.7 deprecates. A demonstrated
need reopens it. In `application/x-www-form-urlencoded` such a member is sent as its own
text, as OAS §4.4.2 embeds encoded binary in text formats.

### 7.5 Servers and the destination

**[incorporated]** The effective servers are the Operation Object's `servers`, else the
Path Item's, else the document's; an absent or empty list is one server at `/` (OAS
§4.8.1.1, §4.8.9.1, §4.8.10.1). A variable `{name}` in a server URL takes the value
context supplies, else its `default`, which "SHALL be sent if an alternate value is not
supplied" (OAS §4.8.6.1); a supplied value outside a declared `enum` cannot be sent, and
a variable without a Server Variable Object makes its server unusable (OA31-22).

**[configuration point]** Context `server` (§9.1) selects an effective server and its
variable values, or replaces the effective servers with the caller's own base URL; §9.3
says when it is required.

**[incorporated]** A relative server URL resolves against the base of the document holding
its Server Object (OAS §4.8.5.1; RFC 3986 §5.2). The default `/` of an embedded document
without `location` therefore has no base.

**[pin]** The target URL is the server URL after substitution and resolution, or the
caller's base URL, less one trailing `/`, followed by `path` with its templates expanded
("appended (no relative URL resolution)", OAS §4.8.8.1) and by the query (§7.3)
(OA31-23).

**[pin]** A target URL cannot be sent when its scheme is not `http` or `https`, when it
holds userinfo (RFC 3986 §3.2.1), when its server URL holds a query or fragment (which
OAS §4.8.5.1 forbids), or when the URL Standard's parser (§4.4) and serializer (§4.5)
would not reproduce it exactly: a host not in the form its host parser produces (§3.5),
an explicit default port, a capitalized scheme or a character the parser would encode.
Every host then sends the same request target.

**[pin]** The destination origin is the origin (RFC 6454 §4) of the target URL of the
invocation's first request.

**[pin]** For a source with `location` alone, a request may go only to the origin of
`location` as written in the source data, unless context `server` names the destination
by a declared server's URL or the caller's base URL; otherwise `server` is required, and
a `server.url` the current reading no longer declares is required again. Embedded
documents' servers apply as written. Origin-bound credentials (§9.2) protect secrets, but
not the caller's input values, from a mutable remote document (OA31-24).

This document declares two servers, the second with a variable:

```json
{
  "servers": [
    {"url": "https://api.example.com/v1"},
    {
      "url": "https://example.com/sandbox/{region}",
      "variables": {"region": {"default": "us", "enum": ["us", "eu"]}}
    }
  ]
}
```

Two servers are effective, so context needs `server`. With this context:

```json
{
  "server": {"url": "https://example.com/sandbox/{region}", "variables": {"region": "eu"}},
  "credentials": {
    "https://api.example.com": {"apiKey": "k-123"},
    "https://example.com": {"apiKey": "k-sandbox"}
  }
}
```

`getTask` goes to `https://example.com/sandbox/eu/tasks/t-42` with
`X-API-Key: k-sandbox`; the production key is never read. With `"region": "ap"` the
invocation cannot be sent.

### 7.6 Security

**[incorporated]** The effective security is the Operation Object's `security` when
present, an empty list included, else the document's. Each Security Requirement Object is
an alternative: "only one of the entries in the list needs to be satisfied", all schemes
of that entry must be, and `{}` is anonymous access (OAS §4.8.10.1, §4.8.30). All schemes
of the chosen alternative apply; credentials of other alternatives are never sent
(OA31-25).

**[pin]** Alternatives with the same set of scheme names are one alternative, scopes not
changing the request. An absent or empty effective security has one alternative, the
anonymous one.

**[pin]** An alternative is unusable when a name in it resolves to no security scheme
(§5.4), names an `http` scheme other than `basic` or `bearer`, ignoring case (OAS
§4.8.27.1), names an API key whose name §7.7 forbids, or has two credentials, or a
credential and an effective parameter, contributing the same header name ignoring case,
query name or cookie name; and, when it needs a bearer token, at a destination neither
`https` nor loopback (below).

**[configuration point]** The alternative is chosen in this order:

1. Context `security` naming the scheme set of an alternative chooses it, `[]` the
   anonymous one. A set naming no usable alternative requires `security` again.
2. Otherwise, of the usable alternatives that need credentials and no `mutualTLS`, the
   only one whose every scheme has a credential under the destination origin (§9.2).
3. Otherwise, when none is satisfied, the anonymous alternative if it exists.
4. Otherwise context is required (§9.3).

**[pin]** A credential takes its scheme's form and placement (OA31-26):

| Scheme | Credential | Placement |
| --- | --- | --- |
| `apiKey` | A string | At the declared `name` in the declared location (OAS §4.8.27.1): in a header or cookie unchanged, if a valid field value or cookie-octets; in the query as a pair encoded as query values are (§7.3) |
| `http` `bearer`, `oauth2`, `openIdConnect` | A string: the access token | `Authorization: Bearer <token>` (RFC 6750 §2.1). A token that is not a `b64token` cannot be sent |
| `http` `basic` | `{"username": <string>, "password": <string>}` | Each normalized to Unicode Normalization Form C, joined as `username:password`, encoded as UTF-8, then Base64: `Authorization: Basic <value>` (RFC 7617 §2). RFC 7617 leaves the encoding undefined; the pin takes the one its `charset="UTF-8"` asks for (§2.1). A username holding `:`, or either holding a control character, cannot be sent |
| `mutualTLS` | None in context | A client certificate the host's transport presents for the destination origin. Only an explicit `security` choice satisfies it, and without the certificate it cannot be sent |

**[incorporated]** RFC 6750 §5.3 requires TLS "or equivalent transport security" for every
request carrying a bearer token, so a bearer token goes only to an `https` origin or a
loopback host.

**[pin]** The loopback hosts are `localhost`, IPv4 addresses in `127.0.0.0/8` and `::1`;
counting them as equivalent transport security follows W3C Secure Contexts' potentially
trustworthy origins.

**[convention]** The kind never acquires, refreshes or stores a token; credentials come
only from context.

This target declares three alternatives:

```json
{
  "security": [{"bearer": []}, {"apiKey": []}, {}],
  "components": {
    "securitySchemes": {
      "bearer": {"type": "http", "scheme": "bearer"},
      "apiKey": {"type": "apiKey", "in": "header", "name": "X-API-Key"}
    }
  }
}
```

With a credential for `apiKey` alone under the destination origin, the request carries
`X-API-Key`. With both, context must choose, say `["bearer"]`, and only the token is sent.
With neither, the anonymous alternative is chosen; a 401 to it then requires context
(§8.4).

### 7.7 Fields the kind sets

**[pin]** `Accept` lists the distinct media keys of the target's Response Objects, all
codes and `default`, references resolved, in document order of first occurrence, joined
by `, ` without weights, and is omitted when none is declared. A key that is not a media
range (RFC 9110 §12.5.1) makes the target unusable (OA31-28).

**[pin]** `Accept-Encoding` names only the content codings the implementation removes, or
`identity`. Without it, RFC 9110 §12.5.3 makes "any content coding" acceptable.

**[pin]** Neither kind nor host adds another representation-selecting or conditional field
of its own, such as `Accept-Language`, an `If-` field, `Range` or `Prefer`; such a field
goes only as a declared parameter. The only cookies are cookie parameters and cookie API
keys, and `Set-Cookie` never affects a later request, redirects included.

**[pin]** These header names cannot be sent as a parameter or API key; a required
parameter with one makes the target unusable, and a value supplied for an optional one
cannot be sent:

| Header names | Why |
| --- | --- |
| `Connection`, `Keep-Alive`, `Proxy-Connection` | Connection-specific fields (RFC 9110 §7.6.1) |
| `Host` | The target URL decides it (RFC 9110 §7.2) |
| `Content-Length`, `Transfer-Encoding`, `TE`, `Trailer`, `Upgrade`, `Expect` | Message framing and protocol negotiation |
| `Cookie` | Cookies come from cookie parameters and API keys (OAS §4.8.12.2.1) |
| Every name beginning `Proxy-` | Proxy fields belong to the host's proxy configuration |

**[incorporated]** An `https` request verifies the server's identity (RFC 9110 §4.3.4).

**[pin]** A declared `User-Agent` header parameter is sent as supplied.

**[convention]** The rest is host policy, no part of a binding's meaning: other
`User-Agent` text, timeouts, size and depth bounds, address-range and resolved-address
checks at every hop (retrieval included), trust anchors, proxies, HTTP version and
connection reuse. A host's policy refusal before the first request refuses the
invocation; after it, it is an exchange failure (§8.1).

### 7.8 Redirects

**[pin]** A final 3xx response is followed or not as this table says. The method rules
are those RFC 9110 §15.4 describes as where practice converged, as the Fetch Standard
states them (OA31-29):

| Response | Outcome |
| --- | --- |
| 301 or 302 with a valid `Location` | Followed; POST becomes GET without content; any other method keeps its method and content |
| 303 with a valid `Location` | Followed; HEAD stays HEAD; any other method becomes GET without content |
| 307 or 308 with a valid `Location` | Followed with the same method and content |
| Any 3xx without `Location`, and every 300, 304, 305 or 306 | Not followed; it is the final response (§8) |
| A `Location` that is not a URI-reference, or that resolves to a URL that cannot be sent (§7.5) | Not followed; it is the final response |
| A redirect from `https` to `http` | Not followed; it is the final response |
| A 21st redirect, or one past a lower ceiling the implementation keeps | Exchange failure |
| A redirect the host cannot observe, as when a platform's redirect response is opaque | Exchange failure |
| A next request the host's destination policy refuses | Exchange failure |

**[pin]** `Location` resolves against the target URL of the request it answers (RFC 3986
§5.2); without its fragment, the result is the next target URL, to which the kind adds no
query pair. When content is dropped, the fields describing it go too (RFC 9110 §15.4).

**[convention]** Credentials, and the `Cookie` field, go only on requests to the
destination origin. A request to another origin carries none, and the kind reads no
credential for another origin during the invocation. Other header parameters, `Accept`
and the content of a followed 307 or 308 are repeated (OA31-27).

**[pin]** The ceiling is 20 redirects, the Fetch Standard's; an implementation may stop
earlier, ending in an exchange failure. A host that cannot observe a redirect does not let
its platform follow it, since the platform would not apply these rules.

### 7.9 Request equality

**[convention]** Two requests under this kind are the same request, for a conformance
corpus, when (OA31-30):

- their methods are equal;
- their target URLs are equal, percent-encoded triples compared ignoring hexadecimal
  case, and the query compared as the same pairs with the pairs of one name in the same
  order;
- their header fields are equal by name ignoring case and by value, in any order, leaving
  out `User-Agent` unless a parameter declares it, `Accept-Encoding`, `Host`,
  `Connection`, `Content-Length`, `Transfer-Encoding` and `TE`; `Cookie` compares as a
  set of cookie-pairs, and a `multipart/form-data` `Content-Type` without its `boundary`;
- their contents are equal: JSON as the same JSON value, member order and whitespace
  free and numbers by exact value; `multipart/form-data` as the same parts in order,
  whatever the boundary; anything else octet for octet.

## 8. Responses, values and outcomes

### 8.1 Outcomes

**[convention]** The received response decides: declarations never change how it is read,
so implementations reading the same octets agree, whatever the description declares.

**[convention]** An invocation ends in exactly one of these outcomes (OA31-32):

| Outcome | When | Value |
| --- | --- | --- |
| Success | A complete final 2xx, declared or not; or a final non-2xx that `failure` maps to a value | Zero or one |
| Context required | Before any request, in a case of §9.3; or a 401 under §8.4 | None |
| Refused | Before any request: data not valid, a target that cannot be sent, a failed string `input` | None |
| Unsuccessful, `openbindings.openapi.status` | A final non-2xx that no `failure` maps, including a 401 outside §8.4's conditions, every 403 and every 407 | None |
| Unsuccessful, `openbindings.openapi.response` | A complete final response that cannot become a value: content §8.2 cannot read, or a failed `output` or `failure` | None |
| Exchange failure | After the first request was sent, with no complete final response: a transport failure, truncated content, abandonment, or a redirect failure of §7.8 | None |

**[convention]** The two codes are this kind's own: they tell an API that answered no
from an answer that could not be read, and carry no data, so no status, header or body
reaches the caller except through adaptation (§8.3).

### 8.2 Reading received content

**[pin]** Content becomes one value according to its `Content-Type` (OA31-31):

| `Content-Type` | Value |
| --- | --- |
| JSON: `application/json`, or a `+json` subtype | Its JSON value. The octets are UTF-8 (RFC 8259 §8.1) and a `charset` parameter is not read |
| Text: `text/*`, or any type with a `charset` parameter | A string. No `charset`, or `utf-8`, reads UTF-8; `us-ascii` reads US-ASCII, every octet below 0x80; a leading byte order mark is not part of the string. Any other `charset` cannot become a value |
| Any other type, or no `Content-Type` | A string holding the octets in Base64 (RFC 4648 §4, padded) |
| Several `Content-Type` fields, or one that cannot be parsed | Cannot become a value |

Text with no `charset` reads as UTF-8 because RFC 2046 §4.1.2 makes US-ASCII the
`text/plain` default, which UTF-8 reads identically. No `Content-Type` reads as
`application/octet-stream`, as RFC 9110 §8.3 permits; content is never sniffed.

**[pin]** A response without content yields no value: a 204, a 304, a response to HEAD,
or zero octets once codings are removed. Content on a 205 cannot become a value; RFC 9110
§15.3.6 forbids it and framing does not prevent it.

**[incorporated]** Content codings in `Content-Encoding` are removed in order (RFC 9110
§8.4); content in a coding the implementation cannot remove cannot become a value.

**[pin]** In JSON content a repeated member name counts its last occurrence (RFC 8259 §4
names the practice), a leading byte order mark is ignored (RFC 8259 §8.1), and invalid
JSON, or an escape denoting an unpaired surrogate, cannot become a value. A number keeps
its exact value; an implementation that cannot hold it completes with
`openbindings.openapi.response` rather than substitute another.

**[pin]** Without `failure`, a final non-2xx response's content is not read; its outcome is
`openbindings.openapi.status` whatever it holds.

### 8.3 Response adaptation

**[convention]** A protocol outcome reaches the operation only through the binding's
adaptation: which responses become values, and what values, come from `output` and
`failure` (OA31-32). For a complete final 2xx, without `output` the value §8.2 reads is
the output value, none without content; with `output`, its result is, and an undefined
result is success with no value. For a complete final non-2xx other than a 401, 403 or
407 (§8.4), a `failure` result is the output value and the invocation succeeds, `null`
and `false` being values; an undefined result, or no `failure`, completes with
`openbindings.openapi.status`. A failed `output` or `failure` completes with
`openbindings.openapi.response`.

**[pin]** `output` and `failure` see (OA31-33):

- `$`: the value §8.2 reads, or undefined without content;
- `$status`: the final status code, an integer;
- `$headers`: an object of the final response's header fields, not trailers and not
  earlier responses of a redirect chain, keyed by lowercase name, repeated field lines
  joined with `, ` in the order received (RFC 9110 §5.3), each octet of a value being the
  character of the same number. `set-cookie`, `connection`, `keep-alive`,
  `transfer-encoding`, `te`, `trailer`, `upgrade`, `content-length` and
  `content-encoding` are absent, since hosts differ in exposing them.

This binding maps a 404 to a value; the operation's output is
`{"found": true, "task": <Task>}` or `{"found": false}`:

```json
{
  "path": "/tasks/{taskId}",
  "method": "get",
  "input": {"path": {"taskId": "id"}},
  "output": "{'found': true, 'task': $}",
  "failure": "$status = 404 ? {'found': false}"
}
```

A 200 succeeds with `{"found": true, "task": {...}}`; a 404, whatever its content,
succeeds with `{"found": false}`; a 503 leaves `failure` undefined and completes with
`openbindings.openapi.status`; a 401 never reaches `failure` (§8.4); a 200 with malformed
JSON completes with `openbindings.openapi.response`. A binding that must also send a
constant, such as `view=full`, needs the string form, since a member map names input
members only: `"input": "{'path': {'taskId': id}, 'query': {'view': 'full'}}"`.

### 8.4 A 401, a 403 and a 407

**[pin]** A 401 is never given to `failure`. It completes by requiring context when both
hold (OA31-34):

- the target's effective security has a usable alternative whose credentials context can
  carry, which is any that needs credentials and no `mutualTLS`; and
- the 401 answers the invocation's first request, with no redirect followed.

**[pin]** The required context asks only for credentials for the destination origin
(§9.3). It carries nothing from the response (no content, no `WWW-Authenticate`
parameters, no realm) and nothing derived from a credential the request carried. RFC 9110 §15.5.2 says
the request "has not been applied"; with one request and no redirect, that request is the
whole operation, so asking again cannot repeat an effect.

**[pin]** Every other 401, and every 403 and 407, completes with
`openbindings.openapi.status` and is never given to `failure`.

**[convention]** Context required after credentials were supplied means those credentials
were rejected.

### 8.5 One value

**[pin]** An invocation yields at most one value, read from the complete response.
Streamed media such as `text/event-stream` or JSON Lines are read as one complete
representation, and one that never ends never completes; per-event values are excluded
(§11). A value is emitted only after its whole representation is received and read, and
truncated content, a transport failure before a complete final response, or abandonment
is an exchange failure with no value (OA31-35).

## 9. Context

### 9.1 Members

**[convention]** Context under this kind has three members. Other members carry no meaning
under it (OA31-36):

```json
{
  "server": {"url": "https://example.com/sandbox/{region}", "variables": {"region": "eu"}},
  "security": ["apiKey"],
  "credentials": {
    "https://example.com": {"apiKey": "k-sandbox"}
  }
}
```

| Member | Value | Meaning |
| --- | --- | --- |
| `server` | `{"url"?, "variables"?}`, or `{"baseUrl"}` | `url` names one effective server by its URL exactly as the document writes it. `variables` maps variable names to string values. `baseUrl` is an absolute `http` or `https` URL of the caller's own, with no userinfo, query or fragment, replacing the effective servers (§7.5) |
| `security` | An array of security scheme names, read as a set | The alternative to use; `[]` is the anonymous one (§7.6) |
| `credentials` | An object keyed by canonical origin (§9.2), each value an object keyed by security scheme name | Each value a credential in its scheme's form (§7.6) |

**[pin]** A `server` holding `baseUrl` beside another member, a `variables` member that
names no variable of the chosen server, or a variable value that is not a string, cannot
be sent. A credential not in its scheme's form counts as not supplied.

### 9.2 Canonical origins and where credentials go

**[pin]** A canonical origin is the ASCII serialization of an origin (RFC 6454 §6.2) with
its host as the URL Standard's host parser produces and serializer writes it (§3.5,
§3.6): lowercase scheme and host, IDNA A-labels, a bracketed IPv6 address, and no port
when it is the scheme's default. `credentials` keys compare with it as exact strings, so
a key not in canonical form matches nothing (OA31-37).

**[convention]** A credential is read only from the entry for the destination origin,
computed after server election, variable substitution and relative resolution, and is
placed only on requests to that origin, redirects included (§7.8). No source or binding
data can direct it elsewhere. This is the kind's meaning, not an implementation's policy
(OA31-27).

### 9.3 When context is required

**[convention]** Context is required, before any request is sent, in exactly these cases;
a context that lets the invocation proceed holds what the second column says (OA31-38):

| Case | A context that proceeds holds |
| --- | --- |
| Several servers are effective and context names none of them | `server.url` naming one effective server, or `server.baseUrl` |
| The effective server is relative and has no base | `server.baseUrl` |
| The live-document rule (§7.5) applies | `server` naming the destination |
| `server.url` names a server the document does not declare among the effective servers | `server` again |
| §7.6 chooses no alternative, or `security` names none | `security` naming one usable alternative and, unless it is anonymous, a credential for each of its schemes under the destination origin |
| The chosen alternative lacks a credential | A credential for each of its schemes under the destination origin |
| A 401 under §8.4 | `security` naming one usable alternative that needs credentials, and those credentials under the destination origin |

**[convention]** Server requirements come first, because the destination origin keys the
credentials; a choice already made stays part of the context that proceeds.

## 10. The JSONata evaluation boundary

**[pin]** Expressions are JSONata as §3 pins it: the jsonata-js documentation at commit
`6c7e95fdbf4405a1e741852a7cd8cd985b4305bb`, and that commit's behaviour where the
documentation is silent (OA31-39).

**[convention]** An expression sees one input value and, for the response expressions, two
bindings, and nothing else: no context, no credential, no part of the description or the
OBI, and no function beyond JSONata's built-in functions at the pinned edition. A member
map evaluates nothing and likewise reads only the input value (§7.2) (OA31-40):

| Expression | `$` | Other bindings |
| --- | --- | --- |
| A string `input` | The operation's input value, or undefined when there is none | None |
| `output` | The value §8.2 reads, or undefined when there is no content | `$status`, `$headers` (§8.3) |
| `failure` | The value §8.2 reads, or undefined when there is no content | `$status`, `$headers` (§8.3) |

**[pin]** An undefined result is no result, whose meaning §7.2 and §8.3 give. A result
holding a function or a number that is not finite is a failed evaluation; a result of
several values is their array.

**[pin]** A number the result takes unchanged from the input keeps its exact JSON value. A
number the expression computes is an IEEE 754 binary64 value, computed as JSONata does,
and becomes the JSON number written as the shortest decimal that reads back as that
value, with no exponent and negative zero as `0`. Leaving computed numbers to each host
would let two implementations send different requests from one binding.

**[pin]** Regular expressions are ECMA-262's, as the JSONata documentation states, at the
edition Core §13.1 cites (11th edition, 2020).

**[pin]** An evaluation that fails, or exceeds a bound the implementation keeps, refuses
the invocation for a string `input` and completes with `openbindings.openapi.response` for
`output` and `failure`. The bounds are the implementation's; this kind sets none.

**[incorporated]** Functions depending on time or chance, such as `$now`, `$millis` and
`$random`, mean what the JSONata documentation says, and their results differ between
evaluations.

## 11. Exclusions and limits

**[exclusion]** These are outside the accepted domain. A request that needs one is
refused, and a response that needs one cannot become a value (OA31-41):

| Excluded | Reopened by |
| --- | --- |
| Documents of OpenAPI lines other than 3.1, OpenAPI 2.0 included | Nothing under this identifier: each line is its own kind, and a 2.0 description is converted to 3.0 |
| Webhooks and callbacks as targets | A kind for receiving requests; they are requests the API makes (§6.2) |
| `http` security schemes other than `basic` and `bearer` | A demonstrated need, with the scheme's mechanics defined by its own authority |
| Signed requests, such as AWS Signature Version 4 or HMAC schemes | An OpenAPI line able to declare them as security schemes |
| `multipart/*` content other than `multipart/form-data` | OAS defining how schema properties correlate with unnamed parts (OAS §4.8.15.3) |
| `contentEncoding` members of `multipart/form-data` (§7.4) | A demonstrated need |
| Text responses in a charset other than UTF-8 or US-ASCII | A demonstrated need |
| Parameter values nested beyond one level, and `n/a` style combinations | OAS defining their serialization |
| One value per event of a streamed response | The OpenAPI 3.2 line, whose `itemSchema` declares per-event values; a separate kind reads it |

**[limit]** These are admitted, with what is not covered (OA31-42):

- Source data carries one document; other resources come only through references (§5.4).
- Retrieval carries no credential, so a description behind authentication is embedded.
- An unmapped non-2xx completes without its status: a portable caller cannot tell a 503
  from a 400 unless the binding maps it (§8.1).
- A 403 never becomes a value, even where an API uses it for a domain answer (§8.4).
- Form members with a media list or range, or needing other part headers (§7.4).
- A `mutualTLS` alternative depends on a certificate the host holds.
- At most one value per invocation; a response that never ends never completes.

## 12. Security considerations

**[convention]** These considerations bind where a rule cites them and inform otherwise.

- **Origin binding is not authority.** A changed binding or document can still use a
  stored credential at its origin for another path or method (§9.2). Applications key
  kept credentials narrowly and review a binding before supplying them.
- **Some fields cross origins.** A redirect to another origin withholds credentials and
  `Cookie` but repeats other header parameters and a 307 or 308's content (§7.8).
- **Bearer tokens need transport security** (§7.6). Counting `localhost` relies on the
  host resolving it only to loopback, as W3C Secure Contexts requires. Basic credentials
  and API keys have no such rule and travel in clear over `http`.
- **Query API keys sit in URLs**, which logs keep; a document can move a key from a header
  to the query silently. A server repeating the key in a `Location` discloses it itself.
- **Live documents** are mutable remote input; §7.5 keeps one from sending input values to
  an origin the caller did not name. A referenced resource is remote input too, though
  the rule names only the entry document.
- **Retrieval and references** reach arbitrary endpoints, internal ones included (Core
  §9); hosts apply their destination policy at every hop, after name resolution.
- **Unbounded input.** Descriptions, YAML aliases, reference chains, responses and
  expressions can exhaust memory or time; implementations bound them.
- **Adaptation is confined** to the value it shapes (§7.2, §10): a binding cannot copy a
  secret into a request or value, and under a member map only the members it names reach
  the request.
- **Challenges carry no response text** (§8.4), so a server cannot put text or a link
  before a person through one, and only a first request without redirects can ask.
- **Provider text reaches agents.** Descriptions pull copies are the provider's words, to
  be shown as text and never followed as instructions.
- **Origins compare exactly** (§9.2): look-alike names such as IDNA homographs are
  different origins, best displayed as A-labels.

## 13. Realization through the project's interfaces (informative)

This section is informative: one realization through the project's interface drafts. The
meaning above stands for any other invocation surface.

**Binding invocation.** In the binding invoker's realization, a refusal is `ERR_REFUSED`,
asserting no observable effect of the operation, and context required is
`CONTEXT_REQUIRED` with the context document's challenge, `{message, schema}`, whose
schema describes what §9.3 says will proceed; its titles, branches and wording are the
implementation's. The kind codes are the error's code, with no data. An exchange failure
is `ERR_EXECUTION_FAILED`, claiming nothing about effects. `preflightBinding` may report
the server and security context already needed; the live challenge stays authoritative.

**Source check.** In the kind descriptor's realization, `checkSource` returns a valid entry
unchanged, derives no description, and rejects data not valid under the kind (§5.1). No
form asks for completion: fetching a description and embedding it is a tool's action,
giving `{document, location}`. §5.1 and §6.1's schemas are the descriptor's `sourceData`
and `bindingData`. Check, pull and invocation only read or reach a service.

**Pull: what the source offers.** One target per Operation Object under the entry
document's `paths`. Webhooks and callbacks are never offered; an operation with callbacks
is, its callbacks disclosed as not represented.

**Pull: projection.** Naming and shape are the puller's own, under the source-puller
interface. One projection writes the operation key from a unique `operationId`, else from
method and path, suffixed only on collision; the binding key
`<operationKey>.<sourceKey>`, so two sources can each bind one operation; the summary and
description, deprecation and tags; a natural closed input (`getTask {id}`, a body under a
member `body`, a location-qualified name only on a collision); and binding data
`{path, method}` with the member map, so the binding runs with no evaluator. Output
schemas come from the documented 2xx responses, by exact code, then `2XX`, then
`default`, read by §8.2 (a non-JSON media type becomes a string), losses disclosed. It
maps no declared error response, writes no network-absolute `$ref`, copies no `$id`, and
honours `readOnly` and `writeOnly` per side.

## 14. Rules

Each rule states in brief what the cited section governs.

- **OA31-01** [convention] The identifier is an unpublished candidate; implementations use
  private kind strings until publication (§1).
- **OA31-02** [incorporated] Documents of `openapi` 3.1, any patch, are read under OAS
  3.1.2 (§5.2).
- **OA31-03** [pin] A document is a JSON object or one YAML 1.2 document under the JSON
  schema ruleset (§5.2).
- **OA31-04** [convention] Source data is a closed object of `document` and `location`
  (§5.1).
- **OA31-05** [pin] `location` is the retrieval URI and base, read once per use (§5.1,
  §5.3).
- **OA31-06** [limit] Source data carries no resources beyond references (§5.4).
- **OA31-07** [pin] A defect stays with its declaration and dependent targets (§5.4).
- **OA31-08** [pin] Security scheme names resolve in the entry document (§5.4).
- **OA31-09** [convention] Binding data is a closed object led by `path` and `method`
  (§6.1).
- **OA31-10** [pin] The target is at the exact Paths key and lowercase method (§6.2).
- **OA31-11** [pin] Header parameter names compare ignoring ASCII case (§6.2).
- **OA31-12** [pin] Request media comes from `media` or the declared keys (§6.3).
- **OA31-13** [pin] One request, sent after input closes (§7.1).
- **OA31-14** [convention] `input` is absent, a member map or a JSONata string (§7.2).
- **OA31-15** [incorporated] Parameters serialize by OAS styles and RFC 6570 (§7.3).
- **OA31-16** [pin] Scalars serialize as canonical text (§7.3).
- **OA31-17** [incorporated] Null and empty values serialize as undefined (§7.3).
- **OA31-18** [pin] Path and query text encodes all but unreserved characters (§7.3).
- **OA31-19** [pin] Header and cookie names and values must be valid (§7.3).
- **OA31-20** [pin] Content follows the chosen media (§7.4).
- **OA31-21** [pin] Form bodies follow OAS Encoding Objects (§7.4).
- **OA31-22** [incorporated] Effective servers and variables follow OAS (§7.5).
- **OA31-23** [pin] A target URL the URL Standard would rewrite cannot be sent (§7.5).
- **OA31-24** [pin] A live document sends only to `location`'s origin unless `server`
  names another (§7.5).
- **OA31-25** [pin] Security: the chosen set, else the one satisfied, else anonymous,
  else ask (§7.6).
- **OA31-26** [pin] Credentials take their scheme's form; bearer tokens need `https` or
  loopback (§7.6).
- **OA31-27** [convention] Credentials are read for, and sent to, the destination origin
  only (§7.8, §9.2).
- **OA31-28** [pin] The kind sets `Accept` and `Accept-Encoding` and forbids listed fields
  (§7.7).
- **OA31-29** [pin] Redirects follow §7.8's table, up to 20 (§7.8).
- **OA31-30** [convention] Request equality is defined once (§7.9).
- **OA31-31** [pin] Content becomes a JSON value, a string or Base64 (§8.2).
- **OA31-32** [convention] Success is a complete 2xx or a mapped non-2xx (§8.1, §8.3).
- **OA31-33** [pin] Response expressions see `$`, `$status` and `$headers` (§8.3).
- **OA31-34** [pin] Only a first-request 401 asks for context; 403 and 407 never map
  (§8.4).
- **OA31-35** [pin] An invocation yields at most one value (§8.5).
- **OA31-36** [convention] Context holds `server`, `security` and `credentials` (§9.1).
- **OA31-37** [pin] Credential keys are canonical origins (§9.2).
- **OA31-38** [convention] Context is required only in §9.3's cases (§9.3).
- **OA31-39** [pin] JSONata is pinned to one jsonata-js commit (§3, §10).
- **OA31-40** [convention] Adaptation sees only its input and the response view (§7.2,
  §10).
- **OA31-41** [exclusion] §11 lists exclusions and what reopens them (§11).
- **OA31-42** [limit] §11 lists what is admitted but not covered (§11).
