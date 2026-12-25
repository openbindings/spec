# `openbindings.openapi-3.1` kind

**Status: unpublished candidate.** This document defines the candidate kind
`openbindings.openapi-3.1@1`. The project has not published it under the
[binding-specification lifecycle](../README.md#publication-lifecycle), so it changes in
place ([PB-03](../PROJECT-POLICY.md#pb-03-published-meaning-and-revisions)), and the
identifier names nothing an implementation may claim. Until publication, implementations
use private kind strings of their own, so a stored document cannot change meaning when
this text does. Readers new to the kind can start at the overview (§4).

## 1. Status and identifier

**OA31-001 [convention]** A source of this kind carries or addresses an OpenAPI 3.1 description, and
a binding naming it identifies one operation in it; this document gives their data meaning
(OpenBindings §6).

**OA31-002 [convention]** The candidate identifier is `openbindings.openapi-3.1@1`, spelled as
[PB-01](../PROJECT-POLICY.md#pb-01-exact-project-identifiers) prescribes. The kind covers
the OpenAPI 3.1 line alone, as OAS §4.1 puts the feature set in `major.minor`; other
lines, 2.0 included, are outside it (§5.2, §12).

## 2. Conventions

**OA31-003 [incorporated]** The key words MUST, MUST NOT, REQUIRED, SHOULD, SHOULD NOT, MAY and
OPTIONAL are interpreted as described in BCP 14
([RFC 2119](https://www.rfc-editor.org/rfc/rfc2119),
[RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)) only when they appear in all
capitals.

**OA31-004 [convention]** Every normative paragraph carries a rule identifier and one of six
provenance labels; §15 lists them in order:

| Label | Meaning |
| --- | --- |
| `[incorporated]` | The cited source states the rule. |
| `[pin]` | An incorporated authority governs the matter but leaves this point ambiguous or open, and this document decides, naming the losing reading where it is not obvious. |
| `[convention]` | The matter is this document's own construct (source, binding or context data, outcomes, precedence), which no incorporated authority governs, and this document decides. |
| `[configuration point]` | The rule says where the caller can supply a choice and when it applies. |
| `[exclusion]` | Outside the accepted domain, with the reason ([PB-02](../PROJECT-POLICY.md#pb-02-publication-completeness)). |
| `[limit]` | Admitted, with what is not covered. |

The status line, the overview (§4), §13, §14, examples, and paragraphs that explain the
rule before them carry no label and add no requirement. The corpus in
[`conformance/`](conformance/README.md) is informative: where it and this text differ,
the text governs. Examples name the vectors that carry them.

**OA31-005 [convention]** These terms are defined in words any kind can use:

- **Caller**: the party requesting this invocation and receiving its outcome.
  A service making a further invocation is the caller for that invocation.
- **Host**: the environment that performs an implementation's external effects and holds
  its policy (bounds, permitted destinations, trust anchors); here, it makes the HTTP
  requests and retrievals.
- **Invocation**: one act on a binding, ending in exactly one outcome (§7).
- **Context**: binding context (OpenBindings §3) the caller supplies for this attempt,
  apart from operation input, such as a credential. Another party may have obtained
  or authorized it, and a host may supply it on the caller's behalf. §11 defines the
  members this kind reads.
- **Native input**: the value the kind's interaction is formed from; here, the native
  request (§9.1). Value adaptation (§8) turns the operation's input value into it.
- **Input closes**: the caller has completed its input, as by ending a stream of input values
  or passing one argument. A stream that breaks off first has not closed.
- **Target**: what a binding identifies; here, one Operation Object (§6.2).
- **Sent**: a request is sent once the target may observe any part of it; here, once any
  octet of it may have been written to a connection.
- **Refused**: the invocation completes unsuccessfully before the operation's first
  request is sent. A failure the implementation knows came before sending is a refusal.
- **Context required**: the invocation completes unsuccessfully, describing context with
  which a later invocation can proceed.
- **Exchange failure**: the invocation completes unsuccessfully after a request may have
  been sent, without a complete final response, including any failure the implementation
  cannot place before sending.
- **Cancelled**: the caller abandoned the invocation.
- **Not valid**: said of source or binding data outside §5.1 or §6.1. **Unusable**: said
  of a declaration, a source or a binding the kind cannot act on. **Cannot be sent**: said
  of a condition of one invocation's request. Every invocation depending on any of them
  is refused.

**OA31-006 [convention]** An implementation that acts on bindings conforms when every
invocation it does not refuse sends the request, and ends in the value and outcome, this
document states. Refusing is always allowed, but only before the first request is sent, so
an implementation that cannot evaluate a binding's string `input`, `output` or `failure`
refuses before sending. This document says what acting on a binding means, never what must
be supported.

A service, simulator or inspector reads the same rules for which request a binding describes
and which value or outcome a response to it gives. Several bindings can describe one request,
and a mapping can drop values, so nothing here promises a way back from a request to its
binding or input value, or from an output value to a response.

**OA31-007 [incorporated]** Header field names, the type, subtype and parameter names of media
types, and `charset` values compare ignoring ASCII case (RFC 9110 §5.1, §5.6.6, §8.3.1),
as do URI schemes and hosts (RFC 3986 §3.1, §3.2.2).

## 3. Authorities

**OA31-008 [convention]** "OpenBindings §x", "OAS §x" and RFC sections cite the editions below
unless a rule names another edition.
This kind incorporates [OpenBindings Specification 0.2.0](../../openbindings.md).

| Authority | Edition | Governs |
| --- | --- | --- |
| OpenBindings | 0.2.0, above | The document model |
| OpenAPI Specification | [3.1.2](https://spec.openapis.org/oas/v3.1.2.html) | The description: paths, parameters, media, servers, security |
| JSONata | jsonata-js at tag v2.2.2, commit `6c7e95fdbf4405a1e741852a7cd8cd985b4305bb`: the program in [`src`](https://github.com/jsonata-js/jsonata/tree/6c7e95fdbf4405a1e741852a7cd8cd985b4305bb/src), published to npm as `jsonata` 2.2.2, with its documentation in [`docs`](https://github.com/jsonata-js/jsonata/tree/6c7e95fdbf4405a1e741852a7cd8cd985b4305bb/docs) and its test suite in [`test/test-suite`](https://github.com/jsonata-js/jsonata/tree/6c7e95fdbf4405a1e741852a7cd8cd985b4305bb/test/test-suite) | String `input`, `output` and `failure` (§8.5) |
| YAML | [1.2.2](https://yaml.org/spec/1.2.2/) | Description text (§5.2) |
| JSON | [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259); [RFC 8785](https://www.rfc-editor.org/rfc/rfc8785) §3.2.2.2 and §3.2.3 | Values; member order and escapes where octets depend on them (§9.3) |
| JSON Schema | Draft 2020-12, [Core](https://json-schema.org/draft/2020-12/json-schema-core.html) and [Validation](https://json-schema.org/draft/2020-12/json-schema-validation.html), the OAS [3.1 dialect](https://spec.openapis.org/oas/3.1/dialect/base) of OAS §4.8.24 ([2024-11-10](https://spec.openapis.org/oas/3.1/dialect/2024-11-10)) | Data schemas, Schema Object references, form property schemas |
| URI | [RFC 3986](https://www.rfc-editor.org/rfc/rfc3986) | `location`, references, target URLs |
| URI templates | [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570), through OAS Appendix C | Parameter styles |
| JSON records | [JSON Lines](https://jsonlines.org/); [NDJSON](https://github.com/ndjson/ndjson-spec) 1.0.0; [RFC 7464](https://www.rfc-editor.org/rfc/rfc7464) | Records of a streamed response (§10.5) |
| HTML Standard, server-sent events | The `source` file of `whatwg/html` at commit `24c5e48bf66ea61bc199ec6338c81258275ba9c6`, not the living text | `text/event-stream` content (§10.5) |
| Encoding Standard | The `encoding.bs` file of `whatwg/encoding` at commit `2e7ee1f8bbbb92f5d35a932e72fb01f8e1bc84ca`, not the living text | The UTF-8 decode of event streams (§10.5) |
| JSON Pointer | [RFC 6901](https://www.rfc-editor.org/rfc/rfc6901), through OAS §4.6 | Reference fragments |
| HTTP semantics | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110) | The exchange |
| HTTP caching | [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111) | Reusing a stored retrieval response (§5.3) |
| HTTP/1.1 | [RFC 9112](https://www.rfc-editor.org/rfc/rfc9112) §8 and §9.5 | When a response that states no length is complete (§10.1); when request content may stop early (§7) |
| HTTP/2 | [RFC 9113](https://www.rfc-editor.org/rfc/rfc9113) §8.1 and §8.7 | When request content may stop early, and resending a request the protocol shows was not processed (§7) |
| Cookies | [RFC 6265](https://www.rfc-editor.org/rfc/rfc6265) | Cookie parameters and API keys |
| Origins | [RFC 6454](https://www.rfc-editor.org/rfc/rfc6454) | Destination and credential keys (§11.2) |
| URL Standard | [Commit snapshot `55d6699373ba68a16ec182f34222a74ed8bc3dac`](https://url.spec.whatwg.org/commit-snapshots/55d6699373ba68a16ec182f34222a74ed8bc3dac/) (the August 2026 Review Draft), the frozen form WHATWG publishes, not the living text, which has no fixed revision | Target URLs and hosts (§9.5); form serialization (§9.4) |
| Bearer tokens | [RFC 6750](https://www.rfc-editor.org/rfc/rfc6750) | `bearer`, `oauth2`, `openIdConnect` credentials |
| Basic authentication | [RFC 7617](https://www.rfc-editor.org/rfc/rfc7617) | `basic` credentials |
| Base64 | [RFC 4648](https://www.rfc-editor.org/rfc/rfc4648) §4 and §§3.2 to 3.5 | Octet values |
| Media suffixes | [RFC 6839](https://www.rfc-editor.org/rfc/rfc6839) §3.1 and §4 | `+json` types and structured syntax suffixes |
| Form data | [RFC 7578](https://www.rfc-editor.org/rfc/rfc7578), through OAS §4.8.15.3 | `multipart/form-data` content |
| HTML 2.0 forms | [RFC 1866](https://www.rfc-editor.org/rfc/rfc1866) §8.2.1, through OAS Appendix E.4 | Line breaks in form-urlencoded content (§9.4) |
| MIME part headers | [RFC 2045](https://www.rfc-editor.org/rfc/rfc2045) §5.1, §6.1 and §6.2 | Quoted file names and identity codings of multipart parts (§9.4) |
| MIME media types | [RFC 2046](https://www.rfc-editor.org/rfc/rfc2046) | Grounds of the text charset and multipart framing pins (§9.4, §10.2) |
| XML media types | [RFC 7303](https://www.rfc-editor.org/rfc/rfc7303) §3.2, §9.2 and §9.4 | The charset of `text/xml` request content (§9.4) |
| ECMAScript | ECMA-262, 11th edition (2020), the edition OpenBindings §13.1 cites | JSONata's host: regular expressions, number text, member order and approximated results (§8.5) |

Informative: the WHATWG Fetch Standard (§9.8), the WHATWG MIME Sniffing Standard (§6.3),
the definitions of the patch document types (§6.3), W3C Secure Contexts (§9.6, §13) and
IEEE 754 (§8.5) are named as grounds of rules whose content this document states in full.
The JSONata documentation cites
[XPath and XQuery Functions and Operators 3.1](https://www.w3.org/TR/2017/REC-xpath-functions-31-20170321/)
for picture strings; the pinned release decides them (OA31-047).

**OA31-009 [convention]** Apply OpenBindings first, then the OAS edition OA31-013 specifies
and the authorities it incorporates.
This document governs where those are silent or ambiguous, and in the tolerances it names. Where two
incorporated authorities differ, the rule meeting the difference names its choice.

## 4. Overview (informative)

A binding names one operation of the source's OpenAPI document by path and method. The
input value becomes a native request, `{path, query, header, cookie, body, filename}`, which the
kind sends as one HTTP request to the server the document and context select, with the
credentials context holds for that destination; the final response becomes at most one
output value or an outcome. This OBI binds `getTask` to an embedded description:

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

The example writes the candidate identifier; stored documents carry a private kind string
(Status). The caller invokes `getTask.tasks` with this input and context:

```json
{"id": "t-42", "fields": ["title", "done"]}
```

```json
{"credentials": {"https://api.example.com": {"apiKey": "k-123"}}}
```

The member map puts the input member `id` in the path parameter `taskId` and `fields` in
the query parameter `fields`. The one server makes the destination origin
`https://api.example.com`, where context holds the `apiKey` credential. The request is:

```http
GET /v1/tasks/t-42?fields=title,done HTTP/1.1
Host: api.example.com
Accept: application/json, application/problem+json
X-API-Key: k-123
```

An implementation also sends `Accept-Encoding` and may send its own `User-Agent` (§9.7).
A `200 OK` with `Content-Type: application/json` and `{"id": "t-42", "title": "Ship"}`
succeeds with that JSON value. A `404` completes with `openbindings.openapi.status` and
no value, as the binding has no `failure`; §10.3 shows one that maps it. Corpus vectors
Q239 and S092.

A write sends a body. Suppose the same description also declares:

```json
{
  "/projects/{projectId}/tasks": {
    "post": {
      "parameters": [
        {"name": "projectId", "in": "path", "required": true, "schema": {"type": "string"}},
        {"name": "api-version", "in": "query", "required": true, "schema": {"type": "string"}}
      ],
      "requestBody": {
        "required": true,
        "content": {"application/vnd.tasks+json": {}, "application/json": {}}
      },
      "responses": {"201": {"description": "Created.", "content": {"application/json": {}}}}
    }
  }
}
```

and a binding with this data:

```json
{
  "path": "/projects/{projectId}/tasks",
  "method": "post",
  "media": "application/vnd.tasks+json",
  "input": {
    "path": {"projectId": "project"},
    "query": {"api-version": {"const": "2026-01-01"}},
    "body": "*"
  }
}
```

The input `{"project": "p-7", "title": "Ship it", "ticket": 9007199254740993}` sends:

```http
POST /v1/projects/p-7/tasks?api-version=2026-01-01 HTTP/1.1
Host: api.example.com
Accept: application/json
Content-Type: application/vnd.tasks+json
Content-Length: 45
X-API-Key: k-123

{"ticket":9007199254740993,"title":"Ship it"}
```

Two concrete JSON media types are declared, so `media` names one. The constant slot
supplies `api-version`; `"*"` makes the body every input member no other slot names. The
number keeps its digits, and any JSON text of the same value is the same content (§9.9).
Corpus vector Q193.

For a first binding: `path` is the Paths key exactly as written and `method` its lowercase
field; add `media` only when §6.3 cannot choose a request media type, as with two JSON
types, a lone `text/*` or keys that leave a patch format open; give `input`
as a member map (§8.3) unless the input value
already is the native request. Context needs `server` when several servers are effective,
the server is relative with no `http` or `https` base, or a `location`-only source's
servers sit at another origin than `location` (§11.4). It needs `security` when it holds a
credential and more than one usable alternative needs credentials, or when it holds only some
of the credentials of a login that is optional (§9.6). It holds `credentials` under the
destination's canonical origin (§11.3). §9.2 lists the checks in the
order that decides outcomes.

## 5. Source data

### 5.1 Forms

**OA31-010 [convention]** Source data is an object holding `document`, `location`, or both;
members whose names begin with `x-` carry no meaning (compare OpenBindings §12). Absent data, other
values and any other member are not valid. It is valid only when it also satisfies the
schema below, `location` meets the URI grammar of this table, and an embedded `document`
passes the load gates of §5.2:

| Member | Value | Meaning |
| --- | --- | --- |
| `document` | An object, or a string | The entry document: an object is its JSON value, a string is its text (§5.2) |
| `location` | A string holding an absolute URI (RFC 3986 §4.3) with no fragment and no userinfo (RFC 3986 §3.2.1) | The entry document's retrieval URI (§5.3) |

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

**OA31-011 [pin]** With `document` alone, the entry document is embedded and has no retrieval
URI. For the identifiers and references of its Schema Objects (OA31-019), its base is a URI
unique to it and drawn from nowhere else (RFC 3986 §5.1.4), as OpenBindings §7.2 gives an OBI
its base. That URI is hierarchical, with a path ending in `/`, so a relative `$id` such as
`pet.json` gets an identifier no other document shares, and a `$ref` to `pet.json` in the
document resolves to it. The URI is never dereferenced, so a reference resolving against it to
no schema of the document cannot be resolved, and it is no base for an OpenAPI reference or a
server URL (OA31-020, OA31-090). With `location` alone, it is what dereferencing `location`
obtains (§5.3). With both, `document` is the entry document, `location` its retrieval URI and
base (RFC 3986 §5.1.3), never dereferenced to obtain the entry document.

### 5.2 Load gates

**OA31-012 [pin]** These gates, and no others, make a whole source unusable before its targets are
considered. Failing one makes embedded source data not valid, and a retrieved source
unusable for that use.

| Gate | Passes when |
| --- | --- |
| Obtaining | A `location`-only source's entry document is obtained (§5.3) |
| Representation | The document is a JSON object, or text that is UTF-8 (a leading byte order mark ignored) and either a JSON text (RFC 8259), read as JSON, or one YAML 1.2.2 document, read as YAML |
| Scalars and keys | YAML plain scalars resolve under the Core schema (YAML 1.2.2 §10.3) with tags limited to the JSON types, as OAS §4.2 requires; every resolved value is a JSON value (no non-finite number, no cycle); every mapping key is a scalar read as its text; no object or mapping repeats a key, and no YAML mapping key is a plain, untagged `<<` |
| Root | The document is an object |
| Edition | Its `openapi` is a string `3.1.` followed by a patch number |

Under the Core schema an unmatched plain scalar is a string, so ordinary unquoted YAML
(`type: object`, `openapi: 3.1.0`) reads as written; YAML 1.2.2's JSON schema, the losing
reading, makes it an error. A key written `200` is read as `"200"`, a tolerance this
document names, since OAS §4.8.16.2 requires quotes. Reading JSON text as JSON keeps it
exact, which YAML parsers do not always do. Some YAML readers merge mappings at a plain
`<<` key where others read a literal key.

**OA31-013 [pin]** Read documents passing the edition gate under OAS 3.1.2, as OAS §4.1 puts the
feature set in `major.minor`. The one exception is OA31-078's `format: binary` default, which
follows the edition the entry document declares in `openapi`. OAS §4.1 says tooling should not
consider the patch version, but the three editions disagree on that default (OA31-078), and
documents written to 3.1.0 or 3.1.1, such as FastAPI's uploads, rely on their edition's
`application/octet-stream`.

### 5.3 Obtaining a document

**OA31-014 [pin]** A URI is dereferenced under its scheme's rules, and whether that succeeded is
the scheme's affair. An `http` or `https` URI is dereferenced by a `GET`, and the
representation is the content of a complete final `200` response, codings removed
(§10.2); any other response (a `206` included), transport failure or truncation fails to
obtain it. A stored response counts as obtained
only when RFC 9111 §4 allows reusing it.

**OA31-015 [pin]** A retrieval request carries only the fields its HTTP version requires,
`Accept-Encoding` as OA31-106 sends it, a `User-Agent` of the host's and, where the host's
HTTP stack adds one, `Accept: */*` (OA31-105): never a credential, a cookie, another
`Accept` or a caller-supplied field. It follows redirects as §9.8 does. A credential in
context is held for the API's origin (§11.2). Sent with a retrieval, it could leave that
origin for whoever hosts the description.

**OA31-016 [configuration point]** The caller may supply, through the host, a representation for
a URI in place of dereferencing it: it is a reading of that URI, with that URI as its
base, and §5.2's gates apply to it.

**OA31-017 [pin]** One invocation acts on one reading of each resource it uses, the entry document
and each referenced resource alike. Obtaining is no part of the operation, and is subject
to the host's destination policy.

**OA31-018 [incorporated]** A retrieved resource's base is its retrieval URI after redirects (RFC
3986 §5.1.3).

### 5.4 References and defects

**OA31-019 [incorporated]** An OpenAPI reference (a Reference Object or a Path Item `$ref`)
resolves against the base of the document holding it, and a reference inside a Schema
Object follows its effective dialect. Under JSON Schema 2020-12 and the OAS dialects
in OA31-079, use the nearest enclosing `$id`, then the document's base, with plain-name
fragments naming anchors (OAS §4.6).

**OA31-020 [pin]** A fragment of an OpenAPI reference into a JSON or YAML resource is a JSON
Pointer (RFC 6901); OAS §4.6 says SHOULD. A reference that is empty or a fragment alone
is a same-document reference and resolves within the containing representation (RFC 3986
§4.4), also in an embedded document with no retrieval URI. An external reference resolves to
what dereferencing its URI obtains (§5.3); one whose URI holds userinfo, or whose resolution
needs a base the document lacks, cannot be resolved. The edition gate applies to the entry
document only, and a referenced resource failing the representation or the scalars and keys
gate cannot be resolved.

**OA31-021 [limit]** Source data carries one document. A multi-file description is used through
the references it holds, or bundled into one document; this kind defines no member that
carries several documents.

**OA31-022 [pin]** A security scheme name in a Security Requirement Object resolves against the
entry document's Components Object, also in a referenced document, as OAS §4.3.3
recommends where it leaves the choice open.

**OA31-023 [pin]** A defect stays with the declaration that owns it: an unresolvable reference, a
malformed declaration or a missing field makes only that declaration unusable, and only
what depends on it is refused. A declaration is malformed only by a defect in a field this kind
reads; fields it does not read, fields OAS does not define included, are ignored, so a `type`
beside a parameter's `name` supplies no schema and a wrong `summary` changes nothing.
A target depends on its Paths entry and Path Item chain, its Operation Object, its effective
parameters, its request body when content is sent, the server it elects, and its Response
Objects' media keys (OA31-105). The binding checks in OA31-033 and OA31-059 also
apply before content is supplied, except that a `patch` target's request media and
the choice between representations under a sole wildcard in OA31-033 step 2
are checked only when content is sent. A target can be used without an effective optional parameter
(OA31-029, OA31-055) whose only defect is that it declares neither `schema` nor `content`,
but a value supplied for that parameter cannot be sent.
An unusable server is never elected but still counts as effective (§11.4). A defective security
scheme disables only the alternatives that name it (OA31-098).

## 6. Binding data and target

### 6.1 Members

**OA31-024 [convention]** Binding data is an object holding `path` and `method`, optionally
`media`, `partMedia`, `arrayFormat`, `responseMedia`, `responseRecords`, `input`, `output` and
`failure`, and meaningless `x-` members. Absent data, other values and any other member are not
valid. It is valid only when it also satisfies the schema below the table, and:

- its strings are JSONata expressions where §8.5 reads them;
- its `media` is a media type (RFC 9110 §8.3.1) with no `*`, CR, LF or `boundary`
  parameter;
- each `partMedia` value is a concrete media type with no `*`, CR or LF;
- its `responseMedia` is a media type with no `*`, CR, LF or `q` parameter (OA31-105);
- an `output` member map's field names are tokens (RFC 9110 §5.6.2), none twice;
- an `output` member map names no output member twice.

| Member | Value | Meaning |
| --- | --- | --- |
| `path` | A string | An exact key of the entry document's Paths Object (§6.2) |
| `method` | `get`, `put`, `post`, `delete`, `options`, `head`, `patch` or `trace` | The Path Item field holding the target |
| `media` | A string | The request content's media type, including the type for a sole malformed key (§6.3) |
| `partMedia` | An object of strings keyed by exact form member name | The concrete media type for a multipart part or the type used to write a URL-encoded member (§9.4) |
| `arrayFormat` | An object keyed by `query` or `body`, then by exact parameter or form member name | The form for values whose style leaves their serialization undefined (§9.3) |
| `responseMedia` | A string | The media type from which to read final 2xx content (§9.7, §10.1) |
| `responseRecords` | `true` | Read a final 2xx of records or events as one value for each (§10.5) |
| `input` | A member map, or a string | How the input value becomes the native request (§8.2) |
| `output` | A member map, or a string | How a final 2xx response becomes the output value (§8.4) |
| `failure` | A string, or an array of response keys | Which final non-2xx responses become values (§8.4) |

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "path": {"type": "string", "pattern": "^/"},
    "method": {"enum": ["get", "put", "post", "delete", "options", "head", "patch", "trace"]},
    "media": {
      "type": "string",
      "description": "Request media type, including the type supplied for a sole malformed content key."
    },
    "partMedia": {
      "type": "object",
      "description": "Concrete media choices for named multipart or URL-encoded form members.",
      "additionalProperties": {"type": "string"}
    },
    "arrayFormat": {
      "type": "object",
      "properties": {
        "query": {"$ref": "#/$defs/arrayFormats"},
        "body": {"$ref": "#/$defs/arrayFormats"}
      },
      "additionalProperties": false
    },
    "responseMedia": {"type": "string"},
    "responseRecords": {"const": true},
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
            "body": {"$ref": "#/$defs/slot"},
            "filename": {"$ref": "#/$defs/slots"}
          },
          "additionalProperties": false
        }
      ]
    },
    "output": {
      "oneOf": [
        {"type": "string"},
        {
          "type": "object",
          "properties": {
            "body": {"type": "string"},
            "header": {"type": "object", "additionalProperties": {"type": "string"}}
          },
          "additionalProperties": false
        }
      ]
    },
    "failure": {
      "oneOf": [
        {"type": "string"},
        {"type": "array", "items": {"type": "string", "pattern": "^[345](XX|[0-9]{2})$"}, "uniqueItems": true}
      ]
    }
  },
  "required": ["path", "method"],
  "patternProperties": {"^x-": true},
  "additionalProperties": false,
  "$defs": {
    "arrayFormats": {
      "type": "object",
      "additionalProperties": {"enum": ["brackets", "indices", "repeat", "comma"]}
    },
    "slot": {
      "oneOf": [
        {"type": "string"},
        {"type": "object", "required": ["const"], "properties": {"const": true}, "additionalProperties": false}
      ]
    },
    "slots": {"type": "object", "additionalProperties": {"$ref": "#/$defs/slot"}}
  }
}
```

### 6.2 The target

**OA31-025 [convention]** A source's targets are exactly the Operation Objects of its entry
document's Paths Object, as only it contributes URLs (OAS §4.3.3). Webhooks and callbacks
describe requests the API makes (OAS §4.8.1.1, §4.8.18) and are not targets (§12); an
operation's callbacks do not affect its request.

**OA31-026 [pin]** `path` matches a key of the entry document's Paths Object exactly, with no
template matching, case folding or normalization, and `method` is the lowercase Path Item
field, sent as its uppercase HTTP method token. A `path` naming no key, or a `method`
naming no Operation Object in the resolved Path Item, makes the binding unusable.

**OA31-027 [pin]** OAS §4.8.8.1 prohibits Paths keys with the same template hierarchy.
This kind tolerates them because the binding selects the exact key (OA31-026). A query
or fragment in the key also belongs to its identity. Its query supplies the first pairs of the target query. Its fragment
is never sent (RFC 3986 §3.5, RFC 9110 §7.1). A key holding a backslash or
a path segment of `.` or `..`, including percent-encoded dots, makes its targets unusable.

**OA31-028 [pin]** A Path Item `$ref` merges the Path Item it names into the referring one through
the whole chain. A field that changes a request (a method, `parameters` or `servers`)
present in two Path Items of the chain, or a chain returning to a Path Item already in it,
makes the Path Item unusable; OAS §4.8.9.1 leaves both undefined. The linking `$ref`
fields, `summary`, `description` and `x-` members are not conflicts.

**OA31-029 [pin]** The effective parameters are the Path Item's `parameters` in array order, each
one the Operation Object overrides replaced in place by the Operation's, followed by the
Operation's remaining parameters in array order. A parameter is identified by `name` and
`in` (OAS §4.8.9.1, §4.8.10.1); a list holding one parameter twice is unusable.

**OA31-030 [pin]** Header parameter names compare ignoring ASCII case, as HTTP field names do (OAS
§4.8.12.1): an Operation header parameter overrides an equal Path Item one, and two equal
effective header parameters make the target unusable. Other
names compare exactly: "Parameter names are case sensitive" (OAS §4.8.12.2.1).

**OA31-031 [pin]** OAS §4.8.12.2.1 requires a path parameter for each path template
expression. In the path component each expression takes its declared path parameter.
In the query component each expression takes the one effective path or query parameter
of that name (OA31-091). An expression in a fragment supplies no parameter. An expression with no such parameter, one with an ambiguous
parameter, or a path parameter with no expression to fill makes the target unusable.

**OA31-032 [incorporated]** A header parameter named `Accept`, `Content-Type` or `Authorization`
"SHALL be ignored" (OAS §4.8.12.2.1): it is not an effective parameter.

### 6.3 Request media

**OA31-033 [pin]** OAS §4.8.13.1 gives precedence to the most specific matching
key. If the sole request content key is malformed (OA31-035), `media` supplies its
type and that entry supplies the Media Type Object, including its schema and encoding.
Without `media` step 3 applies to a `patch` target, and the binding of any other target is
unusable.

Otherwise consider only well-formed keys, except in step 3. When sending content, choose its
type as follows:

1. With `media`, the applicable Media Type Object is the most specific declared key
   matching it. A key matches when its type and subtype equal `media`'s or are wildcards.
   A key `type/*+suffix` also matches a media type of the same type whose subtype ends
   in `+suffix` (RFC 6839 §4). In every case `media` must carry each of the key's
   parameters with an equal value. Within RFC 9110 §12.5.1's order of `type/subtype`,
   `type/*` and `*/*`, most specific first, this kind ranks `type/*+suffix` below
   an exact subtype and above `type/*`. Within a rank, more parameters win. No
   match, or two keys tied as most specific, makes the binding unusable when content is
   sent.
2. For a target other than `patch` without `media`, a sole declared key, when concrete, is
   the media type; among several keys, none of them a patch document type (below), the one
   concrete JSON type (`application/json`, `text/json`, or a `+json` subtype per RFC 6839
   §3.1), if exactly one, a `text/json` key not counting where an `application/json` key is
   also declared, parameters aside; a sole key `*/*` or `application/*` resolves to
   `application/json` subject to the following exceptions. Otherwise content cannot be sent.

   For a `post` or `put` under that sole eligible range, inspect the request
   schema at its root and at the roots reached through static `$ref` and
   `allOf`, respecting the edition's rules for siblings. Read declarations
   about the body itself, without descending into its members or evaluating
   the input. An unresolved reference there prevents automatic selection.
   An absent schema supplies no constraint.

   A declared `type` excluding strings leaves the JSON choice in place.
   Otherwise, the binding must name `media` for any of these cases:

   - Under `*/*`, a declared `type` of `string` or a type list including `string`
     leaves JSON string and plain text open.
   - Without `contentEncoding`, `format: binary` leaves raw bytes open.
   - Without `type` or `contentEncoding`, a concrete non-JSON `contentMediaType`
     within the range leaves that representation open.

   These tests use only keywords and forms defined for the edition.
   Omitting an optional body selects no representation and sends no `Content-Type`.
3. For a `patch` target without `media`, the media type names the patch document's format
   and so decides the edit applied. This step considers every declared key, malformed ones
   included. A sole key that is well-formed and concrete is the media type. Several keys
   choose one only when each is a well-formed `application/json` or `text/json` key, their
   parameters are equal under OA31-034 and OA31-035 once a `charset=utf-8` parameter is set
   aside, and their Media Type Objects have `schema` values that are all absent or all the
   same JSON value as written, compared as OA31-116 compares JSON content. Among such keys
   `application/json` comes first, then fewer parameters, and keys still tied choose
   nothing. Otherwise content cannot be sent. Declaration order and what the implementation
   can encode select nothing. With `media`, step 1 applies, also when only a range matches
   it. A `patch` request without content needs no `media` and carries no `Content-Type`,
   whatever keys are declared.

A media type or key is concrete when neither its type nor its subtype holds `*`, which media
ranges use for "any" (RFC 9110 §12.5.1). So `application/*+json` is a range, and for a
target other than `patch` ASP.NET Core's usual keys
`{application/json, text/json, application/*+json}` elect `application/json` under step 2.
The losing reading takes `application/*+json` for a concrete subtype, as the token grammar
allows, and finds two JSON types.

`text/json` is JSON media in requests and responses alike (OA31-073, OA31-121), though its
top-level type is `text`. It is unregistered; ASP.NET Core's JSON formatters declare and
read it beside `application/json`, and the WHATWG MIME Sniffing Standard counts it a JSON
MIME type. The losing reading, text under RFC 2046 §4.1, sends a JSON string without its
quotes and reads a JSON string response with its quotes kept. Declared beside
`application/json`, it names the same representation, so step 2 elects `application/json`
from the pair, as step 3 does when their parameters and schemas agree. The losing reading
counts two JSON types and makes every such description name `media`.

Step 2's JSON choices, under a sole range and among several keys, are conventions of this
kind. A binding that means another declared representation names it in `media`. A declaration
can leave open whether the string `hello` means the five bytes of the text
or a JSON string including quotes. The binding author resolves that choice.
A string member inside an object does not make the object a text body.

A patch document type is one of the registered types defined for a `PATCH` method:
`application/json-patch+json` (RFC 6902), `application/json-patch-query+json` (TM Forum
TMF630), `application/merge-patch+json` (RFC 7396), `application/senml-etch+json` (RFC 8790),
`application/xml-patch+xml` (RFC 7351), and `application/yang-patch+json` and
`application/yang-patch+xml` (RFC 8072). Its content is changes to apply, not the resource,
so beside another key it leaves open what a caller's value does, under any method. The
binding names `media` there. Alone, it is the one representation the description offers. A
vendor's own patch type is not recognized. The losing reading elects
`application/json-patch+json` beside `text/plain` on a `post`, because it is the one JSON
key.

Under step 3 one `PATCH` body can mean different edits. JSON Patch
(`application/json-patch+json`) applies a list of operations. JSON Merge Patch
(`application/merge-patch+json`) merges a JSON value into the resource, and a value that is
not an object replaces it. A binding of a target offering both records the one its operation
means. A range can stand for several formats, so alone or beside another key it leaves the
edit open.
`application/json` and `text/json` keys that agree on parameters and `schema` describe one
document, and the set sends the key step 3 ranks first. A `charset=utf-8` parameter restates
the encoding JSON text already has (RFC 8259 §8.1). The keys sit in one `content` map, so
equal schemas are read with the same base and dialect. Member order, whitespace and number
spelling do not affect equality. A `$ref` compares as its string and is not followed, and
schemas written differently count as different, though they might mean the same, so such a
description needs `media`. No other Media Type Object field constrains JSON content.
`encoding` applies only to form media (OAS §4.8.14.1), and `example` and `examples`
illustrate. The losing reading applies step 2 to `PATCH` as well. It elects the one JSON
key beside `text/plain` or a range, or reads a sole `*/*` or `application/*` as
`application/json`, a format the description never names.

**OA31-034 [incorporated]** A quoted parameter value is parsed before comparison and equals the
same value unquoted (RFC 9110 §5.6.6).

**OA31-035 [pin]** Parameter values other than `charset` compare exactly unless the parameter's own
definition says otherwise, as RFC 9110 §8.3.1 leaves case to each parameter. Two well-formed declared
keys equal under these comparisons make the request body unusable. A malformed media
type or range, including a key holding CR or LF, matches nothing. The sole-key case
of OA31-033 supplies a type explicitly. A well-formed key carrying `boundary`
makes the request body unusable.

**OA31-036 [pin]** `Content-Type` is `media` as written, else the chosen concrete key as
written, else `application/json` for the sole `*/*` or `application/*` key step 2 elects for a
target other than `patch`. `multipart/form-data` adds the boundary
OA31-082 chooses, and `text/plain`, `text/xml` or `text/xml-external-parsed-entity` with no
`charset`, when its content holds a non-ASCII character, adds `; charset=utf-8` (OA31-074).

For a target other than `patch`, `{application/vnd.acme+json, */*}` sends
`application/vnd.acme+json` and a sole `*/*` with an object schema sends
`application/json` under OA31-033 step 2. For any method,
`{application/json, text/json}` sends `application/json`, `{text/plain, */*}` needs
`media`, and `"media": "text/plain; format=flowed"` against `{text/plain; format=fixed,
text/*}` applies `text/*`.

For a `patch` target, `{application/merge-patch+json, application/json-patch+json}`,
`{application/json-patch+json, text/plain}`, `{application/json-patch+json, */*}` and a sole
`*/*` need `media`. `{application/json; charset=utf-8, text/json}` with equal `schema` values
sends `application/json; charset=utf-8`, and `"media": "application/merge-patch+json"`
against a sole `*/*` sends that type under the `*/*` entry.
Suppose the overview's `/tasks/{taskId}` also declares:

```json
{
  "patch": {
    "parameters": [{"name": "taskId", "in": "path", "required": true, "schema": {"type": "string"}}],
    "requestBody": {
      "content": {"application/json-patch+json": {}, "application/merge-patch+json": {}}
    },
    "responses": {"204": {"description": "Updated."}}
  }
}
```

and a binding with this data:

```json
{
  "path": "/tasks/{taskId}",
  "method": "patch",
  "media": "application/merge-patch+json",
  "input": {"path": {"taskId": "id"}, "body": "changes"}
}
```

With the overview's context, the input `{"id": "t-42", "changes": {"done": true}}` sends:

```http
PATCH /v1/tasks/t-42 HTTP/1.1
Host: api.example.com
Content-Type: application/merge-patch+json
Content-Length: 13
X-API-Key: k-123

{"done":true}
```

Without `media` that input cannot be sent. The input `{"id": "t-42"}` supplies no `body`,
so the request carries no content and no `Content-Type`, with or without `media`.

## 7. Interaction

**OA31-037 [convention]** The interaction fills these cells:

| Cell | This kind |
| --- | --- |
| Input cardinality and timing | At most one input value. The request is formed once input closes, from that value or none; a second value refuses the invocation before anything is sent |
| Requests and repeats | One request of the operation and the redirects it follows (§9.8), repeated only as the next two rules permit |
| Output cardinality and ordering | At most one value, from the complete final response, only on success. Under `responseRecords`, at most one for each record or event, in order (§10.5) |
| Sending and an early response | Where the protocol and the host's HTTP stack support it, an early final 2xx or a first output value does not by itself end the sending of request content (RFC 9110 §7.5). An implementation may stop sending after any other final response, on cancellation, or when the server closes the connection, or says that it will, or resets the stream (RFC 9112 §9.5, RFC 9113 §8.1). Without that support, whether the rest of the request content is sent once a final response has begun is the host's (OA31-112). A complete final response is decided by OA31-117 also when not all of the content was sent |
| Completion | Exactly one of the outcomes below |
| Partial output and late failure | None: no value is emitted before the outcome is known. Under `responseRecords`, values can precede a failure, and stand (OA31-141) |
| Cancellation | At any point; a sent request's effects may have happened |

**OA31-038 [pin]** The implementation sends the operation's request once, and sends it again
only when its method is idempotent (RFC 9110 §9.2.2) and no response to it was received, or as
the next rule permits. OpenBindings §5.3's binding member `idempotent` is not read. The losing
reading treats `idempotent: true` as RFC 9110 §9.2.2's "means to know", letting a claim repeat
a request the server may have applied.

**OA31-039 [incorporated]** A request the protocol shows was not processed may be resent, whatever
its method: one reset with HTTP/2's `REFUSED_STREAM`, or on a stream above a `GOAWAY`
frame's last stream identifier (RFC 9113 §8.7).

**OA31-040 [convention]** An invocation ends in exactly one of these outcomes:

- **Success**, with zero or one output value, or any number under OA31-141;
- **Refused**, before sending (§9.2);
- **Context required**, before sending (§11.4) or after a first-request 401 (§10.4);
- **Unsuccessful with a kind identifier**, spelled `openbindings.openapi.<reason>`:
  `openbindings.openapi.status` when the target answered and nothing maps the answer,
  `openbindings.openapi.response` when an answer cannot become a value (§10.1);
- **Exchange failure**;
- **Cancelled**.

No outcome carries more than its output values: an identifier carries no status, field or
content, which reach the caller only through value adaptation (§8). Nothing an
implementation tells its host about a refusal or a response enters a value or changes an
outcome. Keeping protocol facts out of operation values is what lets one operation be bound
over another protocol without its callers changing.

## 8. Value adaptation

### 8.1 The adaptation members

`input`, `output` and `failure` adapt values between the operation and the native request
(§9.1) and response view (§10.3). A binding describes how an operation's value corresponds to a
protocol interaction. That correspondence need not preserve every part of the value.

### 8.2 `input`

**OA31-041 [convention]** `input` takes one of three forms:

- **Absent.** The input value is the native request; with no input value, the native
  request is `{}`.
- **A member map.** An object naming where the value of each native input slot comes
  from (§8.3).
- **A string.** One JSONata expression, evaluated once over the input value alone (§8.5),
  with `$` undefined when there is no input value. An undefined result is `{}`.

**OA31-042 [convention]** In every form the result must be a native request (§9.1); otherwise the
request cannot be sent. Any number taken from the input value keeps its exact value.

### 8.3 The member map

**OA31-043 [convention]** A member map names slots of the native input (here each parameter
entry, each `filename` entry and `body`, §9.1). Each slot holds one of these values, and one
slot, the rest slot, may hold `"*"`:

| Slot value | Supplies |
| --- | --- |
| A string | The top-level member of the input value with that name; nothing when it is absent; `null` when it is `null` |
| `{"const": <value>}` | That JSON value, as if supplied |
| `"*"`, in the rest slot | An object of every input member that no other slot names, `{}` included, when the input value is an object |

Outside the rest slot, `"*"` is an ordinary member name. A member map evaluates nothing (no
defaults, nesting or computation), so it is no second transform language beside JSONata
(PB-04); anything more is the string form.

**OA31-044 [convention]** A member map takes the input members its string slots name.
One member can supply several slots. A `"*"` rest slot also takes every remaining
member. Without one, a member that no slot names is no part of the native request, whatever its
value. It makes neither the binding unusable nor the call one that cannot be sent, and it is
never forwarded, even when it has the name of a declared parameter. A map takes members, so a supplied
input that is not an object cannot be sent. That is no rule about using all of them. The losing
reading takes such an input as one without members, as some expressions do, and sends a request
that leaves the whole input out. With no input value, only constant slots supply values.

A member map is a restricted transformation. As in a string `input`, the binding's author
decides which parts of the input take part. The kind reads the binding data and the supplied
value here, never the operation's input schema, so it does not judge whether that schema admits
an extra member. Checking the input against the schema is a separate matter (OpenBindings §5.5).
The author still answers for realizing the whole declared operation (OpenBindings §5.3). Leaving
out a member that matters can be a wrong realization, but using every member does not prove a
right one. The losing reading refuses a call that supplies a member without a slot. It would
separate a map from the expression that says the same, and refuse a larger value that the
operation accepts.

### 8.4 `output` and `failure`

**OA31-045 [convention]** For a complete final 2xx whose content is read (§10.1), or for each
item under OA31-141, `output` takes one of three forms:

- **Absent.** The value §10.2 reads, or the item, is the output value, none without content.
- **A member map** of the response view's shape, `{"body": <member name or "*">,
  "header": {<field name>: <member name>}}`. The output value is an object. The member
  `body` names holds the value read, and is omitted without content; `"*"` places the
  members of an object value in it. Each `header` member holds that field's `$headers`
  value (§10.3), and is omitted when the field is absent. A value that is not an object
  under `"*"`, or a spread member named like a `header` member, whether or not that field
  is present, completes with `openbindings.openapi.response`.
- **A string.** Its result is the output value; an undefined result is success with no
  value.

For example, an operation with `"output": false` admits no JSON value.
With `"output": "()"` in the binding data, the JSONata expression returns
undefined and a readable success completes without a value. A missing operation
schema imposes no such constraint. Neither the schema nor the expression skips
the response checks in §10.1.

**OA31-046 [convention]** `failure` applies to the complete final non-2xx responses §10.1 passes to
it. As an array of response keys in OAS Responses syntax (`"404"`, `"4XX"`), a status
matching one is success with the value §10.2 reads, none without content; any other
completes with `openbindings.openapi.status`. As a string, its result is the output value,
`null` and `false` included, and an undefined result completes with
`openbindings.openapi.status`.

### 8.5 The JSONata evaluation boundary

**OA31-047 [pin]** JSONata means what jsonata-js does at the pinned release (§3): an
expression gives the result that release's `evaluate` gives for the same expression, input
value and bindings, and fails where that release raises an error. OA31-048 to OA31-052,
and the two paragraphs below, on errors without a JSONata code and on empty arrays, are the only
departures. The release's documentation and test suite describe the program;
where either disagrees with it, the program decides. The losing reading, the documentation
first and the suite where it is silent, would give an expression one result in a binding
and another under jsonata-js, and would leave each place where the documentation and the
program part to be settled here.

Where the release fails with an error that carries no JSONata error code, such as a
JavaScript `TypeError` or `RangeError` raised by its own code, or with the `D3120` or `D3121`
in which `$eval` wraps such an error, the evaluation conforms whether it fails or gives the
result the release's documentation describes for that expression; where the documentation
describes none, it fails. The losing reading, requiring the failure, would have every
implementation reproduce a defect in the release's code, which is not a rule of JSONata.

An evaluation does not change the value it is given. Where the release builds an object from an
empty array, it first adds an item to that array, so that `$$` in `{"body": {"value": $$}}`
would read an empty input as `[null]`. The object is still built, exactly as the release builds
it, but the array it is built from stays empty for every later read. The losing reading sends a
caller's empty list as a list holding `null`, a defect in the release's code.

The release runs on a JavaScript host, and some results are the host's. The host
implements ECMA-262 (§3) and its local time zone is UTC. An object reaches the release with
its members in the order of the JSON text it was read from, or for `$headers` the order of
their first field lines, which the host arranges as ECMA-262's OrdinaryOwnPropertyKeys
does: names that are array indices first, in ascending order. Where ECMA-262 leaves a
result to the host, as it does for `$power`, for a number `$formatBase` writes in another
base and for a date `$toMillis` reads outside ECMA-262's own date format, any result it
permits conforms; letter case follows the Unicode version the host implements; and where
the release's Node.js and browser paths differ, as `$base64encode` and `$base64decode` do
for a character above U+00FF or text that is not Base64, either path's outcome conforms. `$now`,
`$millis` and every function that reads the clock or a random source, `$random` and
`$shuffle` among them, may give a different result in each evaluation.

**OA31-048 [convention]** An expression sees one input value and, for the response expressions, two
bindings, and nothing else: no context, no credential, no part of the description or the
OBI, and no function beyond JSONata's built-in functions at the pinned release and `$json`
(OA31-143). A member map likewise reads only the input value or the response view:

| Expression | Sees |
| --- | --- |
| A string `input` | `$`: the operation's input value, or undefined when there is none |
| `output`, a string `failure` | The response view (§10.3): `$`, `$status`, `$headers` |
| `output`, for an event object (OA31-140) | The response view, and the function `$json` (OA31-143) |

`$$` is JSONata's name for the whole input value. As the value of an object member, at any
depth, it gives that value unchanged. Inside `[...]`, JSONata adds an array's items one by one.
`$` is the current context. Inside an object that is itself inside another, JSONata reads an
array of one as its item, and an empty array as nothing. To place a whole value in an object,
write `$$`.

**OA31-049 [pin]** A result holding a function or a number that is not finite is a failed evaluation; a result of
several values is their array. In a result, an array item with no value is `null` and an
object member with no value is absent, as `JSON.stringify` writes them.

**OA31-050 [pin]** A number keeps its exact JSON value when the evaluation places it in the result
without arithmetic: by navigation or a variable, by constructing an array or object, by a
condition, or through a function that copies values. Those functions are exactly
`$append`, `$distinct`, `$filter`, `$lookup`, `$max`, `$merge`, `$min`, `$reverse`,
`$shuffle`, `$sift`, `$single`, `$sort`, `$spread`, `$zip`, `$number` of a number, and
`$each`, `$map` and `$reduce` for what their function returns, and `$json` (OA31-143); `$max`
and `$min` compare binary64 values and return the first item equal to the result. Every other
number is computed: the result of an arithmetic or range operator, of any other function, such
as `$sum`, `$round` or `$count`, or of a conversion from a string. A computed number is an IEEE
754 binary64 value written as the shortest significand that reads back as that value, the one
closest to it when several qualify and the even one on a further tie (ECMA-262 Number::toString
with its Note 2), then without an exponent, negative zero as `0`. Operators, comparisons
included, act on binary64 values. A number cast to a string is written as the pinned release
writes it. If the evaluation must carry an exact integer from the input value or a binding as
binary64, including for a string cast, and binary64 cannot represent that integer exactly, the
evaluation fails (OA31-052). A number written in the expression is the binary64 value the
release reads from it.

**OA31-051 [pin]** The pinned release leaves the regular-expression dialect to its JavaScript
host, so this document names one: a pattern is an ECMA-262 (11th edition) `RegExp` pattern with
JSONata's `i` and `m` flags and without `u`, with the pattern syntax and semantics of that
edition's Annex B (B.1.4), which this document requires of every host though the edition
requires it only of web browsers. The losing readings: Unicode semantics as OpenBindings §5.5 reads
OBI patterns, which changes `\p{..}` and astral matching; and the main grammar (§21.2.1)
alone, under which `\u+041`, which Annex B reads as one or more `u` followed by `041`, is
not a pattern.

**OA31-052 [convention]** An evaluation ends in the result this document states or fails; it
never ends in a different result. An implementation fails an evaluation that exceeds a bound
it keeps or whose stated result it cannot give. A failed evaluation refuses the invocation
for a string `input` and completes with `openbindings.openapi.response` for `output` and
`failure`; an implementation that knows before sending that it will fail an evaluation
refuses then (OA31-006). The bounds are the implementation's; this kind sets none. The
release's own limits, such as the largest range it builds (`D2014`), are its behaviour under
OA31-047, not bounds of the implementation.

## 9. The HTTP request

### 9.1 The native request

**OA31-053 [convention]** The native request is an object whose members are among `path`, `query`,
`header`, `cookie`, `body` and `filename`. The first four are objects keyed by the declared
name of a parameter in that location, as OAS identifies a parameter by `name` and `in`; `body`
is the value of the request content, and `filename` names files in it (OA31-136). A member map
takes the same shape: each parameter entry is a slot, except a query parameter fixed by a
literal pair (OA31-091), each `filename` entry is a slot, and `body` is the rest slot (§8.3).
Members of `path`, `query` and `cookie` match effective parameter names exactly. Anything
else, two equal `header` members, or a member naming no effective parameter in its location,
cannot be sent, and so cannot a string holding an unpaired surrogate anywhere in it.

**OA31-054 [convention]** A member map is static. A slot naming a parameter the target does not
declare in that location or whose value the Paths key fixes (OA31-091), a `body` slot for a
target without a Request Body Object, a `filename` slot where the request media type is not
`multipart/form-data`, or two equal `header` slots, makes the binding unusable.

**OA31-055 [pin]** An absent member contributes nothing, and neither does a parameter with
`schema` whose value is undefined (OA31-061). An absent or undefined required parameter (every
path parameter, and any with `required: true`) cannot be sent unless a literal pair (OA31-091),
a credential of the elected alternative (OA31-098) or the request's own field (OA31-104)
supplies it. Nor can an absent `body` whose Request Body Object has `required: true`, or a
`body` for a target without one. `allowEmptyValue` changes nothing sent: a present empty string
is sent as written.

These conditions side by side:

| Condition | In a member map: the binding is unusable | In the native request: it cannot be sent |
| --- | --- | --- |
| An unknown parameter | A slot naming a parameter the target does not declare in that location | A member naming no effective parameter in its location |
| A query parameter fixed by the Paths key | A slot for that parameter | A supplied member for that parameter |
| An input that is not an object, under a member map | Not checked: the input arrives with the call | The whole input (OA31-044) |
| Content for a target without a Request Body Object | A `body` slot | A `body` member |
| A file name without a file part | A `filename` slot where the request media type is not `multipart/form-data` | A `filename` member OA31-136 does not admit |
| Two equal header names | Two `header` slots | Two `header` members |
| A required parameter without a value | Not checked: values arrive with the input | An absent or undefined required parameter that nothing in OA31-055 supplies |

**OA31-056 [pin]** The kind inspects declared shapes to select a serialization (OA31-059,
OA31-078, OA31-079). It does not evaluate a request value against its schema: an input value is not validated, a `default` supplies
nothing, and nothing is coerced. The value's own JSON type selects its serialization.

### 9.2 Outcome precedence

**OA31-057 [convention]** When several conditions that end an invocation before sending hold, the
earliest in this list decides between refused and context required, so a defect of the
binding or of the closed input is reported before any missing context. The list ranks
conditions and schedules nothing: checks can run in any order that reaches the same outcome.
A refusal OA31-006 permits may come at any point:

1. Source and binding data are valid, the target resolves, and the checks that need no
   supplied value pass (§5, §6, OA31-059, §9.7).
2. The native request is formed (§8) and checked (§9.1).
3. Supplied values are checked, media chosen, and parameters and content serialized
   (§6.3, §9.3, §9.4).
4. A server is elected and the target URL built (§9.5).
5. A security alternative is elected, its credential fields checked and its credentials
   placed (§9.6). A parameter that takes a credential as its value joins the request here, and
   a required one that no value or credential supplies is refused here.
6. The fields of §9.7 are set and the request is sent; redirects follow §9.8.

### 9.3 Parameters

**OA31-058 [incorporated]** A parameter with `schema` is serialized by its `style` and `explode`,
with OAS's defaults (OAS §4.8.12.2.2, §4.8.12.3), as RFC 6570 expansion defines them (OAS
Appendix C), and the styles without an RFC 6570 equivalent as OAS §4.8.12.6 shows them.

**OA31-059 [pin]** OAS §4.8.12.6 and Appendix C.1 leave some style and value
combinations undefined. For `deepObject`, read `explode` as true even when absent or
false. A primitive writes `name=value` (OA31-060).

That reading is this project's convention. OAS 3.1 gives the style no result without
`explode: true`: false is its default, and "the combination of `false` with `deepObject` is
undefined" (OAS §4.8.12.2.2). The evidence is practice under OAS 3.0 and 3.1. When `explode`
is absent, openapi-fetch 0.12.0, swagger-client 3.28.0, kin-openapi 0.128.0 and oapi-codegen
2.4.0 use one `name[member]` pair per member, and openapi-core 0.19.4 refuses. When it is
false, the first two write the same pairs and the other three refuse. None of the five uses
another form, and OAS shows no other for the style, so binding data has none to select.
[OAS 3.2.1](https://spec.openapis.org/oas/v3.2.1.html) §4.12.2.2 gives `explode` no effect on
the style. That agrees, and does not decide an earlier edition. The losing reading refuses
both.

Only a style-serialized query parameter or a style-branch form member can take an
`arrayFormat` entry. Read its declared shapes from `type`, `properties`,
`additionalProperties` and `items`, leaving `null` out. Follow `$ref`, combine the
declarations in `allOf` and consider every alternative in `anyOf` and `oneOf`. A
reference cycle retains the shapes it reaches.

A field needs an entry when a declared shape contains a value the style leaves
undefined. An object or array that says nothing about its members or items,
or a field with no declared type, needs none but may have one. A field whose
declared shapes the style fully defines takes none. A missing required entry,
an entry where none is allowed, or a form unable to carry a declared shape
makes the binding unusable before any call.

An entry applies only where the style leaves serialization undefined. Names
continue from the style. For a field `n`, an exploded `form` member `a` starts
at `a`, a `deepObject` member at `n[a]` and an array item at `n`. Where the style
would join the whole value in one pair, apply the entry to the whole value
from `n`. Each deeper object member adds `[key]`. The table shows names before
encoding. Query and URL-encoded names encode brackets as `%5B` and `%5D`.
Multipart style parts use the unescaped name (OA31-077). OA31-064, OA31-066
and OA31-081 govern values.

| Form | Array of scalars | Item that is an object or array |
| --- | --- | --- |
| `brackets` | `n[]=a&n[]=b` | Append its zero-based index and continue, as in `n[0][k]=v` |
| `indices` | `n[0]=a&n[1]=b` | Append its zero-based index and continue |
| `repeat` | `n=a&n=b` | Cannot represent the item |
| `comma` | `n=a,b` | Cannot represent the item |

Array items retain their order. OA31-062 orders object members. A nested empty
array or empty object cannot be sent. Nor can a null inside a `deepObject` value,
inside a value an entry writes, or beside an item an entry indexes. Where two
supplied fields emit the same name, every pair is sent, in order. OA31-067 governs
indistinguishable delimiters.

A value with no representation cannot be sent, also when an optional entry the
binding lacks would carry it. Path, header and cookie styles take no entry. OAS defines
no form there for a nested value and for some combinations. A binding that means one builds
the text in a string `input` (§8.2), and the parameter is then a string like any other.
For a header parameter `X-Filter`, `{"header": {"X-Filter": $string(filter)}}` sends the
input member `filter` as JSON text (Q487).

**OA31-060 [pin]** A string is its characters, a boolean `true` or `false`, and a number the plain
decimal numeral of its exact value: an optional `-`, digits, and a fraction only when it
is not an integer, with no trailing zeros and no exponent, so `1e2` and `100.0` are both
`100` and negative zero is `0`. OAS Appendix B leaves these conversions
implementation-defined.

**OA31-061 [incorporated]** In a parameter with `schema`, or a form member in the style branch
(OA31-076), a `null` value, an empty array and an empty object are undefined (RFC 6570 §2.3)
and contribute nothing (§3.2.1): no query pair, form field, header field line or cookie pair,
and an empty path expansion. A `null` item or member is undefined too and is left out (RFC
6570 §2.4.2, §3.2.1), also under `spaceDelimited` and `pipeDelimited` (OAS Appendix C.3). A
value holding only nulls is undefined, unless OA31-059 refuses one of them. The empty string
is not undefined: `form` sends `name=`, `simple` the empty string, `matrix` `;name` and
`label` `.`. OAS Appendix C directs following RFC 6570; the losing reading is OAS
§4.8.12.6's "undefined" column (`name=`, `;name`, `.`), whose note aligns it with RFC 6570's
terms.

**OA31-062 [pin]** Object members, and the pairs an exploded object contributes, follow ascending
order of their names' UTF-16 code units (RFC 8785 §3.2.3). A JSON object has no member
order (RFC 8259 §4) for implementations to agree on.

**OA31-063 [pin]** A parameter with `content` is its value represented under its one media type
by the content table (OA31-073), a number or boolean under text being its text (OA31-060). A key
`*/*` or `text/*` without parameters is read as `text/plain`, though OAS §4.8.12.2.3 asks for a
media type there; any other range is malformed (OA31-023). The losing reading takes `*/*` as
JSON, as OA31-033 does for a body outside `patch`, and puts a string in quotation marks, though a parameter has
no `Content-Type` to say so. JSON is written as compact JSON text: no insignificant whitespace,
members ordered as above, strings escaped per RFC 8785 §3.2.2.2 and numbers as the decimal
numeral above. Its octets are then percent-encoded once in a path (OA31-064), serialized in a
query with its name as a media-branch form member is (OA31-081), and sent as they are in a
header or cookie. A `content` media type of `application/x-www-form-urlencoded` or
`multipart/form-data` cannot be sent: its representation already holds its own encoding, and OAS
defines no nesting. No value of a `content` parameter is undefined: `null`, `[]` and `{}` are
represented like any other, so under `application/json` a query parameter `c` sends `c=null`,
`c=%5B%5D` or `c=%7B%7D`, and only an absent member contributes nothing (OA31-055).

**OA31-064 [pin]** In a path or query, every character of a name or value outside RFC 3986's
unreserved set (§2.3) is percent-encoded as its UTF-8 octets in uppercase hexadecimal (RFC
3986 §2.1), except a `content` parameter's name and value in a query (OA31-063); other query
names are always so encoded, `=` included. Style delimiters stay unencoded, except those OAS
§4.8.12.6 shows encoded: `%20` for `spaceDelimited`, `%7C` for `pipeDelimited`, `%5B` and
`%5D` in `deepObject` names.

**OA31-065 [incorporated]** `allowReserved` applies only to query parameters (OAS §4.8.12.2.2) and
to form members whose Encoding Object sets it (OAS §4.8.15.1.2).

**OA31-066 [pin]** Under `allowReserved`, reserved characters and valid percent-encoded triples in
values pass unencoded (RFC 6570 §3.2.3), except `#`, `&`, `+`, `=`, `[` and `]`, which
stay encoded so a value never introduces a pair or a fragment (OAS Appendix E.2), and
`'`, which the URL Standard's parser would encode (OA31-091).

**OA31-067 [pin]** Where a style joins names or values with a delimiter, a name or value whose
written form contains the delimiter's written form cannot be sent, since the recipient
could not tell data from delimiter. So these cannot be sent:

- a `,` that `allowReserved` passes;
- a space under `spaceDelimited`, which encodes to the delimiter's `%20`;
- `|` under `pipeDelimited`, which encodes to the delimiter's `%7C`;
- `[` or `]` in a `deepObject` member name;
- `.` in an exploded `label` item;
- `,` or `=` in a header's items or members.

**OA31-068 [pin]** In the path component, a path parameter whose expansion is empty,
or a path value producing a `.`, `..` or empty segment, cannot be sent: RFC 3986 §5.2.4 would remove a dot segment, and an
empty segment or expansion names another resource.

**OA31-069 [pin]** Pairs from the Paths key come first (OA31-091). Remaining query pairs
follow the effective parameter order (§6.2), each parameter's pairs
in their own order, then the elected alternative's query API keys that no parameter
supplies (OA31-098), in ascending order of security scheme name by UTF-16 code units.
A group takes its first name in that order. Join pairs with `&` after `?`. With no pairs there is no `?`.

**OA31-070 [incorporated]** A header parameter with `schema` uses `simple` style, and no header
parameter is percent-encoded (OAS §4.8.12.2.2, Appendix D).

**OA31-071 [pin]** A header parameter is one field line. Its name must be a token (RFC 9110
§5.6.2), and its value only visible US-ASCII characters, space and tab, not beginning or
ending with space or tab (RFC 9110 §5.5); otherwise it cannot be sent.

**OA31-072 [pin]** A cookie parameter expands to exactly one `name=value` pair with its declared
name unchanged, or cannot be sent: with `schema`, `form` style without the leading `?`,
percent-encoded as in a path; with `content`, its representation, not percent-encoded (OAS
Appendix D.1). The name must be a token and the value cookie-octets (RFC 6265 §4.1.1), which
hold no `,`. So an array or object that `form` writes as several pairs, or joins with commas,
cannot be sent, and a binding gives its text as OA31-059 describes. A
request's pairs go in one `Cookie` field, separated by `; ` (§4.2.1), in effective parameter
order, then the elected alternative's cookie API keys that no parameter supplies, ordered as
query API keys are. OAS §4.8.12.2.1 does not forbid a header parameter named `Cookie` and leaves
its effect undefined. Its value, or that of a header API key with that name, is sent as
supplied, first in that field; an empty one adds nothing beside pairs.

This table shows a parameter named `c`:

| Value | Location and style | Wire |
| --- | --- | --- |
| Absent | query, header or cookie | Nothing |
| `null`, `[]` or `{}` | query, header or cookie, with `schema` | Nothing |
| `""` | query, `form` | `c=` |
| `null`, `""`, `[]` or `{}` | path, `simple` | Cannot be sent: an empty expansion |
| `""`; `null` | path, `matrix` | `;c`; cannot be sent |
| `"a b~"` | query, `form` | `c=a%20b~` |
| `"a=b'"` | query, `form`, `allowReserved` | `c=a%3Db%27` |
| `1e2`, `true` | query, `form` | `c=100`, `c=true` |
| `["x", "y"]` | query, `form`, exploded | `c=x&c=y` |
| `["x", null, "y"]`; `[null]` | query, `form`, exploded | `c=x&c=y`; nothing |
| `["x", "y"]` | query, `form`, not exploded | `c=x,y` |
| `{"b": 2, "a": 1}` | query, `form`, exploded; not exploded | `a=1&b=2`; `c=a,1,b,2` |
| `["x", "y"]` | query, `spaceDelimited` or `pipeDelimited` | `c=x%20y`, `c=x%7Cy` |
| `["x y"]` | query, `spaceDelimited` | Cannot be sent: a delimiter's spelling |
| `{"a": 1}` | query, `deepObject`, `explode: true` | `c%5Ba%5D=1` |
| `["x", "y"]` | header, `simple` | `x,y` |
| `"a b"` | cookie, `form` | `c=a%20b` |
| `["x", "y"]` | cookie, `form` | Cannot be sent: two pairs, or a `,` |
| `[["x"]]` | query, `deepObject` with `brackets` | `c%5B0%5D%5B%5D=x` |
| `{"a":{"b":"x"}}` | query, exploded `form` with `indices` for the undefined shape | `a%5Bb%5D=x` |
| `"x"` | query, `deepObject` | `c=x` |
| `[["x"]]` | path, header or cookie style | Cannot be sent |
| `{"a": [1]}` | query, `content` `application/json` | `c=%7B%22a%22%3A%5B1%5D%7D` |
| `{}`; `null` | query, `content` `application/json` | `c=%7B%7D`; `c=null` |
| `"a b*~"` | query, `content` `text/plain`, named `c~` | `c%7E=a+b*%7E` |

### 9.4 Content

**OA31-073 [pin]** The body value becomes content under the media type §6.3 chose, by the first
row that matches. A body of a JSON type the row does not admit cannot be sent:

| Media type | Body value | Content |
| --- | --- | --- |
| JSON: `application/json`, `text/json`, or a `+json` subtype | Any JSON value, `null` included | Its JSON text (RFC 8259) in UTF-8, numbers exact |
| `application/x-www-form-urlencoded` | An object | Form fields (below) |
| `multipart/form-data` | An object | Form parts (below) |
| Text: `text/*`, or any type with a `charset` parameter | A string | Its UTF-8 octets |
| Any other (`multipart/*` other than `multipart/form-data` is excluded, §12) | A string in canonical Base64: RFC 4648 §4's alphabet, padded with canonical pad bits (§§3.2 to 3.5), no whitespace | The octets it encodes |

**OA31-074 [pin]** Text with a `charset` other than `utf-8` or `us-ascii` cannot be sent,
as content or as a form member (§12), and `us-ascii` text cannot carry a non-ASCII string.
As request content, a non-ASCII string cannot be sent unless the media type carries
`charset=utf-8`, since RFC 2046 §4.1.2 makes US-ASCII the default for `text/plain`, and so
as a `content` parameter in a header or cookie, which has no `Content-Type` to label.
Request content under `text/plain` with no `charset` is the exception: it is sent as UTF-8,
and a string holding a non-ASCII character is labelled `charset=utf-8` (OA31-036), so the
label states what the default would misread, while an all-ASCII string, the same octets
under either, keeps the type as written. The losing readings refuse such a string, or send
UTF-8 under the bare type, which a reader honouring the default misreads. `text/xml` and
`text/xml-external-parsed-entity` with no `charset` take the same exception on XML's own
ground: RFC 7303 gives them the encoding rules of their `application` counterparts (§9.2,
§9.4), and with no `charset` an XML consumer follows the document's own encoding information,
which is UTF-8 when the text declares none (§3.2). Such a string that holds a non-ASCII
character and begins with an XML or text declaration whose `encoding` names anything but
`UTF-8`, compared ignoring case, still cannot be sent, since its label and declaration would
disagree. This document decides the label for these subtypes alone; other `text` subtypes with
no `charset` keep the refusal. A form member's text with no `charset` is sent as UTF-8 in
either branch: the URL Standard's `application/x-www-form-urlencoded` serializer encodes UTF-8
(§5.2), and RFC 7578 gives a part the form's charset in place of RFC 2046's default (§4.5,
§4.6), with UTF-8 when nothing names one (§5.1.2). So is a `content` parameter's text with no
`charset` in a path or query, which the URL carries as percent-encoded UTF-8 (RFC 3986 §2.5;
OA31-064). In `multipart/form-data`, if the `_charset_` member names a charset other than
`utf-8` or `us-ascii` (compared ignoring ASCII case), the form cannot be sent, whatever its
parts hold. If it names `us-ascii`, the form cannot be sent when a text part without a
`charset` holds non-ASCII text, or a file name does (OA31-082). This includes a style-branch
part, which has no `Content-Type` (OA31-077). Either conflict means the request cannot be sent.

**OA31-075 [pin]** Content goes with `GET`, `HEAD` and `DELETE` too when the target declares a
request body and the native request has a `body`. OAS §4.8.10.1 permits the declaration;
RFC 9110 (§9.3.1, §9.3.2, §9.3.5) asks that such content go only to an origin that has
indicated support, and the declaration is that indication.

**OA31-076 [incorporated]** In a form body each member is a field named by the member name (OAS
§4.8.15; RFC 7578 §4.2). A member whose Encoding Object sets `style`, `explode` or
`allowReserved` takes the style branch: it is serialized as a `query` parameter with
those fields would be, and its `contentType` is ignored (OAS §4.8.15.1.2, Appendix C).

**OA31-077 [pin]** In the style branch each name/value pair the serialization emits is one field or
part: in `application/x-www-form-urlencoded`, a pair as in a query; in
`multipart/form-data`, a part whose `Content-Disposition` carries the name and whose
content is the value's UTF-8 octets, with no `Content-Type` and no percent-encoding (OAS
Appendix E.3).

**OA31-078 [pin]** Each other member takes the media branch. Read its Encoding Object's
`contentType` as a comma-separated list of media types or ranges (OAS §4.8.15.1.1).
A comma in a quoted parameter value belongs to that value. A malformed `contentType` or
one holding CR or LF makes the request body unusable. A sole concrete type is the member's
media type.

When content is sent, check every `partMedia` entry against the selected Media Type Object
(§6.3), even for members absent from the supplied value. The key must name a media-branch
member of the selected form whose `contentType` is a list of alternatives or a range.
The value must equal a listed concrete type, including its parameters, or match a listed
range by OA31-033's wildcard, structured-suffix and parameter comparisons. OA31-007,
OA31-034 and OA31-035 govern comparisons in both cases. An entry naming no such member,
or a choice with no match, makes the binding unusable. A binding sends one type per part,
using the chosen type as written. In `multipart/form-data`, a list or range always needs a
`partMedia` choice, and so does a range in `application/x-www-form-urlencoded`. There a list
of concrete types needs none if every type writes the admitted values alike. Otherwise
choose a listed or matching type that can write the member. The description leaves the type
open, so a member without a choice it needs cannot be sent. The choice determines the
representation under OA31-073, OA31-074 and OA31-085. A URL-encoded field has no media header. For example, a string
under `application/json, application/problem+json` is JSON text under either type:
`"x"` in field `v` sends `v=%22x%22`. Under `text/plain, application/json`, choosing
`text/plain` sends `v=x`.

Without `contentType`, select the media type by the first row that matches the member's
property schema. The member's content is its value under that media type by the content
table (OA31-073), a number or boolean under text being its text (OA31-060), JSON as compact
JSON text (OA31-063):

| Property schema (OA31-079) | Media type |
| --- | --- |
| Admitting `object` | `application/json` |
| Admitting `array` | Each item's, from `items` by these rows |
| Admitting `string`, with `contentEncoding` | `application/octet-stream` |
| Admitting only `string` apart from `null`, with `format: binary` in a `3.1.0` or `3.1.1` document | `application/octet-stream` |
| Admitting `string`, `number` or `boolean` | `text/plain` |
| Admitting every type | `application/octet-stream` |
| None, or admitting several types | By the value's JSON type, using the rows for that type apart from the `format: binary` row |

For the `format: binary` row, OAS 3.1.0 §4.8.15.1 gives `application/octet-stream` by its
catch-all Encoding Object default, where §4.8.14.5 gives `text/plain` for primitives.
OAS 3.1.1 §4.8.15.3.1 gives `application/octet-stream` in its multipart example for this schema,
while §4.8.15.1.1's table gives `text/plain` for strings without `contentEncoding`. This
kind follows the 3.1.0 Encoding Object and the 3.1.1 multipart example for this row. OAS
3.1.2 §4.8.15.1.1 gives `text/plain` to a string with no `contentEncoding` regardless of
its `format`. A `multipart/form-data` part taking the `application/octet-stream` default
carries decoded octets from canonical Base64, with filename `blob` when the caller names none,
under OA31-073 and OA31-082. A URL-encoded field follows OA31-085.

**OA31-079 [pin]** A member's property schema is its entry in the `properties` of the Media Type
Object's `schema`, read under its effective dialect (OAS §4.8.24.5). The JSON types it admits
are read from `type`, `$ref`, `allOf`, `anyOf` and `oneOf` alone, `integer` counting as
`number`: a schema admits the types its `type` names, or every type when it has none, less any
type its `$ref` target (§5.4) or one of its `allOf` entries does not admit, and less any type
that no entry of an `anyOf` or `oneOf` it holds admits. `true` admits every type and `false`
none. A schema admitting every type takes OA31-078's octet-stream row; otherwise, with `null`
set aside, one admitting a single type takes that type's row, and one admitting several, or
`null` alone, the last row. `contentEncoding` and, for OA31-078's edition-specific default,
`format: binary` count when the schema or one it so reaches declares them. An array's items
are read the same way from the `items` of those schemas, taken together as `allOf` entries.
A schema so read makes the request body unusable if it admits no type or holds
`$schema` outside a resource root (JSON Schema Core §8.1.1).

For each schema resource inspected, its root `$schema` overrides the applicable default.
Apply the containing OpenAPI document's `jsonSchemaDialect` where it supplies that
default, otherwise the OAS dialect. Follow the OAS dialect rules also for separate
documents. A reference selects the target in its own schema environment. The
description's edition still governs form serialization (OA31-078).

The inspection above applies to JSON Schema Draft 2020-12 and the OAS 3.1 dialect,
and to explicitly selected OAS 3.2 dialects dated
[2025-09-17](https://spec.openapis.org/oas/3.2/dialect/2025-09-17) or
[2026-02-26](https://spec.openapis.org/oas/3.2/dialect/2026-02-26)
([September vocabulary meta-schema](https://spec.openapis.org/oas/3.2/meta/2025-09-17),
[February vocabulary meta-schema](https://spec.openapis.org/oas/3.2/meta/2026-02-26)).
An explicit selection can come from either declaration. Another dialect can be used
where its semantics determine the facts this inspection needs, including reference
resolution and the meanings of the keywords inspected. Do not infer those meanings
from spelling alone or substitute the default for an explicit declaration.
An implementation that cannot interpret the effective dialect for a needed fact
refuses before sending (OA31-006). This does not establish a defect in the
description. A malformed declaration or a misplaced `$schema` makes
only the dependent form unusable (OA31-023).

So `anyOf: [{"type": "string", "pattern": "^password$"}, {"type": "null"}]`, FastAPI's login
form field, is `text/plain`, as `"type": ["string", "null"]` is, while `{}` and a schema
holding only `contentMediaType` admit every type and are `application/octet-stream`. OAS
§4.8.15.1.1's "absent" `type` is a schema that leaves the type open, as OAS §4.4.2 omits `type`
to describe raw binary; the losing reading looks only at a top-level `type` and decodes a
string that happens to be Base64. Other keywords, such as `enum`, `const` and `not`, narrow
nothing here. `format` affects only the media default OA31-078 names, consistent with its
use as a Schema Object annotation (OAS 3.1.0 §4.8.24, OAS 3.1.1 and 3.1.2 §4.8.24.3).

**OA31-080 [pin]** In the media branch an array member is one field or part per item, in order, each
with the media type OA31-078 gives it. A null member or item contributes nothing.

**OA31-081 [pin]** Fields and parts follow ascending order of member names' UTF-16 code units (RFC
8785 §3.2.3), a member's own fields or parts in their order.
`application/x-www-form-urlencoded` content is `name=value` pairs joined by `&`, and its
Encoding `headers` do not apply. A style-branch member's pairs are encoded as in a query
(OA31-064, OA31-066). A media-branch member's name and value, like a `content` parameter's
name and value in a query (OA31-063), take the URL Standard's
`application/x-www-form-urlencoded` serializer (§5.2): a space as `+`, ASCII alphanumerics,
`*`, `-`, `.` and `_` as themselves, and every other octet as `%` and two uppercase
hexadecimal digits. A line break in such a text value, CR LF or a CR or LF alone, is first
made CR LF and so sent as `%0D%0A` (RFC 1866 §8.2.1, through OAS Appendix E.4). OAS
§4.8.12.4 notes that RFC 1866's algorithm escapes a space as `+`, and its examples use `+`
outside RFC 6570 expansion; Appendix E gives content-based serialization to RFC 1866, which
escapes names and values alike and whose percent-encoding the URL Standard supersedes. The
losing reading sends `%20`, as style-based values do.

**OA31-082 [pin]** Each `multipart/form-data` part carries `Content-Disposition: form-data;
name="<name>"`, with `filename="<file name>"` when OA31-136 gives one. Without one, a part whose
media type falls in the content table's last row carries `filename="blob"`, as the WHATWG
XMLHttpRequest FormData convention names unnamed binary entries (RFC 7578 §4.2: file content
SHOULD carry a filename). A media-branch part carries
`Content-Type: <media>`; a style-branch part carries none, which RFC 7578 §4.4 reads as
`text/plain`. The boundary is the implementation's choice and occurs in no part (RFC 7578
§4.1). A part name that is not ASCII, or holds `"`, `\`, or a control character, cannot be
sent. A supplied `multipart/form-data` body that yields no part cannot be sent, even when the
request body is required, because RFC 7578 §4 follows RFC 2046 §5.1, which requires at least
one part, and the close delimiter alone supplies no part with the disposition and name
required by RFC 7578 §4.2.

A file name is written as given between the quotation marks, its characters as UTF-8 (RFC 7578
§4.2, §5.1.2). The kind escapes nothing in it. OAS Appendix C expects users "to provide names
and data with any escaping necessary for conformance with RFC7578 already applied", and
Appendix E.3 says that percent-encoding "is not automatically applied". The field's value is a
quoted string (RFC 2045 §5.1), in which `"` and `\` stand for themselves only after a `\`. So a
name can hold them only as `\"` and `\\`, and one that holds either any other way, or a control
character, cannot be sent. The losing readings escape the name for the caller, as `\"` or as
browsers' `%22`, which changes a name already escaped, or send `filename*`, which RFC 7578 §4.2
forbids.

**OA31-136 [convention]** `filename` in the native request names files in a
`multipart/form-data` body. OAS has no field for a file's name, and a server can depend on it,
as when it reads the file's type from the extension. `filename` is an object keyed by form
member name. The value is a string for a member that gives one part, and an array with one
string or `null` per item for an array member. An absent or `null` name gives none. A
media-branch part can take a name whatever its media type. A style-branch part is a serialized
form value and takes none.

A name cannot be sent when the request media type is not `multipart/form-data`, when `body`
gives no part for it, when its part is of the style branch, or in an array whose length differs
from the member's. For example, `{"filename": {"file": "name"}, "body": "*"}` with the input
`{"file": "AAE=", "name": "usage.csv"}` sends the part `file` with `filename="usage.csv"`
(Q488). A name fixed by a constant slot is given on every call, so a constant name for an
optional file needs a string `input`.

**OA31-083 [pin]** In `multipart/form-data`, an Encoding `headers` entry other than
`Content-Type` is not sent, unless its value follows from OA31-084. The part goes without the
header even when the description requires it. RFC 7578 §4.8 allows a form part no fields but
`Content-Disposition`, `Content-Type` and, in limited cases, `Content-Transfer-Encoding`.
Others "MUST NOT be included and MUST be ignored". OAS §4.8.15.1 lets a description declare
one, and §4.8.15.3 points to that restriction. A required transfer header that settles no
coding is left out too, since RFC 7578 §4.7 says that senders "SHOULD NOT generate" one. The
losing readings send a header that the receiver is told to ignore, or refuse a body that any
other client can send. A transfer header whose declaration conflicts with the declared coding
makes the request body unusable (OA31-084).

**OA31-084 [pin]** OAS §4.8.15.3 equates a multipart field's `contentEncoding` with a
`Content-Transfer-Encoding` part header carrying that coding. If its header schema requires one coding,
the field declares that coding even when the header is optional. Apply it as
`contentEncoding`, including for the default media type. Read a schema coding under
OA31-079 from the member's property schema or, for an array value, its item schema, in
either branch. For a non-identity coding, send the supplied encoded string as its own
text with that header once, using the declared coding as written. Base64 text stays
Base64 text. The declared coding warrants the exception to RFC 7578 §4.7.
The coding must be a token suitable for that header. No binding data overrides it.
Incompatible coding declarations make the part unusable. For example, `AP8=` with
`contentEncoding: base64` sends the four ASCII characters `AP8=` in a part with
`Content-Transfer-Encoding: base64`.

The identity codings `7bit`, `8bit` and `binary` (RFC 2045 §6.1, §6.2, compared
ignoring ASCII case) take canonical Base64 input and send its decoded octets as one
octet part with the member's name and no transfer header. OA31-082 governs part
headers and the filename.

**OA31-085 [pin]** `application/x-www-form-urlencoded` is a text format, which carries binary
as encoded text (OAS §4.4.2, §4.8.15.2.2). In it, a media-branch member or item whose schema,
taken as OA31-084 takes it, declares `contentEncoding` is sent as its own text, in place of
OA31-078's media type, after any choice OA31-078 requires: OAS
§4.8.15.2.2's example sends a `base64url` member under `contentType: image/png, image/jpeg` as
that text. A member or item whose media type falls in the content table's last row is sent as
its Base64 text, the canonical Base64 string that row admits, not as the octets it encodes. The
losing reading decodes it and percent-encodes the octets, which a form reader decoding UTF-8
does not recover.

This multipart request body declares two arrays under the style branch, one of them
exploded:

```json
{
  "schema": {
    "type": "object",
    "properties": {
      "tags": {"type": "array", "items": {"type": "string"}},
      "ids": {"type": "array", "items": {"type": "string"}},
      "meta": {"type": "object"},
      "file": {}
    }
  },
  "encoding": {
    "tags": {"style": "form", "explode": false},
    "ids": {"style": "form", "explode": true}
  }
}
```

The body `{"tags": ["a", "b"], "ids": ["1", "2"], "meta": {"n": 1}, "file": "AAE="}` is
sent with the parts in name order:

```http
Content-Type: multipart/form-data; boundary=B

--B
Content-Disposition: form-data; name="file"; filename="blob"
Content-Type: application/octet-stream

<the octets 00 01>
--B
Content-Disposition: form-data; name="ids"

1
--B
Content-Disposition: form-data; name="ids"

2
--B
Content-Disposition: form-data; name="meta"
Content-Type: application/json

{"n":1}
--B
Content-Disposition: form-data; name="tags"

a,b
--B--
```

Corpus vector Q242; Q072 shows form-urlencoded content.

### 9.5 Servers and the destination

**OA31-086 [incorporated]** The effective servers are the Operation Object's `servers`, else the
Path Item's, else the entry document's, and an absent or empty entry-document list is one
server at `/` (OAS §4.8.1.1, §4.8.9.1, §4.8.10.1, §4.3.3).

**OA31-087 [pin]** An Operation or Path Item `servers` that is absent or empty defers to the next
level; OAS gives the `/` default at the root alone.

**OA31-088 [configuration point]** Context `server` (§11.1) elects an effective server and its
variable values, or replaces the effective servers with the supplied `baseUrl`. With
one effective server and no `server` in context, that server is elected with its
variables' defaults. §11.4 says when `server` is required.

**OA31-089 [pin]** A variable `{name}` takes the value context supplies, inserted as written, else
its `default`. OAS §4.8.6.1 says the default "SHALL be sent if an alternate value is not
supplied". A supplied value outside a declared `enum`, a variable context names that the
elected server lacks, and a variable without a Server Variable Object make the request one
that cannot be sent. So do values that, before the URL is resolved or parsed, leave a path
segment formed with a variable as `.` or `..`, its dots literal or percent-encoded, or turn
the URL template's single leading slash into two, which would name another host (RFC 3986
§4.2). An empty value is otherwise allowed. A `server.url` matching several effective servers
elects them as one when their `variables` are equal JSON values, an absent map counting as
empty, and none otherwise; one matching no effective server elects none.

**OA31-090 [pin]** A relative server URL resolves against the base of the document holding its
Server Object (OAS §4.8.5.1; RFC 3986 §5.2); with no base, or resolving to a URL whose
scheme is not `http` or `https`, it needs `server.baseUrl` (§11.4). A Server Object whose
URL, with its defaults substituted, holds a query or fragment is unusable (OAS §4.8.5.1),
and a supplied value that introduces one cannot be sent.

**OA31-091 [pin]** OAS §4.8.8.1 appends the path to the server URL without relative
resolution. Build the target URL as follows.

1. Take the elected server URL after substitution and resolution, or the supplied
   `baseUrl`, less one trailing `/`.
2. Keep the exact key for lookup. Split off its fragment and then its query at delimiters
   outside template expressions, before expanding them. Append only the expanded path component.
3. Start the query with the key's pairs in order. A literal pair whose decoded name
   is a declared query parameter supplies that parameter, including a required one,
   and a query API key of that name (OA31-098). It takes no input slot or native
   request member.
   If a pair's decoded name is the name of its `in: query` expression, place
   that parameter's serialized pairs there. Otherwise expand the expression
   in place, for both `in: path` and `in: query`. Keep the surrounding text
   and percent-encode everything in the expansion outside the unreserved set,
   even with `allowReserved`. OA31-068's empty and dot tests apply only in the
   path. Omit the pair when no expression in it has a value. A pair where only some
   have one cannot be sent. Append only parameters not already placed, in OA31-069
   order.
4. Percent-encode as UTF-8 octets each literal character RFC 3986 §3.3 (path)
   or §3.4 (query) does not allow there, a `%` that starts no escape, and an
   apostrophe in the query. Keep valid percent-escapes and path apostrophes.
   Read the result with the URL Standard's parser (§4.4). Its serialization (§4.5) is the
   target URL. Any further change to the path or query cannot be sent.

For `/files/{id}#add_shared_link` the request for `id=7` has path `/files/7`. For
`/rest?view=fileinfo&file={file}` with path parameter `file` equal to `a&b`, the
request target is `/rest?view=fileinfo&file=a%26b` at a root server.

**OA31-092 [pin]** A key with a templated path component cannot be sent if its expanded path
equals that of a key with a concrete path component at the same server whose Path
Item Object declares the same method. OAS §4.8.8.1 matches concrete paths first, so
the request would call that other operation.

**OA31-093 [pin]** A target URL cannot be sent when the parser rejects it, when its scheme is not
`http` or `https`, when it holds userinfo (RFC 3986 §3.2.1), or when its serialization is
not an RFC 3986 URI. The destination origin is the origin (URL Standard §4.7) of the
invocation's first target URL.

**OA31-094 [pin]** For a source with `location` alone, the first request may go only to the origin
of `location` as written in the source data, not of its base after redirects (§5.3),
unless context names the destination: `server.baseUrl`, or a `server.url` whose template
fixes an absolute origin by its literal text and variables `server.variables` supplies.
Such a document can change after the binding was written. A server it then names elsewhere
is a destination nobody has declared to the caller.
An origin a relative server takes from a retrieval or reference base is named only by
`server.baseUrl`.

**OA31-095 [pin]** A server declared in a resource obtained by reference is live input too, whether
the entry document is embedded or retrieved: it may be the destination only when its
origin is the origin of `location` as written, or context names it as above. Embedded
documents' own servers apply as written. Redirects are §9.8's for every source.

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
request cannot be sent. Corpus vectors Q240 and Q241.

### 9.6 Security

**OA31-096 [incorporated]** The effective security is the Operation Object's `security` when
present, an empty list included, else the entry document's (OAS §4.3.3). Each Security
Requirement Object is an alternative: "only one of the entries in the list needs to be
satisfied", all schemes of that entry must be, and `{}` is anonymous access (OAS
§4.8.10.1, §4.8.30).

**OA31-097 [pin]** All schemes of the elected alternative apply. Only their credentials are
sent. Alternatives with the same set of scheme names are one election for sending, since scopes
do not change credential placement. The scopes one credential needs for a group are the union
of those that one Security Requirement Object lists for the group's `oauth2` and
`openIdConnect` schemes, never the roles it lists for other schemes. An absent or empty
effective security has one alternative, the anonymous one.

**OA31-098 [pin]** OAS §4.8.30 requires every scheme in one alternative to be
satisfied. Schemes in that alternative that place the same credential form in the
same field are one group: bearer (HTTP bearer, OAuth 2 or OpenID Connect), basic,
or an API key with the same location and name. Header names compare ignoring ASCII
case. A credential under any name of the group satisfies it. Send its field once.
If values held for a group of the elected alternative differ, the request cannot
be sent. A report of the conflict never shows the values.

An effective parameter with the location and name of an API key of the effective
security is the same field, and the description lets either supply it:

- A value the native request gives that parameter, wherever the Paths key places it
  (OA31-091), or a literal pair of that name in the Paths key, supplies the key's group.
  It is sent as the parameter, whatever alternative is elected, and a credential held for
  the group is neither compared nor sent.
- A parameter whose value is absent or undefined takes the credential of the elected
  alternative as its value, when that alternative needs the key. The request is then the one
  the same value in the native request would make: its place, serialization and checks
  are the parameter's, not OA31-101's.
- It takes no other credential, also when it is required and context holds one for the same
  field under a scheme that only another alternative names.

An alternative *covers the parameters* when it needs the key of every such parameter that is
required, is absent or undefined in the native request, and is not supplied by the Paths key.
When there is no such parameter, every alternative covers them, the anonymous one included.
Under an elected alternative that does not cover them, at least one such parameter stays
without a value, and the request cannot be sent (OA31-055). That a parameter is required shows
that a value is needed, and not which login is meant. The losing reading fills the parameter
with any credential held for its field, and so sends a login that was not elected.

Two values supply nothing for the group: one given to another parameter, even if it emits
the key's name, and an exploded `form` object given to this parameter that has no defined
member of the key's name. Their pairs are sent, and so is a key the elected alternative
needs. An object whose style writes bracketed names after the key's name supplies it.

An alternative is unusable when:

- a name in it resolves to no security scheme (§5.4);
- it names an `http` scheme whose `scheme`, compared ignoring case, is neither `basic` nor
  `bearer` (OAS §4.8.27.1);
- it names `mutualTLS` and the destination origin is `http`, or the host holds no client
  certificate for that origin;
- it needs a bearer token at a destination, or over a route, the transport rule below
  excludes;
- an API key's name is not a token, or a header API key's name is forbidden by
  OA31-108, names a field the kind owns, or is `Content-Encoding`, `Content-Language` or
  `Content-Location`, which a method change removes (OA31-114);
- two of its schemes would place different credential forms in the same field;
- one of its query API keys has the decoded name of a literal pair in the Paths key that
  supplies no parameter (OA31-091).

**OA31-100 [configuration point]** The alternative is elected at the destination origin in this
order. Steps 2 to 4 elect only an alternative that covers the parameters (OA31-098):

1. Context `security` elects the usable alternative whose scheme set it names, `[]` the
   anonymous one, also when that alternative does not cover the parameters;
   naming none, it elects nothing and step 5 applies.
2. Otherwise, of the usable alternatives that need credentials and no `mutualTLS`, the
   first whose every group a parameter supplies (OA31-098). Electing it adds nothing to the
   request.
3. Otherwise, an alternative that needs credentials and no `mutualTLS` is satisfied when
   each of its groups is supplied by a parameter or has a credential under the destination
   origin (§11.2). A satisfied alternative is elected when it is the only usable one that
   needs credentials, a client certificate counted as one.
4. Otherwise, the anonymous alternative, if it exists and nothing is configured for any
   alternative that needs credentials.
5. Otherwise context is required when some usable alternative covers the parameters (§11.4),
   and the invocation is refused when none does.

Passing over an alternative that does not cover the parameters elects no other: step 3 still
counts every usable one. So a required API key parameter without a value never leads to an
anonymous request, and context is required where a login can supply the value. When usable
alternatives exist and none covers the parameters, no credential and no other election supplies
what is missing, only the input can, and the request cannot be sent.

For step 4, something is configured for an alternative, usable or not, when at least one of
these holds:

- a parameter supplies one of its groups (OA31-098);
- context holds a value under the destination origin for one of the schemes it names (§11.2);
- it names `mutualTLS`, and the host holds a client certificate for the destination origin.

So step 4 elects nothing when only some of an alternative's groups are supplied, nor when a
credential is held for an alternative that is unusable. Step 5 then applies. A value under
another origin, or under a name that no alternative lists, counts for nothing: one origin's
entry can serve other operations. The losing reading goes on anonymously, and a call that was
meant to be logged in then runs without its login and does not show it.

A held client certificate elects nothing by itself, also where its alternative is the only one
that needs credentials. The host holds the certificate for its own purposes and not in context
(OA31-103), so holding it shows no intent to use it here. Only context `security` does
(OA31-101).

Steps 2 to 4 elect nothing while an alternative of the effective security names a scheme whose
reference leads to a document that cannot be obtained (OA31-014), and only documents that
cannot be obtained make that alternative unusable (OA31-098). The missing document says nothing
against the other alternatives, so they stay usable and context can name one (OAS §4.8.10.1).
But it may describe the login that is meant, so the kind does not settle the
choice by leaving that login out. The losing readings refuse the call, or elect the one
alternative that is left. A scheme whose document was obtained and is defective only disables
its alternatives (OA31-023).

OAS requires that one alternative be satisfied and does not say which (OAS §4.8.10.1).
Alternatives that need different credentials can act as different identities or with
different authority, so holding the credential of one of several does not show the intent to use
it, and neither does a required parameter that it could fill. Context `security` names the
alternative and so leaves no doubt. It can be given in advance, and an invocation that has it
needs nothing more for the election. The losing reading elects the
only alternative whose credentials are held.

**OA31-101 [pin]** A credential takes its scheme's form and placement:

| Scheme | Credential | Placement |
| --- | --- | --- |
| `apiKey` | A string | At the declared `name` in the declared location (OAS §4.8.27.1): in a header or cookie unchanged when it is a valid field value or cookie-octets, and otherwise it cannot be sent; in the query as a pair encoded as query values are (OA31-064) |
| `http` `bearer`, `oauth2`, `openIdConnect` | A string: the access token | `Authorization: Bearer <token>` (RFC 6750 §2.1). A token that is not a `b64token` cannot be sent |
| `http` `basic` | `{"username": <string>, "password": <string>}` | Each normalized to Unicode Normalization Form C, joined as `username:password`, encoded as UTF-8, then Base64: `Authorization: Basic <value>` (RFC 7617 §2). RFC 7617 leaves the encoding undefined; the pin takes the one its `charset="UTF-8"` asks for (§2.1). A username holding `:`, or either holding a control character, cannot be sent |
| `mutualTLS` | None: a value under its name cannot be sent | A client certificate the host presents for the destination origin. Only an explicit `security` election satisfies it |

**OA31-102 [pin]** RFC 6750 §5.3 requires TLS "or equivalent transport security" for a bearer
token. A bearer token goes only to an `https` origin or a loopback host: `localhost`, an
IPv4 address in `127.0.0.0/8` or `::1`. Loopback traffic does not leave the host, and W3C
Secure Contexts counts these origins potentially trustworthy; the losing reading, TLS
alone, refuses them. To a loopback host over `http` it goes only on a connection made directly
to a loopback address, with no proxy carrying the request, since only then does the token stay
on the host; when the route is not known to be such, the alternative is unusable for the
request. Whether a proxy is used stays the host's choice (OA31-112).

**OA31-103 [pin]** No credential the host holds outside context is used, for a request or a
retrieval: no stored cookie, no cached authentication, and no client certificate except
for an elected `mutualTLS` alternative at the destination origin.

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

Two of them need credentials. With a credential for either or both under the destination
origin, context must elect one, say `["bearer"]`, and only the token is sent. With neither,
the anonymous alternative is elected; a 401 to it then requires context (§10.4). Were
`bearer` not declared, a credential for `apiKey` would elect that alternative by itself. Were
there one alternative that needs both, `{"bearer": [], "apiKey": []}`, beside `{}`, a credential
for only one of them would require context: the other credential, or an election such as `[]`.

### 9.7 Fields

**OA31-104 [pin]** The kind owns `Accept`, `Accept-Encoding`, `Content-Type` and
`Content-Length`. A value supplied for a header parameter named `Accept-Encoding` or
`Content-Length` cannot be sent. The first operation request's own field supplies a required
one, `Content-Length` as `0` without content, although RFC 9110 §8.6 advises against that in
some requests. OA31-114 and OA31-115 govern redirects. A value supplied for a header parameter
named `Content-Encoding` is sent as supplied. The kind leaves the content as it is when there is
none, when it is empty, or when the binding supplied its octets (the last row of OA31-073). For
any other content the value decides, ignoring ASCII case: `identity` leaves it as it is, `gzip`
applies that coding (RFC 9110 §8.4.1.3) to the complete content after it is serialized (OAS
§4.4.2), and another value cannot be sent. The kind applies no other content coding.

**OA31-105 [pin]** Resolve the target's Response Object references. Without `responseMedia`,
`Accept` lists the media ranges of all its Response Objects, all codes and `default`.
With `responseMedia`, list that type and the media ranges of the Response Objects for
statuses an array `failure` matches (OA31-046). An absent or string `failure` names no
response keys. For each status the exact code takes precedence over its range, then
`default` applies if neither is declared (OAS §4.8.16.1, §4.8.16.2).

A content key of at least one Response Object for a status from 200 to 299 must match a
supplied `responseMedia`. This includes a `2XX` or `default` response when it covers such a
status. A key matches when it covers the type and subtype of `responseMedia` under OA31-033
and each parameter named by both has an equal value under OA31-034 and OA31-035. With no
match, the binding is unusable. Request `media` describes the content sent, while
`responseMedia` is a range in `Accept` (RFC 9110 §12.5.1) that constrains only the
parameters it names.

Join the distinct ranges by `, ` without weights. When none is
declared, `Accept` is omitted or is `*/*`: both accept any media type (RFC 9110 §12.5.1),
and HTTP stacks such as the Fetch Standard's add `*/*` to a request that has none. Each
range is written one way: lowercase type, subtype and parameter names, a lowercase `charset`
value, parameters in ascending order of name, each after `; `, and a value quoted, with `"`
and `\` escaped, only when a token cannot hold it. Ranges written alike are one; they go in
ascending order of that writing. A key that is not a media range contributes nothing.
A range carrying `q` makes the target unusable. If the exact 2xx and `2XX`
responses declare content keys and none is a media range, omit `Accept` or send
`*/*`, whatever `default` and the error responses declare. Read the reply by its
own `Content-Type` (OA31-118 to OA31-121).

**OA31-106 [pin]** `Accept-Encoding` names only the content codings the implementation removes, or
`identity`. Without it, RFC 9110 §12.5.3 makes "any content coding" acceptable.

**OA31-107 [pin]** Neither the kind nor the host adds a representation-selecting or conditional
field of its own, such as `Accept-Language`, an `If-` field, `Range` or `Prefer`, nor a
`Referer`, nor any field taken from an earlier request or response except as §9.8 repeats
it. The only cookies are those OA31-072 places; `Set-Cookie` never affects a later request.

**OA31-108 [pin]** These header names cannot be sent as a header parameter; a required parameter
with one makes the target unusable, and a value supplied for an optional one cannot be
sent:

| Header names | Why |
| --- | --- |
| `Connection`, `Keep-Alive`, `Proxy-Connection` | Connection-specific fields (RFC 9110 §7.6.1) |
| `Host` | The target URL decides it (RFC 9110 §7.2) |
| `Transfer-Encoding`, `TE`, `Trailer`, `Upgrade`, `Expect` | Message framing and protocol negotiation |
| Every name beginning `Proxy-` | Proxy fields belong to the host's proxy configuration |

**OA31-109 [pin]** A `TRACE` request carrying content, a credential, a cookie, a parameter
that is also an API key or any header parameter cannot be sent: RFC 9110 §9.3.8 forbids
content and fields holding sensitive data, and nothing tells which header parameters
hold such data.

**OA31-110 [incorporated]** Every `https` request, retrievals included, verifies the server's
identity (RFC 9110 §4.3.4).

**OA31-111 [pin]** A declared `User-Agent` header parameter, or a header API key named
`User-Agent`, is sent as supplied.

**OA31-112 [convention]** The rest is host policy, no part of a binding's meaning: other
`User-Agent` text, timeouts, size and depth bounds, address-range and resolved-address
checks at every hop, trust anchors, proxies, HTTP version and connection reuse. OA31-117 says
how an invocation ends when a response passes a size or depth bound.

### 9.8 Redirects

**OA31-113 [pin]** Each request of a redirect chain is the one this table and the next two rules
determine. A final 3xx is followed or not as the table says, by the first row that applies;
the method rules are the Fetch Standard's, which RFC 9110 §15.4 describes as where practice
converged:

| Response | Outcome |
| --- | --- |
| A 3xx other than 301, 302, 303, 307 and 308; no `Location` field; several `Location` field lines | Not followed: the final response (§10) |
| A `Location` that is not a URI-reference, or resolves to a URL that cannot be sent (OA31-093) | Not followed: the final response |
| A redirect from `https` to `http` | Not followed: the final response |
| A `Location` at an origin other than the destination origin whose query repeats a query API key of the effective security that an earlier request carried | Not followed: the final response |
| A 21st redirect, or one past a lower ceiling the implementation keeps | Exchange failure |
| A next request the host's destination policy refuses | Exchange failure |
| 301 or 302 after `POST` | Followed as `GET` |
| 303 after any method but `GET` or `HEAD` | Followed as `GET` |
| Any other 301, 302, 303, 307 or 308 | Followed with the same method |

The row on a repeated key protects a credential from leaving its origin. The caller supplied
the key for the destination origin alone, and RFC 9110 §15.4 permits following a redirect
without requiring it. The key is one that context or the native request supplied. One that a
literal pair of the Paths key writes is no caller's credential. A query repeats the key when it
holds a pair that carried it, names and values compared after percent-decoding, with a `+` read
as itself or as a space. A key repeated under another name or in the path is not
recognized, and that redirect is followed (corpus vector Q136). The losing reading follows
every `Location` as written, as the Fetch Standard does. The pin's cost is that a service
moved to another host, whose redirect repeats the whole query, ends in its 3xx status.

**OA31-114 [pin]** `Location` resolves against the target URL of the request it answers (RFC 3986
§5.2); without its fragment, the result is the next target URL, to which the kind adds no
query pair. Each followed redirect is a new request, even to the same target URL. When the
method changes, content is dropped and `Content-Encoding`, `Content-Language`,
`Content-Location`, `Content-Type` and `Content-Length` are not sent, whatever supplies
them; this removal precedes the repetition and placement below.

**OA31-115 [pin]** A credential is placed again on a redirect only while every request of the
invocation has gone to the destination origin: header and cookie credentials and the `Cookie`
field are placed again, and a query API key is not re-added. Once any request has gone to
another origin, no later request carries a credential or `Cookie`, even one back at the
destination origin. Header parameters other than `Content-Encoding` follow the same rule:
repeated while every request has gone to the destination origin, and carried by no later request
once one has gone to another origin, since nothing tells which of them hold a credential and RFC
9110 §15.4 asks to consider removing fields the calling context added where there are security
implications. `Accept`, content the method keeps and a supplied `Content-Encoding` are repeated.
This rule governs what the implementation places. A query pair the `Location` itself holds is
part of the next target URL (OA31-114), and OA31-113 decides whether that redirect is followed.

RFC 9110 §15.4 names `Authorization` and `Cookie` among the fields to "consider removing"; this
is the Fetch Standard's rule carried to every credential and to every header parameter, as Go's
fix for CVE-2024-45336 keeps stripped credentials stripped. The losing reading repeats header
parameters as the Fetch Standard does, where a browser sends them to a new origin only with
that origin's consent (CORS), a check a client of this kind lacks. Corpus vector Q135 shows a
cross-origin 307.

### 9.9 Request equality

**OA31-116 [convention]** This document determines each request up to this equality, so requests
equal under it are the same request:

- their methods are equal;
- their target URLs are equal, percent-encoded triples compared ignoring hexadecimal
  case;
- their header fields are equal as a multiset of name, compared ignoring case, and value,
  compared exactly, leaving out `Accept-Encoding`, `Host`, `Connection`, `Content-Length`,
  `Transfer-Encoding`, `TE`, and `User-Agent` unless a parameter or credential supplies it;
  on the first operation request, a required `Accept-Encoding` is present, and a required
  `Content-Length` gives the content's length (OA31-104);
  an `Accept` of `*/*` compares as no `Accept` (OA31-105); a `multipart/form-data`
  `Content-Type` compares without its `boundary`;
- their contents are equal: JSON content as the same JSON value, member order and
  whitespace free and numbers by exact value; `multipart/form-data` as the same parts in
  order, whatever the boundary; anything else octet for octet. Content the kind encoded with
  `gzip` compares decoded.

## 10. Responses

### 10.1 Precedence

**OA31-117 [convention]** A response is decided by the first of these that applies:

1. An exchange that does not complete is an exchange failure: a transport failure,
   truncation, a redirect failure of §9.8, or a `101 (Switching Protocols)`, which a server
   may send only to a request asking to upgrade (RFC 9110 §7.8), as none of this kind does
   (OA31-108). Under OA31-137, a failure in the content before the cut comes first (OA31-141).
   With `responseRecords`, a mismatch with `responseMedia` (item 6) comes first too, since it is
   decided before any item (S154).
2. A 401 under §10.4 requires context.
3. A 407 completes with `openbindings.openapi.status`: it comes from a proxy, not the API.
4. A final non-2xx with no `failure`, or that an array `failure` does not list, completes
   with `openbindings.openapi.status`, its content read for no value.
5. Under a string `failure`, a final non-2xx's content is read (§10.2), content that
   cannot be read presenting `$` undefined, and `failure` applies (§8.4).
6. Otherwise, for a 2xx or a status an array `failure` lists, content is read, content
   that cannot be read completing with `openbindings.openapi.response`, and `output` or
   `failure` applies (§8.4). If a final 2xx has content (OA31-119) and the binding names
   `responseMedia`, the received media type must have the same type and subtype and carry
   each parameter of `responseMedia` with an equal value (OA31-007, OA31-034, OA31-035), apart
   from the `charset` of a JSON type (OA31-121). With no `Content-Type`, use
   `application/octet-stream` (OA31-121). A mismatch completes with
   `openbindings.openapi.response` before `output` applies.

A `charset` on a JSON type carries no information. RFC 8259 §11 defines none for
`application/json` and says that adding one "really has no effect on compliant recipients", and
§8.1 requires UTF-8 for any JSON text exchanged between systems, under a `+json` type too. RFC
9110 §8.3.1 leaves it to a type's definition whether the presence of a parameter matters. So
`responseMedia` `application/json; charset=utf-8` admits a response labelled
`application/json`, or labelled with another `charset`, and OA31-121 reads either as UTF-8 or
not at all. The losing reading refuses a good answer from a server that leaves out a label its
description wrote.

An implementation can stop taking in content at a size it bounds, counted before or after
content codings are removed (OA31-112). Where item 5 or 6 reads that content, it has no
complete final response, and the outcome is an exchange failure (OA31-141 for records and
events). Items 2 to 4 and a redirect that is followed read no content, so the bound changes
nothing there: an unmapped 503 of any size completes with `openbindings.openapi.status`.
Content taken in whole that passes another bound, such as nesting depth or a number of values,
cannot be read.

A response that only the connection's close delimits counts as complete (RFC 9112 §8), so a cut
in it is truncation only when the connection reports an error.

**OA31-118 [convention]** The received response decides: declarations never change how it is read.

### 10.2 Reading content

**OA31-119 [pin]** A 204, a 304 and a response to `HEAD` have no content and give
no body value. An empty 205 also gives no body value. Content on a 205 cannot
be read (RFC 9110 §15.3.6). For other responses, remove any content codings
(OA31-120). Zero decoded octets without a `Content-Type` give no body value.
With a `Content-Type`, apply OA31-121 even to zero decoded octets. Thus an
empty `text/plain` or `application/octet-stream` representation gives the
empty string, while an empty `application/json` representation cannot be read.
The output mapping in §8.4 determines what crosses the caller-facing boundary.

**OA31-120 [pin]** Content codings named in `Content-Encoding` are removed in the reverse of the
order listed, since RFC 9110 §8.4 lists them in the order applied; content in a coding the
implementation cannot remove, or that does not decode, cannot be read.

**OA31-121 [pin]** Content, unless OA31-137 gives its items, becomes one value according to its
`Content-Type`:

| `Content-Type` | Value |
| --- | --- |
| JSON: `application/json`, `text/json` (§6.3), or a `+json` subtype (RFC 6839 §3.1) | Its JSON value. The octets must be well-formed UTF-8 (RFC 8259 §8.1), and a `charset` parameter is not read |
| Text: `text/*`, or any type with a `charset` parameter | A string. No `charset`, or `utf-8`, reads well-formed UTF-8, a leading byte order mark not part of the string; `us-ascii` reads octets below 0x80, so a byte order mark cannot be read. Nothing is substituted: octets that do not decode cannot be read. Any other `charset` cannot be read |
| Any other type, or no `Content-Type` | A string holding the octets in Base64 (RFC 4648 §4, padded) |
| Several `Content-Type` fields, or one that cannot be parsed | Cannot be read |

Text with no `charset` reads as UTF-8 by this document's own decoding rule; for
`text/plain`, RFC 2046 §4.1.2's US-ASCII default reads ASCII octets the same way, and
other text subtypes may name other defaults. No `Content-Type` reads as
`application/octet-stream`, as RFC 9110 §8.3 permits; content is never sniffed.

**OA31-122 [pin]** In JSON content a repeated member name counts its last occurrence (RFC 8259 §4
names the practice), a leading byte order mark is ignored (RFC 8259 §8.1), and invalid
JSON, or an escape denoting an unpaired surrogate, cannot be read. A number keeps its
exact value; an implementation that cannot hold it completes with
`openbindings.openapi.response`, the one permitted alternative.

### 10.3 The response view

**OA31-123 [pin]** `output` and a string `failure` see this view, and an `output` member map reads
`$headers` from it:

- `$`: the value §10.2 reads, the item under OA31-141, or undefined without content;
- `$status`: the final status code, an integer;
- `$headers`: an object of the final response's header fields, not trailers and not
  earlier responses of a redirect chain, keyed by lowercase name, repeated field lines
  joined with `, ` in the order received (RFC 9110 §5.3), each octet of a value being the
  character of the same number. `set-cookie`, `connection`, `keep-alive`,
  `transfer-encoding`, `te`, `trailer`, `upgrade`, `content-length`, `content-encoding`
  and every field `Connection` nominates are absent, since hosts differ in exposing them.

This binding maps a 404 to a value; the operation's output is `anyOf [Task, Problem]`:

```json
{
  "path": "/tasks/{taskId}",
  "method": "get",
  "input": {"path": {"taskId": "id"}, "query": {"fields": "fields"}},
  "failure": ["404"]
}
```

A 200 succeeds with the task; a 404 succeeds with its content's value, or with none
without content; a 404 with malformed JSON completes with `openbindings.openapi.response`;
a 503 completes with `openbindings.openapi.status`, its content read for no value; a
first-request 401 never reaches `failure` (§10.4). Corpus vectors S090, S094 and S091. The
string form also reshapes: `"failure": "$status = 404 ? {'found': false}"` maps every 404
to `{"found": false}`, readable or not, and leaves a 503 to `openbindings.openapi.status`
(S095, S030, S089). The output member map `{"body": "task", "header": {"etag": "etag"}}`
turns a 200 into `{"etag": ..., "task": ...}` (S084).

### 10.4 A 401

**OA31-124 [pin]** A 401, like a 403, is an ordinary non-2xx that `failure` may map, as a login
endpoint's 401 and a domain-level 403 are answers, except that a 401 requires context, and
never reaches `failure`, when both of these hold:

- the target's effective security has an alternative, usable at the destination origin,
  that covers the parameters, needs no `mutualTLS` and has a credential group that neither
  the native request nor the Paths key supplies (OA31-098); and
- the 401 answers the invocation's first request, with no redirect followed, and either
  its method is safe (RFC 9110 §9.2.1: `GET`, `HEAD`, `OPTIONS`, `TRACE`), so whatever was
  resent requested no effect, or the implementation can establish that no earlier
  transmission of it may have been processed: none was sent, or the protocol showed it
  unprocessed (OA31-039). For a method that is not safe, a host that may resend without
  reporting whether it did leaves this unestablished.

**OA31-125 [pin]** The context this requires describes only the security election and credentials
for the destination origin, and nothing from the response (no content, no
`WWW-Authenticate` parameters, no realm) or derived from a credential the request carried.
It calls for one credential per group, under any name of the group (OA31-130). It keeps
the server election and supersedes the security election, even an explicit
`security: []`. RFC 9110 §15.5.2 says such a request "has not been applied"; with no
redirect and no earlier transmission that requested or may have had an effect, a further
invocation cannot repeat one.

### 10.5 Records and events

OAS 3.1 has no model of content made of successive records or events, and no field says that
a client reads it one item at a time. A declared `schema` can describe one item or the whole
content, and descriptions do both. So the binding says which reading its operation has.

**OA31-137 [configuration point]** Binding data `responseRecords: true` reads a final 2xx one
item at a time when it has content (OA31-119) of one of these types, compared by type and
subtype alone, ignoring ASCII case:

| Received type | Item |
| --- | --- |
| `application/jsonl`, `application/x-ndjson` | The JSON value of each line (OA31-138) |
| `application/json-seq`, or a subtype ending in `+json-seq` | The JSON value of each text (OA31-138) |
| `text/event-stream` | An object for each event (OA31-139, OA31-140) |

Content of any other type, and every non-2xx, is read as it is without the member. A binding
that takes nothing but items also names `responseMedia`. Without the member, the content of
such a type is one value under OA31-121, given when it is complete. The losing reading gives
items to every binding, also where the description declares the content as one string.

**OA31-138 [pin]** Each record is one JSON text in UTF-8, read under OA31-122 but with no byte
order mark. The type decides where a record ends:

- For `application/jsonl` ([JSON Lines](https://jsonlines.org/)), at each LF, and at the end of
  complete content for a last line without one. A blank line cannot be read.
- For `application/x-ndjson` ([NDJSON](https://github.com/ndjson/ndjson-spec) 1.0.0 §3), at each
  LF or CR LF, which the last record needs too. A CR anywhere else makes the record malformed
  (§3.1). An empty line is ignored. NDJSON §3.2 lets a parser do so if it says so, and servers
  send empty lines to keep a quiet connection open. The losing reading ends such a response at
  its first pause.
- For the `json-seq` types, by the parser rules of
  [RFC 7464](https://www.rfc-editor.org/rfc/rfc7464) §2.1 and §2.4. One or more RS octets
  precede each text, which ends at the next RS or at the end of complete content. A number,
  `true`, `false` or `null` needs JSON whitespace after it. An RS with no text after it is
  incomplete.

Complete content is content whose exchange completes (OA31-117). Where content is cut off, a
record that has not ended gives no value: the JSON Lines octets `1`, LF, `2` give `1` alone,
since the server may have been writing `23` (S147).

A record that is malformed, or incomplete at the end of complete content, cannot be read. It is
never skipped, and no part of it is a value, so it ends the invocation (OA31-141). RFC 7464 §2.1
and §2.3 say that a parser should skip such a text and go on, and §2.1 lets an application stop
instead. This kind stops, for every type. The values alone would not show that one is missing,
and a caller would take those it got for all that were sent. The cost is that the good records
after a bad one are lost to the caller. The losing reading skips it.

**OA31-139 [incorporated]** `text/event-stream` content is parsed as the HTML Standard's
"Parsing an event stream" and "Interpreting an event stream" say. Its octets go through the
Encoding Standard's UTF-8 decode, which removes one leading byte order mark and replaces invalid
sequences with U+FFFD, whatever a `charset` parameter says. A line ends at CR LF, at LF, or at
a CR with no LF after it, also when it is the last octet. A blank line dispatches the lines
since the previous one, and lines not dispatched when the content ends give nothing.

**OA31-140 [pin]** Each dispatch with at least one `data` field gives an object with the members
its own lines supply:

| Member | Value |
| --- | --- |
| `data` | A string: the `data` values joined with LF, still a string when it is JSON text |
| `event` | A string: the last `event` value, when there is one |
| `id` | A string: the last `id` value that holds no U+0000, when there is one |
| `retry` | An exact integer: the last `retry` value of one or more ASCII digits, when there is one |

A dispatch without `data` gives nothing. The losing readings add what a browser's `EventSource`
keeps between events: the type `message` for an event that names none, and the last `id` for an
event that has none. An implementation that cannot hold an exact `retry` cannot read that event.

**OA31-143 [convention]** An `output` expression that reads an event object can call
`$json(text)`, which gives the JSON value that `text` reads as under OA31-122. It is a function
of the signature `<s-:x>`, supplied to JSONata as its `registerFunction` does. Text that is not
JSON fails the evaluation, and so ends the invocation (OA31-141). An argument with no value
gives no value, as with `$number`. JSON `null` is the value `null`. The value it gives behaves
as part of the input value does: its numbers are exact (OA31-050), and its arrays and the order
of its members are those it was read with (OA31-047). `data` stays a string, and nothing in the
description makes the kind read it as JSON or keeps an author from asking. The losing readings
are to read `data` as JSON where a `contentMediaType` declares it, which JSON Schema forbids by
default and OAS does not ask for, and to give no value for text that is not JSON, which would
hide a damaged event.

**OA31-141 [convention]** Under OA31-137, `output` applies to one response view per item, in
order (§8.4). The view's `$` is the item, and its `$status` and `$headers` are the response's.
Each view gives at most one output value: an `output` with an undefined result gives none for
that item, and later items still apply. Content with no items gives no view and no value. No
value holds two items, and none is reordered, repeated or withheld as a duplicate.

- **Timing.** An item is available once its record or event has ended. Its value is given
  without waiting for more content, where the transport delivers content as it arrives.
- **Completion.** Success follows the last value when the content is complete.
- **Late failure.** An item or content coding that cannot be read, or an `output` that fails,
  completes with `openbindings.openapi.response`. A transport failure or truncation is an
  exchange failure, and so is content past a size bound, one on a single item included. Values
  already given stand, and no value follows.
- **Cut-off content.** When the transport hands over the received part of a cut-off body, as it
  arrives, at the end or both, each item that ended in it is mapped, in order and once, up to
  the first failure. The first failure in content order decides the outcome. So a bad record
  before the cut completes with `openbindings.openapi.response`, whether the transport hands
  over the content in pieces or whole (S151). An item can fail this way only once it has ended.
  What the cut leaves unended gives neither a value nor a failure of its own (S153). If none
  fails, the invocation then completes as an exchange failure. A host that ends the exchange
  itself, at a deadline for example, may stop mapping there, and no item after that point gives
  a value. The kind requires no value for an item whose octets the transport withheld or
  rejected, and demands no delivery after cancellation or without downstream capacity.
- **Repeats.** Nothing after the final response begins makes the implementation send again.

**OA31-142 [limit]** An invocation reads one response. The kind does not reconnect when an event
stream ends, wait for a `retry` time, or send a `Last-Event-ID` of its own. `id` and `retry` are
values the caller can use in a new invocation, through a header parameter the operation
declares.

This binding data reads a chat completion as it is written. The API sends each chunk as JSON
text in an event's `data`, and ends with the event `[DONE]`:

```json
{
  "path": "/chat/completions",
  "method": "post",
  "responseMedia": "text/event-stream",
  "responseRecords": true,
  "output": "data != '[DONE]' ? $json(data)"
}
```

The events `data: {"text": "Hel"}`, `data: {"text": "lo"}` and `data: [DONE]` give the two
values `{"text": "Hel"}` and `{"text": "lo"}`, each when its event arrives (S125). An event
whose `data` is neither `[DONE]` nor JSON ends the invocation with
`openbindings.openapi.response`. `$json` reads text and never runs it. JSONata's own `$eval`
would run an expression the server sends.

## 11. Context

### 11.1 Members

**OA31-126 [convention]** Context under this kind has three members; others carry no meaning under
it:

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
| `server` | `{"url"?, "variables"?}`, or `{"baseUrl"}` | `url` names one effective server by its URL exactly as the document writes it; `variables` maps variable names to strings; `baseUrl` is an absolute `http` or `https` URL supplied in context, with no userinfo, query or fragment, replacing the effective servers (OA31-088) |
| `security` | An array of security scheme names, read as a set | The alternative to elect; `[]` is the anonymous one (OA31-100) |
| `credentials` | An object keyed by canonical origin (§11.3), each value an object keyed by security scheme name | Each value is a credential in its scheme's form (OA31-101). Any name of a group can hold its credential (OA31-098) |

**OA31-127 [convention]** A member this kind reads that is not in the table's form, or holds a string
with an unpaired surrogate, cannot be sent; nor can a credential under the destination
origin's entry, for a scheme the effective security names, that is not in its scheme's form. A
value for a scheme to which OA31-101 gives no form, such as Digest, or for a name that resolves
to no scheme, is not checked, but it counts in OA31-100 step 4. A mistyped credential is
refused rather than ignored, so an anonymous alternative never runs in its place.

### 11.2 Where credentials go

**OA31-128 [convention]** A credential is bound to a destination: it is read only from the entry
for the destination of the request it goes on, and placed only on requests to that
destination, redirects included (§9.8). No source or binding data can direct it
elsewhere. This is the kind's meaning, not an implementation's policy. This kind's
destination is the canonical origin, computed after server election, variable
substitution and resolution.

A kind with no remote destination, such as a local command line, would name what its
credentials are bound to instead, or read none.

### 11.3 Canonical origins

**OA31-129 [pin]** A canonical origin is the ASCII serialization of an origin (RFC 6454 §6.2) with
its host as the URL Standard's host parser produces and serializer writes it (§3.5,
§3.6): lowercase scheme and host, IDNA A-labels, a bracketed IPv6 address, and no port when
it is the scheme's default. `credentials` keys compare with it as exact strings.

### 11.4 When context is required

**OA31-130 [convention]** Context is required in exactly these cases, all before any request except
the last. The second column says what information is missing. A context that holds it lets the
invocation proceed, also when it was given in advance:

| Case | A context that proceeds holds |
| --- | --- |
| Several servers are effective and context names none, or its `server.url` elects none (OA31-089) | A `server.url` that elects one, or `server.baseUrl` |
| The effective server URL is relative, and has no base or resolves against its base to a URL whose scheme is not `http` or `https` | `server.baseUrl` |
| The live-document rule (OA31-094) applies | `server.baseUrl`, or a `server.url` naming the destination as OA31-094 requires |
| OA31-100 elects no alternative and some usable alternative covers the parameters (OA31-098) | An election: `security` naming one such alternative, or the credentials by which OA31-100 step 3 elects one. Unless that is the anonymous one, also a credential under any name of each of its credential groups under the destination origin |
| The elected alternative covers the parameters and lacks a credential | A credential under any name of each missing group under the destination origin |
| A 401 under §10.4 | `security` naming one alternative that meets OA31-124's first condition, and one credential per group under the destination origin |

In every case a group that the native request or the Paths key supplies needs no
credential (OA31-098). Where the elected alternative does not cover the parameters, the request
cannot be sent, also when a credential is missing too, since no credential would supply the
parameter.

**OA31-131 [convention]** A context that proceeds keeps the choices already made, such as
`server`, except as §10.4 supersedes the security election.

## 12. Exclusions and limits

**OA31-132 [exclusion]** These are outside the accepted domain, each for the reason given. A
request that needs one is refused, and a response that needs one cannot be read:

| Excluded | Applied by | Reason |
| --- | --- | --- |
| Documents of OpenAPI lines other than 3.1, OpenAPI 2.0 included | OA31-002, OA31-012 | This kind accepts one edition line, and each other line has a kind of its own |
| Webhooks and callbacks as targets | OA31-025 | Protection against an undeclared destination. The API sends these requests (OAS §4.8.1.1, §4.8.18), and a call to one would go where the document declares no server of its own |
| `http` security schemes that no registered scheme defines and whose credential is computed from the request, such as AWS Signature Version 4's header form | OA31-098 | OAS §4.8.27.1 points to the registered schemes, none of which defines it, and no binding or context data given before the request could state the value |
| Signed requests OAS cannot declare, such as AWS Signature Version 4's query-string form | This row | The description does not say that a signature is needed, and no binding or context data given before the request could state it |
| Servers whose scheme is not `http` or `https` | OA31-093 | This kind sends HTTP requests, and no binding data could state another protocol's exchange |

These are outside it too, but PB-02 allows no reason to leave them out. An authority settles how
to carry each out, or binding data could state it. Each is admitted, or the project's policy
gives a reason for it, before this document is published:

- registered `http` security schemes whose credential is computed from the request or from a
  server's challenge, such as Digest, whose own specification settles the computation
  (OA31-098);
- `http` security schemes other than `basic` and `bearer` whose credential is one fixed value,
  which RFC 9110 §11.4 says how to send (OA31-098);
- requests with `multipart/*` content other than `multipart/form-data`, which binding data could
  give as finished content (OA31-073);
- text in a charset other than UTF-8 or US-ASCII, sent or received, which the media type names
  (OA31-074, OA31-121);
- multipart part names that OA31-082 cannot send, which RFC 7578 §5.1 covers.

**OA31-133 [limit]** These are admitted, with what is not covered:

- A description that declares no security scheme, or models authorization as a header
  parameter (which OAS ignores), carries no credentials; its 401 is an ordinary status.
- A 2xx selects the success path, as HTTP defines the class (RFC 9110 §15.3), but reading its
  content or `output` can still fail. An error an API reports in a 2xx body is a value, which
  `output` can shape.
- Media neither JSON nor text and without `charset` are Base64 strings. They
  keep every octet, and a string `output` can decode them.
- XML travels whole, as one string that holds the finished document. The kind does not apply the
  XML Object (OAS §4.8.26): a schema's `xml` and `properties` turn no member into an element or
  an attribute, and no element into a member, and an object cannot be sent as XML. The media type
  decides what the string holds, sent or received (OA31-073, OA31-121). Under a `text/*` XML type
  such as `text/xml`, or an XML type with a `charset` of `utf-8` or `us-ascii`, it is the XML
  text. Under any other XML type without a `charset`, plain `application/xml` included, it is the
  document's octets in Base64. So `<a/>` received as `application/xml` gives `PGEvPg==`, and
  received as `application/xml; charset=utf-8` gives `<a/>`. A binding whose
  `media` is `application/xml; charset=utf-8` sends text under a declared `application/xml`
  (OA31-033).
- A form property schema admitting every type (OA31-079) makes its member
  `application/octet-stream`, as OAS §4.8.15.1.1's table gives, so a plain string that is not
  canonical Base64 cannot be sent.
  One admitting several types follows the value's JSON type.
- A multipart part's media type is the one the description settles or `partMedia` chooses, the
  same for every call.
- A cookie parameter gives one pair, from a scalar or `content` (OA31-072).
- A request whose path another templated Paths key also matches goes as built; which
  operation the server applies is its own, as OAS §4.8.8.1 leaves such matches to tooling.
- Retrieval carries no credential (OA31-015), so a description behind authentication is
  embedded, or supplied under OA31-016.
- The kind does not paginate, retry a failure or follow `links`: the described call is one
  request.
- A response that never ends never completes. Its records or events are values only under
  `responseRecords` (OA31-141).

## 13. Security considerations (informative)

Treat documents, referenced resources, source and binding data, and responses as
hostile. Supplying context establishes neither ownership nor trust. A service can
obtain and supply a credential for its own upstream invocation without disclosing it
to its caller. The rules cited carry the force.

- **Origin binding is not authority.** A changed binding or document can use a credential held
  for its origin for another path or method (§11.2), and one context entry for an origin serves
  every scheme of that name. A matching name or origin alone does not show that a use is
  authorized.
- **Anonymous access.** Beside a declared anonymous alternative, a credential held only under
  another origin goes unused and the request goes anonymously. Context `security` that names the
  alternative rules that out.
- **Some values cross origins.** A cross-origin redirect withholds credentials, `Cookie` and
  header parameters but repeats content its method keeps (§9.8), and a server's `Location` can
  carry query values onward. A redirect whose query repeats a query API key at another origin
  is not followed, but a key repeated under another name or in the path is not recognized.
  A token declared as a query parameter or carried in content gets no origin binding.
- **Platform defaults** break these rules silently: automatic redirects, `Referer`, cookie
  jars, authentication caches, client certificates and retries beyond those §7 permits.
- **Bearer tokens need transport security** (§9.6). Over `http`, a token reaches a loopback
  host only on a direct connection to a loopback address, so a configured proxy, or a
  `localhost` that resolves elsewhere, makes the bearer alternative unusable rather than
  sending the token in clear. Basic credentials and API keys travel in clear over `http`.
- **A key can be an input.** Where a parameter is also an API key (OA31-098), a caller
  that supplies it as input puts a secret wherever the operation's input is kept or shown.
- **File names travel.** A name can disclose a local path or something about its owner. A caller
  gives only the name the recipient should see. Recipients are told not to trust one (RFC 7578
  §4.2).
- **Query API keys sit in URLs**, which logs keep; a document can move a key from a header
  to the query, and a server repeating a key in a `Location` discloses it. Diagnostics and
  logs hold no credential and no URL carrying one.
- **Retrieval is a read primitive** reaching anything the host can, internal addresses
  included (OpenBindings §9). Hosts apply destination policy at every hop after name resolution,
  choose which schemes they dereference (`file:` and `data:` read local resources), and
  keep retrieved content out of refusals, diagnostics and pull output. Many references can
  aim many requests at a third party.
- **Context chooses destinations.** `server.baseUrl` names any origin, and a server variable is
  inserted as written, subject to OA31-089: in `https://{tenant}.api.example`, the value
  `evil.test/x` names the host `evil.test`. A host passing on context it does not trust applies
  destination policy in its transport, or refuses such values before sending (OA31-006).
- **OAuth and OpenID Connect URLs** in a description are its claims; running a flow or
  fetching discovery from them invites phishing and forgery.
- **Rejected credentials.** Context required after a request that carried credentials
  means they were rejected. Resending them can lock accounts.
- **Outcomes are only as trustworthy as the binding**: `failure` can report a 500 as
  success. Response values, host diagnostics and pulled descriptions are the provider's
  words, shown as text and never followed as instructions.
- **Diagnostics repeat what the responder chose to send** (§14). Content can echo the
  request, a credential or a header parameter included, or expose a server's internals, so
  hosts redact diagnostics before logging them or passing them on. After a redirect to
  another origin the content is that origin's, and a 407's is a proxy's. `Retry-After` is a
  request, not an obligation: a host bounds any wait it accepts.
- **Endless responses.** Under `responseRecords`, a server decides how many values arrive and
  for how long. A host bounds the size of one item, and its caller cancels what it no longer
  wants.
- **Unbounded input.** Descriptions, YAML aliases, reference chains, responses and
  expressions can exhaust memory or time; OA31-052 lets an implementation stop any
  evaluation at its own bound.
- **Names and parsing.** Host-language names such as `__proto__` are ordinary names. Some
  servers split query pairs on `;`, which `allowReserved` passes, or decode `%2F` in
  paths. Look-alike hosts such as IDNA homographs are different origins (§11.3), best
  displayed as A-labels.

## 14. Realization through the project's interfaces (informative)

One realization through the project's interface drafts follows; the meaning above stands
for any other invocation surface.

**Targets offered.** A pull reads a source to list what it offers as operations and
bindings: here, the targets of §6.2. An operation with callbacks is offered, its callbacks
disclosed as not represented. For a target offered without an optional parameter under
OA31-023, pull leaves that parameter out of the input. Its notice gives the parameter's
name and location and cites OA31-023.
A member map that pull writes takes every member the operation it writes declares. An author can
keep a map that takes fewer (OA31-044). A tool may point out a declared member that no slot
takes, since the omission can matter. That is an observation about the binding. It is no failed
call and no condition of conformance.
The rest of pull's projection is the implementation's. A puller writing natural inputs
can gather a write operation's body with `"*"`.

Pull leaves a required `Accept-Encoding` or `Content-Length` out of the input and says the
request supplies it. For a parameter that is also an API key (OA31-098), pull offers an input
member that is not required and says that the credential of the elected alternative supplies it
when the caller does not. Where a required one can be left without a value by the election of
another alternative, pull says that the caller then supplies it. Diagnostics treat its value as
a credential whichever supplied it.

Pull says when it reads a parameter's media range as `text/plain`, that a header parameter
named `Cookie` goes first in the `Cookie` field, and which `Content-Encoding` values can be
sent with content the kind writes.

For equal templates, query or fragment components and encoded literals, pull names
the keys and explains how it reads them. It leaves a query parameter supplied by a
literal pair out of the input.

For a field that needs an `arrayFormat` entry, or an eligible object or array that
declares nothing about its members or items, pull writes `brackets`, or the first
of `indices`, `repeat` and `comma` that can carry the declared shape where
`brackets` cannot. It names the other forms. It writes no entry for a field with no
declared type. It discloses the primitive `deepObject` reading, and with it the exploded
reading when `explode` is absent or false. It also discloses the path, header and cookie
shapes a style cannot write.

Pull names each malformed request or response content key. For a sole malformed request key of
a target other than `patch` it leaves the operation out and says that a binding's `media` must
name the type. If the exact 2xx and `2XX` responses declare content keys and none is a media
range, pull writes no output schema. When a form member needs a media choice, pull writes the first listed concrete type
that can write it, if any, and says so.

For a `post` or `put` where the kind's wildcard convention selects JSON, pull
names the request range and the selected type and leaves `media` absent. Where the kind
selects the one JSON key among several, pull names that key and the others and leaves
`media` absent. A response media choice is a separate observation. Where a wildcard
requires an explicit choice, pull explains which request representation the author needs to
select. It never supplies an implicit JSON choice as a repair.

Pull identifies a `patch` target whose request media OA31-033 leaves open,
even when it withholds a binding pending a choice. It writes no
`media` and selects no key by order or by what it can encode. Its notice names the declared
keys, says that their formats can apply different edits and that `media` must name one
before content can be sent, and cites OA31-033. The projected input takes no body schema
from any one declared key, since the binding realizes none of them until `media` names one.
Pull treats a target of another method the same way when it offers a patch document type
beside another key.
When pull refreshes a kept binding, it keeps `media` as written and leaves an absent
`media` absent. If no declared key now matches `media`, the key that applies to it changes,
or the target's keys now leave the format open, pull reports any recorded type, the
keys now declared and where the change appears. If both descriptions are
available it also reports a change in the implicit request type.
It may propose an update for the author to
accept. An invocation through the kept binding follows OA31-033 as the description now
stands, so content under a `media` no key matches, or under a format left open, is refused,
and no other key replaces the recorded one.

For a form member that carries a file, pull can offer an optional input member for the file's
name (OA31-136). Otherwise it says that the file goes as `blob` or without a name (OA31-082).

When a 2xx response declares one of the types of OA31-137, pull says that the content is one
value without `responseRecords`, and offers the member. It cannot tell whether the declared
schema describes an item or the whole content, so the author settles the operation's `output`.
For an event stream, it also names `$json(data)`, for events whose text is JSON (OA31-143).

For a multipart field sent as encoded text, pull names the part and its
`Content-Transfer-Encoding` header.

**Binding invocation.** In the binding invoker's realization, a refusal is `ERR_REFUSED`,
asserting no observable effect of the operation, and context required is `CONTEXT_REQUIRED`
with the context document's challenge, `{message, schema}`, whose schema describes what §11.4
says will proceed; its titles, branches and wording are the implementation's. When context is
required and a usable alternative is not offered because it does not cover the parameters
(OA31-098), the message can name each such parameter and say that a value in the input makes
the other alternatives available. The kind identifiers are the error's code, with no data, and
host diagnostics and refusal classes (below) reach no error frame. A refusal may carry an
implementation's diagnostic, which holds no credential and no retrieved content. An exchange
failure is `ERR_EXECUTION_FAILED`, claiming nothing about effects, and cancellation is
`ERR_CANCELLED`. Whether an output value is checked against the operation's `output` schema is
outside this kind.

**Refusal diagnostics.** What an implementation tells an author about a refusal is its own,
and no outcome depends on it. The project's tools aim to say what to change:

| Refused under | What helps the author |
| --- | --- |
| OA31-012, a plain, untagged `<<` key | The key's line and path, and the advice to expand the merge |
| OA31-033, content whose patch format is open | The declared keys, and that `media` must select one |
| OA31-033, a `patch` binding's `media` that selects no key | `media` and the declared keys |
| OA31-044, a member map | That the input is not an object |
| OA31-059, a value an optional entry would carry | The `arrayFormat` line to add |
| OA31-098, conflicting credentials | The schemes' names, never the values |
| OA31-098, a required parameter that no elected alternative supplies | The parameter, the alternative elected if there is one, and that the input must supply the value |

**Response diagnostics.** After a final response that gives no value, an implementation can
give its host the final status, the `Retry-After` field value and the content, up to a bound
of the host's choosing (OA31-112). The project's
[abstraction-fidelity doctrine](../../ABSTRACTION-FIDELITY.md#unsuccessful-completion)
leaves such native evidence to logging, tracing and tooling. A caller that must tell answers
apart maps them with `failure` (§8.4).

**Refusal classes.** The project's tools and the corpus tell refusals apart by class: the
class of the condition OA31-057 places first and, within one step, of the condition the step
names first. Reporting one is optional.

| Class | Name | The refusal comes from |
| --- | --- | --- |
| Not valid | `notValid` | Source or binding data that is not valid, embedded source data failing a load gate included (OA31-012) |
| Unusable | `unusable` | A source, the binding, the target or a declaration it depends on that is unusable, a retrieved source that is not obtained or fails a load gate included, or the lack of any usable security alternative (OA31-100) |
| Excluded | `excluded` | A request needing what a row of OA31-132 names, whatever the rule applying the row calls it |
| Cannot be sent | `cannotBeSent` | A condition of this invocation's request: a second input value (OA31-037), the native request, a supplied value, the context, an elected alternative that does not cover the parameters or, when none is elected and some are usable, no usable one that does (OA31-098, OA31-100), or a string `input` whose evaluation fails as this document states |
| Not supported | `notSupported` | A refusal OA31-006 permits where no rule requires one: an unsupported dialect needed for form inspection (OA31-079), the host's policy and bounds (OA31-112), or an evaluation the implementation fails under OA31-052 |

**Source check.** In the kind descriptor's realization, `checkSource` returns a valid
entry unchanged and rejects data not valid under the kind (§5.1), deriving no description;
fetching and embedding one is a tool's action, giving `{document, location}`. The schemas
of §5.1 and §6.1 are the descriptor's `sourceData` and `bindingData`, a necessary
condition; `checkSource` also checks the further conditions those sections state.

## 15. Rules

Each rule is the paragraph carrying its identifier; this list gives every rule in order
with its label. OA31-099, OA31-134 and OA31-135 are retired identifiers and name no rule.

- §1 Status and identifier: OA31-001 to 002 convention.
- §2 Conventions: OA31-003 incorporated; OA31-004 to 006 convention; OA31-007 incorporated.
- §3 Authorities: OA31-008 to 009 convention.
- §5.1 Forms: OA31-010 convention; OA31-011 pin.
- §5.2 Load gates: OA31-012 to 013 pin.
- §5.3 Obtaining a document: OA31-014 to 015 pin; OA31-016 configuration point; OA31-017 pin; OA31-018 incorporated.
- §5.4 References and defects: OA31-019 incorporated; OA31-020 pin; OA31-021 limit; OA31-022 to 023 pin.
- §6.1 Members: OA31-024 convention.
- §6.2 The target: OA31-025 convention; OA31-026 to 031 pin; OA31-032 incorporated.
- §6.3 Request media: OA31-033 pin; OA31-034 incorporated; OA31-035 to 036 pin.
- §7 Interaction: OA31-037 convention; OA31-038 pin; OA31-039 incorporated; OA31-040 convention.
- §8.2 `input`: OA31-041 to 042 convention.
- §8.3 The member map: OA31-043 to 044 convention.
- §8.4 `output` and `failure`: OA31-045 to 046 convention.
- §8.5 The JSONata evaluation boundary: OA31-047 pin; OA31-048 convention; OA31-049 to 051 pin; OA31-052 convention.
- §9.1 The native request: OA31-053 to 054 convention; OA31-055 to 056 pin.
- §9.2 Outcome precedence: OA31-057 convention.
- §9.3 Parameters: OA31-058 incorporated; OA31-059 to 060 pin; OA31-061 incorporated; OA31-062 to 064 pin; OA31-065 incorporated; OA31-066 to 069 pin; OA31-070 incorporated; OA31-071 to 072 pin.
- §9.4 Content: OA31-073 to 075 pin; OA31-076 incorporated; OA31-077 to 085 pin; OA31-136 convention.
- §9.5 Servers and the destination: OA31-086 incorporated; OA31-087 pin; OA31-088 configuration point; OA31-089 to 095 pin.
- §9.6 Security: OA31-096 incorporated; OA31-097 to 098 pin; OA31-100 configuration point; OA31-101 to 103 pin.
- §9.7 Fields: OA31-104 to 109 pin; OA31-110 incorporated; OA31-111 pin; OA31-112 convention.
- §9.8 Redirects: OA31-113 to 115 pin.
- §9.9 Request equality: OA31-116 convention.
- §10.1 Precedence: OA31-117 to 118 convention.
- §10.2 Reading content: OA31-119 to 122 pin.
- §10.3 The response view: OA31-123 pin.
- §10.4 A 401: OA31-124 to 125 pin.
- §10.5 Records and events: OA31-137 configuration point; OA31-138 pin; OA31-139 incorporated; OA31-140 pin; OA31-143 convention; OA31-141 convention; OA31-142 limit.
- §11.1 Members: OA31-126 to 127 convention.
- §11.2 Where credentials go: OA31-128 convention.
- §11.3 Canonical origins: OA31-129 pin.
- §11.4 When context is required: OA31-130 to 131 convention.
- §12 Exclusions and limits: OA31-132 exclusion; OA31-133 limit.
