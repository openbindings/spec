# Changelog

This file records user- and implementer-visible release deltas. The practical
0.1-to-0.2 document migration is in
[`MIGRATING-0.1-TO-0.2.md`](MIGRATING-0.1-TO-0.2.md). The much more detailed
chronological record of work on the draft is preserved in
[`history/0.2-development-log.md`](history/0.2-development-log.md).

## 0.2.0 (working draft)

Version 0.2.0 has not been released. The latest release is 0.1.0, and details
below may continue to change until the 0.2 release is cut. Entries describe
the difference from 0.1.0. Compatibility checking, security declarations,
transforms, and HTTP discovery leave this specification; kinds, dependencies,
per-value schemas, location-independent references, and numbered conformance rules
arrive. The specification specifies the document model only.

### Malformed native references

- [§7.6](openbindings.md#76-native-references) clarifies that an OBI-15
  violation ends the affected chain before target selection. Independent
  chains still contribute evidence.

### Meta-schemas in value evaluation

- [§5.5](openbindings.md#55-schemas) makes the eight published OBI-10
  meta-schemas available as defaults when checking values. A contained
  schema with a matching identifier takes precedence in its environment,
  even for a reference from a default. OBI-10 continues to use the
  published definitions. Native reference lookup remains separate.

### Unicode in operation schemas

- [§5.5](openbindings.md#55-schemas) fixes the ECMA-262 edition and permits
  different Unicode character data versions across evaluators. A single
  evaluation uses one version, including for referenced schemas. A change in
  character classification can affect which values satisfy a schema. No OBI
  field, conformance rule or exact Unicode version requirement is added.

### Native references in the working draft

- An operation, source, binding, dependency or example can be supplied by
  value or by [native reference](openbindings.md#76-native-references).
  OBI-15 governs the closed object and URI syntax. OBI-16 requires existing
  selections and terminating chains. OBI-01 covers the addressed JSON texts
  and OBI-02 checks supplied objects against their entry definitions.
- The referring OBI adopts declarations and claims under its own keys.
  Aliases and binding and dependency lookups participate in OBI-04 through
  OBI-08. References retain their defining context. OBI-09 through OBI-14
  apply separately in each [schema environment](openbindings.md#7-reference-resolution).
- Invariant 5 now fixes the representations used in an assessment. Missing
  evidence can leave an assessment undetermined. Any proven violation
  establishes invalidity. Conformant by-value OBIs need no migration.

### OpenAPI 3.0, 3.1 and 3.2 kind candidates

The OpenAPI 3.1 kind states conformance (OA31-006) for implementations that act on bindings,
and says what another reader can take from its rules. Five rules no longer require what a
refusal tells an author, which is now advice. Conformance never depended on that wording.
OA31-044 no longer compares the input's members with the operation's declared input members, as
described below. The rest of this paragraph changes no request, value, outcome or protection.
The 3.0 and 3.2 texts drop rules they only restated and remarks about earlier drafts,
and cite each OAS 3.2.1 section by number. OA30-008 and OA32-008 no longer require what a
refusal for a YAML merge key tells the author. Both texts take the 3.1 changes above with
the new pin. No request, value, outcome or protection changes.

Under the four OpenAPI kinds, a query API key can have any name that a query parameter can have,
and it is sent percent-encoded, as in `?access%5Bkey%5D=one`. Before, a name that is not an HTTP
token made the login unusable, which OpenAPI does not ask for. Header and cookie API keys still
need a token (OA31-098).

The OpenAPI 3.1 text says how a caller can take a `multipart/*` response apart, whose string
holds the delimiters as well (OA31-133), and the 3.2 text says that types such as
`multipart/byteranges` are read whole (OA32-026). No value changes. Under the OpenAPI 2.0 kind,
an empty `failure` list adds nothing to `Accept`, since it names no status (OA20-041).

Under the OpenAPI 3.1 kind, a response media key with a `q` parameter no longer makes an operation
unusable. `Accept` leaves that key out and the call goes on (OA31-105). The 2.0, 3.0 and 3.2 texts
name an earlier 3.1 text and do not have this change until they name the new one.

Under the OpenAPI 3.2 kind, an object in cookie style supplies an API key of its parameter's name
only when it writes a pair of that name, as exploded `form` objects already did (OA32-015).

How a host signs in from a description's OAuth flows, and how it stores and renews the
credential, is no longer part of the OpenAPI 3.1 kind. What an implementation tells its host
about a response or a refusal is now advice. Neither enters a value or changes an outcome.

The OpenAPI 3.1 kind does not follow a redirect to another origin whose query repeats a query
API key. The redirect response is final. A response past an implementation's size bound is an
exchange failure when the binding needs its content, and leaves other outcomes as they are.
Content nested past a depth bound cannot be read.

When more than one usable security alternative needs credentials, the OpenAPI 3.1 kind requires
context `security` to name one. A credential held for one of them no longer chooses it, unless a
parameter already supplies the key. Context is also required when the document that describes one
of the logins cannot be obtained, and when anonymous access is allowed but a credential is held
for a login that cannot be used as it stands, such as one of the two it needs. Anonymous access is
used by itself only when nothing is held for any login. Context can be given in advance.

A required parameter that is also an API key shows that a value is needed and never chooses a
login. Without a value it takes only the credential of the alternative elected, also when another
one is held for the same field. When a login is elected that does not need the key, or no usable
login needs it, the request cannot be sent and the input must give the value. When no login is
elected and one could supply the value, context is required, and it offers only the logins that
do. A value in the input still wins. The OpenAPI 2.0, 3.0 and 3.2 kinds take this over. Under
OpenAPI 2.0 it also holds for a header parameter named `Authorization`, and `null` there is a
value that cannot be sent (OA20-038). Under OpenAPI 3.2, context offers a deprecated login only
where it supplies the parameter (OA32-023).

For any method, a target that offers
a patch document type beside another request media type now needs `media` in the binding.
Under OpenAPI 3.0, an operation whose `responses` is absent or empty can be called
(OA30-009). Its request carries no `Accept`.
A `type` list in a 3.0 form schema no longer stops the whole body (OA30-017). It leaves its
own member without a default media type, and a declared `contentType` still supplies one.
Under OpenAPI 3.2, a QUERY or an additional method that offers several request media types,
or only a range, needs the binding's `media`, as `patch` does (OA32-021).
OpenAPI 3.2 permits only an object under `deepObject`, so a single value or an array there
is no longer sent (OA32-031).
When the description of one OpenAPI 3.2 login cannot be retrieved and context names no
`security`, context is required, and it can name any login that can still be used and that
supplies every required parameter without a value (OA32-033).
Under OpenAPI 3.2, an empty line in an NDJSON response is ignored (OA32-021). Before, it could
not be read, so a server that sends one to keep the connection open ended the call.
OA32-021 now says that it stops at a malformed text where RFC 7464 would let a parser go on.
No value or outcome changes.
Under OpenAPI 3.2, `failure` reads a non-2xx event stream as one array of its events
(OA32-039).
Under OpenAPI 3.2, a request body or `content` parameter in JSON Lines, NDJSON, a JSON text
sequence or an event stream is sent from one array of its items (OA32-041). `itemSchema` no
longer refuses a request, so a JSON key that declares it counts in the choice of a media type.
A whole query (`in: querystring`) can use any media type but `multipart/*` (OA32-014). Text
and JSONPath are sent as their own characters, all percent-encoded once.
A multipart body with unnamed parts, such as `multipart/mixed`, is sent from an array, and so
is `multipart/form-data` whose part order matters (OA32-042). `partMedia` can name positions
there. A nested part can hold any multipart type, a URL-encoded member can hold a nested
form, and a `partMedia` object makes the choices inside nested content (OA32-030).
`querystringEncoded` says that the text of a whole query is already percent-encoded, and
`querystringPartMedia` makes in a whole-query form the choices that `partMedia` makes in a body
(OA32-014). A `partMedia` object can also hold the `arrayFormat` of a nested form (OA32-030).
The 3.0 and 3.2 texts state as a limit that XML is carried whole, as text or Base64, without
the structure an XML Object declares (OA30-026, OA32-027). The 3.2 text listed it as an
exclusion. No request, value or outcome changes.
The 3.2 text gives its evidence for a query or fragment in a Paths key (OA32-024) and says why
tunnels, multipart content in parameters and reconnection are left out. The 3.0 text names the
client versions behind OA30-011. No request, value or outcome changes.
The 3.2 text lists four cases that it leaves out without a reason the policy allows, to be
settled before publication (OA32-026).
A binding or its caller can give the headers of unnamed multipart parts through `partHeaders`
(OA32-043). Before, a part header that the description requires made the body unusable.
Where context names a login that cannot be used, and another can, context is required again
instead of the call being refused (OA32-033).
When an OpenAPI 3.2 response is cut off after a bad record, the bad record decides the outcome
(OA32-034).
When the description of one OpenAPI 3.2 login cannot be retrieved, a login listed twice with
different scopes can still be named, as in OpenAPI 3.1 (OA32-033).
A record that a cut leaves unended cannot fail (OA32-034). A login whose document cannot be
retrieved requires no choice when its alternative is unusable for another reason (OA32-033).
A part header `Content-Type` that an OpenAPI 3.2 description declares is ignored, even when
required (OA32-043). Form content in an ordinary query parameter joins the cases to settle before
publication (OA32-026).
Under OpenAPI 3.2, each record or event of a stream is a value itself, no longer an array of one
(OA32-034, OA32-039). A record that is an array stays that array, and `"*"` in an `output` map
places the members of an object record or event.
The 3.0 and 3.2 texts say what an XML value is: its text under a `text/*` XML type or with a
`charset`, and Base64 under any other XML type (OA30-026, OA32-027). No request, value or outcome changes.
Under OpenAPI 3.2, a credential held for a deprecated login does not elect it, and the call no
longer goes on anonymously beside it. Context names the login or the anonymous alternative
(OA32-023).
The 3.0 and 3.2 kinds take 3.1's rule for member maps: an input member that the map does not name
is ignored (OA31-044).
Under the 3.0 and 3.2 kinds too, `$$` gives an empty list unchanged and `output` can call
`$json(data)` on an event. Under OpenAPI 3.2 it reads the event object of OA32-038.

Bindings can send one credential for schemes sharing its form and field, preserve
queries in Paths keys, and select an array form for nested query or form data.
Multipart parts send their declared transfer coding. URL-encoded members use their
declared representation or a concrete `partMedia` choice. Malformed media keys leave
usable siblings available, and `media` can supply the type for a sole malformed request
key. Under the OpenAPI 3.1 kind, a member map takes the input members it names and ignores the
others, as a JSONata expression does. Without a rest slot, a member that no slot names neither
stops the call nor is forwarded. An input that is not an object still cannot be sent through a
map. Exploded form members keep their own names
when a nested value needs an array form. OpenAPI 3.2 whole-query forms can select
that form per member. A download with only malformed explicit success media keys
accepts any media type even when its default response declares JSON. Where a description
declares an API key and a parameter for the same field, the caller's input or the credential of
the elected login can supply it.

A null item or member is left out of a value under the styles OpenAPI takes from RFC 6570. A
login key is sent beside an input value that expands to its name. The request's own field
satisfies a required `Accept-Encoding` or `Content-Length` header parameter. A server
variable value that makes a dot segment, or turns a relative server URL into another host,
is refused. Under OpenAPI 3.2, a query API key follows a whole-query form,
`patternProperties` or `additionalProperties` gives the schema of a form field that
`properties` does not name, and two parameters that emit one name are both sent.

A header parameter or header API key named `Cookie` goes first in the one `Cookie` field. A
supplied `Content-Encoding` header parameter is sent: `gzip` compresses the content the kind
writes, `identity` leaves it as it is, and octets the binding supplies are sent unchanged. A
parameter whose `content` key is `*/*` or `text/*` is read as `text/plain`.

Under the OpenAPI 3.1 kind, a caller can name the files of a `multipart/form-data` body. The
native request and the member map gain `filename`. A file without a name still goes as `blob`.
A header, path or cookie value that OAS defines no form for goes as the text a string `input`
builds. Each exclusion now states its reason. A binding with `responseRecords: true` gives one
value for each JSON Lines, NDJSON or JSON text sequence record, or each server-sent event, of a
2xx response, as it arrives. A malformed record ends the call and is never skipped. When the
response is cut off, each record that ended still gives its value. Without the member, such a
response is still one value at its end. An `output` that reads an event can call `$json(data)` to
read the event's text as JSON. Text that is not JSON then ends the call, unless the expression
handles it first, as it can for an end marker such as `[DONE]`. The text itself stays available. A multipart body whose description requires a part header
that form data does not allow is now sent without that header.

The OpenAPI 3.1 kind says that XML travels whole, as one string, and that it does not apply the
XML Object. Without a `charset`, `application/xml` is carried as Base64.

In the OpenAPI 3.1 kind, a `charset` on a JSON type in `responseMedia` no longer has to appear
in the response, because JSON is read as UTF-8 whatever it says.

In the OpenAPI 3.1 kind, JSONata means what jsonata-js 2.2.2 does, not what its documentation
says where the two disagree. The kind keeps its rules for what an expression sees, results JSON
cannot hold, exact numbers and the regular-expression dialect and bounds. A number cast to a
string is written as that release writes it. It now says which results belong to the JavaScript
host: a UTC local time zone, ECMAScript's member order, approximated results, the Unicode
version for letter case, and either of the release's Base64 paths. Where the release fails with
an error that carries no JSONata error code, such as a JavaScript `TypeError` from its own code,
or with the `$eval` error that wraps one, an evaluation may fail or give the result the release's
documentation describes, and fails where it describes none. An evaluation does not change the
value it is given, so `$$` gives an empty list as an empty list, where the release would put a
`null` in it. The OpenAPI 3.0
and 3.2 kinds take the change through their pin to the 3.1 text.

### Sources revision (2026-10-29)

This unreleased revision returns `sources` to the document and removes
`resources` and the binding `kind` (breaking relative to the preceding working
draft). A source carries `kind` and optional `data`; a binding carries
`operation`, `source`, and optional `data`; both data values are read under the
source's kind, which also defines how they combine (§§5.2, 5.3, 6). `content`
becomes `data` on both. OBI-07 is again the binding's `source` reference, and a
source's kind being a non-empty string is structural under OBI-02. The
specification still reads no data and makes no claim about what data refers to
(invariant 4), and nothing in `sources` or in binding data is one of the
document's schemas (§7). Of the preceding revision, described below, the typed
`schemas` map and the removal of the shared-value lookup (§7.6 at that time)
stand; its binding-owned kinds and `resources` do not. The core corpus, examples, and the focused draft checks
follow. [SOURCE-MODEL-DRAFT.md](SOURCE-MODEL-DRAFT.md) records the decisions
and migration status. §3 identifies the model's core nouns in one line each,
with the definitions in their sections, gains a Schema entry, and defines in
full only the terms no other section defines: caller-facing, invocation, binding
context, field, and absolute URI. A review pass then made explicit that an alias
is never an operation reference (§5.1), that a `$schema` violates no rule by where it sits
in a contained schema, though OBI-09 still constrains its value (§5.5), that the
latest release of a line governs every document declaring it (§8.1), that
source and binding data travel with the document (§9), and that the
meta-schemas exclude a non-empty fragment from `$id` (OBI-11); it condensed the undefined-result rules (§5.5), dropped a
sentence on copying bindings between documents that the model no longer
supports (§6), and renamed `examples/inline.obi.json` to
`kind-only.obi.json`. A further pass gave each release's schema an `$id` of
its own, with the line URL serving the latest (OBI-02, §10); noted that an
implementation may mint a private base URI for the document's schemas
(§7.2); and noted that anchors inside an `$id` resource follow JSON Schema
(OBI-13). A second review pass stated the domain of a dependency's `kinds`
constraint (the kind under which a candidate realization is described,
wherever that description lives, §5.4), split the undefined-result rules into
their two cases (§5.5), made §7.4's restatement of OBI-12 descriptive, spelled
§7.5's cross-document examples with their document part, and tightened
wording in §1.1, §3, §5, §7.2, §8.1, §9 and OBI-13. A third pass stated in
§5 that a document's members mean what §§5 to 8 say only for a conformant
document, made §8.1's patch guarantee a constraint on what a patch release may
change, had §3's Schema entry cover invalid schemas as §7 does, noted in §7.2
that a pointer may reach data without that data becoming a schema, said what
happens to a text declaring a version no published text governs (§10), gave
OBI-07 its absent-`sources` case, restated OBI-13's relative-`$id` condition
as a predicate, noted the fragment-identifier departure from RFC 6839 (§11),
and moved §1's scope sentence out of §1.1. A fourth pass defined "resolves
into" (§7.2), said that OBI-12's second sentence does not
assess a reference within a resource whose `$id` OBI-13 leaves out of its
comparison, stated once that every pattern a rule reads is read with Unicode
semantics (§10), named what idempotency's "same input" leaves aside (§5.3),
and corrected wording in the abstract, §4, §5.5, §6, §7.4, §8.1 and §11.
A fifth pass, on the 2026-12-02 decision panel's answers, had §8.1's
examples say that a document declaring a line or prerelease no published text
governs is not assessed, where they had said that line's text governs it; said
that a plain name declared more than once in the document resource identifies
nothing (§7.3), so a reference to it violates OBI-12 as well as OBI-13;
narrowed §5.5's note on copied schemas to `$id`s that resolve to the same URI,
since a relative `$id` under two enclosing bases collides only where both
resolve it to the same URI; and
corrected §11, which said the fragment syntax departs from RFC 6839 §3.1,
though §3.1 leaves to the specific type what `+json` does not define. It also
said that idempotency's "same input" means equal JSON values as JSON Schema
Core §4.2.2 defines equality (§5.3), and that a `description` is text for
people, for which the specification defines no markup (§5). An editorial
pass then stated once, in §7, that nothing in `sources` is one of the
document's schemas, citing it from §5.2 and §5.5 where they had restated it;
reduced the BCP 14 paragraph to "MAY", the one key word the text uses; and
moved the sources revision's process note from the Status section to
`SOURCE-MODEL-DRAFT.md`. It changes no rule.

OpenBindings §8.1 now says that only releases and prereleases count as published
texts when §10 determines whether another line or prerelease governs a document.

### Binding/resources revision (2026-10-26, superseded)

This unreleased revision replaces the preceding 0.2 source model. Bindings
carry their own required `kind`; `sources` and `bindings[*].source` are removed.
Optional `resources` stores any JSON value binding content refers to, without a
wrapper, and the `schemas` map stays: where a value sits decides how
OpenBindings reads it. Every `schemas` entry is one of the document's schemas;
nothing in `resources` is, and a schema reference into `resources` identifies
no schema the document contains, which violates OBI-12. OBI-07 now constrains
binding kinds. OBI-12 also covers references that resolve into a schema
resource the document contains, and the new OBI-14 excludes `$dynamicAnchor`
from the document resource. No released snapshot is changed. Its draft note,
`RESOURCE-MODEL-DRAFT.md`, is replaced by
[SOURCE-MODEL-DRAFT.md](SOURCE-MODEL-DRAFT.md).

The glossary omits ordinary-language terms and duplicate definitions. Undefined
results, plain names, and version declarations are defined in §§5.5, 7.3, and
8.1. Schema references in the document resource are named directly.

**Kind interpretation boundary (breaking relative to the preceding working
draft).** Equivalent interpretation of inline and referenced material is no
longer required; each kind defines how its content is read (§6). Bindings declare
realizations without requiring a separate target concept. The empty-object
prescription for operations with no meaningful input or output and the advice
that callers must distinguish errors through schemas are removed. The draft
also trims repeated explanations and examples, makes security guidance about
kind processing conditional, and consolidates the compatibility guarantees for
kinds in §8.1. Schema evaluation and the shared `idempotent` field are unchanged.

**Typed schema storage (2026-10-27).** An intermediate form of this revision
replaced `schemas` with `resources` and recognized schemas by following local
pointers into it. An operation schema could then point into an embedded
artifact, whose own references and dialect were read by OpenBindings rules and
gave failed or wrong readings. Restoring the `schemas` map removes that
recognition procedure: a pointer into `resources` identifies no schema the
document contains, and an `$id` there identifies nothing to the document's schemas. A pointer may reach a
schema inside a schema that declares `$id` (§7.3).

**Content kinds; shared-value lookup removed (2026-10-28, breaking relative to
the preceding working draft).** A kind is the kind of a binding's content: it
names how `content` is read, and through the meaning it gives that content the
binding declares its realization (§§3, 6). The fields keep their names, `kind`
stays required, and what absent content means stays the kind's to define. The
specification makes no claim about what content may refer to, or how. Content
is read in its document and refers to shared resources as its kind defines
(§§5.2, 6). Shared-value references and their lookup (§7.6 at that time) are
removed. Lookup was one of §8.1's guarantees for kinds, so its removal is breaking; §8.1 keeps
storage in the `resources` map. A kind that used the form defines its own
references, citing RFC 6901 for JSON Pointer. The core corpus drops
`scenarios/7.6-shared-values.json` and the `lookup-shared-value` scenario action.
Where the text says kinds and extensions leave its meaning unchanged, it now
covers any meaning it gives the document, not only the meaning of fields, which
§3 defines narrowly to exclude map keys and schema internals.

### Added

- **Invariants.** [§2](openbindings.md#2-invariants) states the six
  invariants the model rests on: per-value schemas, declaration not
  availability, bounded interpretation, location-independent references,
  conformance against fixed resources, and decentralized naming.
- **Named operation dependencies.** The optional `dependencies` map
  ([§5.4](openbindings.md#54-dependencies)) declares named points where the
  software described by the OBI consumes a realization of an operation. An entry
  has a required `operation` (an operation key, not an alias; OBI-08), optional
  `kinds`, and `description`. `kinds` is a non-empty, unique, unordered any-of
  constraint: a binding meets it exactly when the kind of its source is the
  same kind as a listed one ([§6](openbindings.md#6-kinds)). The document does not
  say which realization serves a dependency.
- **Input and output schemas.** `input` and `output`, when present, each hold
  a schema governing every caller-facing value crossing the operation boundary
  in that direction, one value at a time (invariant 1,
  [§5.1](openbindings.md#51-operations)). Absent, `{}` or `true`, `false`,
  and `{"type": "null"}` are four distinct states, and boolean schemas are
  valid. Schemas constrain values that occur without determining whether or
  how many occur. An operation is the capability its identifiers name and its
  description conveys, with optional input and output schemas
  ([§3](openbindings.md#3-terminology)).
- **Author claims.** [§5](openbindings.md#5-document-model) lists the document's
  author claims
  (examples, a binding's realization claim and its `idempotent`, a
  dependency's consumption claim, and correspondence); their truth is outside
  conformance.
- **Evaluating a value against a schema.** [§5.5](openbindings.md#55-schemas)
  defines when a value satisfies or fails an operation schema: under JSON Schema
  2020-12, with `format` as an annotation, patterns as ECMA-262 regular
  expressions with Unicode semantics, references resolved as §7 defines, and
  a schema document whose root declares no `$schema` read as 2020-12, one
  value at a time. Where validity depends on a result JSON Schema leaves
  undefined, satisfaction is undefined; where it depends on a resource the
  document does not contain, it depends on that resource. Validity depends on
  such a part only when the part's outcome, with the annotations that follow
  it, would change it; a value that depends on both is, from the document
  alone, undefined only if it would be undefined whatever the resource holds,
  and with the resource the same rules decide. When a schema is absent, there is
  no schema to evaluate for that direction.
- **Numbered conformance rules.** [§10](openbindings.md#10-conformance)
  defines conformance by rules OBI-01 to OBI-16, which govern texts that
  declare a version of the 0.2 line or none. Conformance depends on the
  document, the representations addressed by its native references and the
  governing text, derived schema and normative references, the JSON Schema 2020-12
  meta-schemas among them (invariant 5). The specification gives meaning only
  to conformant documents. Text marked *Note* in a rule, and a paragraph that
  begins with **Note**, is informative.
- **Media type and canonical serialization.**
  [§11](openbindings.md#11-iana-considerations) gives registration details
  for `application/vnd.openbindings+json`.
  [Appendix A](openbindings.md#appendix-a-canonical-serialization-informative)
  (informative) names RFC 8785 JCS as a deterministic serialization, partial
  because a conformant OBI may have none.

### Changed

- **Sources carry kinds; bindings name their sources.** Each source carries a
  required `kind`, an exact, opaque, non-empty name with no normalization,
  version algebra, or address meaning (§6), and optional `data`. Each binding
  carries `operation`, `source`, naming a key in `sources` (OBI-07), and
  optional `data`. A binding has no kind of its own. The source's kind names how
  its data and the data of the bindings naming it are read, and how they
  combine; through that meaning each binding declares its realization (§§5.2,
  5.3). Target identification, value adaptation, and interaction mechanics are
  declared through source and binding data, read under the kind.
- **`data` replaces `location`, `content`, and `ref`.** Source data holds
  whatever the kind reads from the source: an embedded artifact, an address, a
  descriptor, or nothing, where the kind needs only the source's name. Binding
  data holds what the kind reads from the binding. Neither establishes
  schemas in the OBI's own environment (§§5.2, 7).
- **`priority` becomes `preference`.** The binding's `priority` (a number,
  lower preferred, with a source-level default) is replaced by `preference`,
  an integer from -9007199254740991 to 9007199254740991 where higher means
  stronger author preference and omission states no preference. There is no
  source-level default. `preference` and `deprecated` are independent author
  signals; neither
  takes precedence over the other.
- **`idempotent` moves from operations to bindings.** It is each binding's
  author claim that repeating the operation through that binding with the
  same input adds no intended operation-level effects after the first
  application; `false` claims some repetition can, and absence claims neither
  ([§5.3](openbindings.md#53-bindings)). It no longer means safe to retry with
  the same result, and alone it establishes neither retry safety nor
  cacheability.
- **Operations are protocol-independent.** Each operation names a capability
  with optional per-value `input` and `output` schemas
  ([§5.1](openbindings.md#51-operations)). Interaction pattern and
  cardinality belong to each binding under its kind, replacing 0.1's
  model of every operation as a stream of events. `output` describes every
  value the operation returns, error-shaped values included, not only
  successful results. Declaring an operation does not by itself claim that a
  realization is available.
- **Identifiers have one owner per consumer.** A key can be its own alias
  and an alias can repeat on one operation. References still use keys.
  Across documents a match suggests potential correspondence. A convention
  can establish a claim of adoption ([§5.1](openbindings.md#51-operations)).
- **Names are nonempty strings.** Keys and aliases compare exactly, without
  normalization ([§5](openbindings.md#5-document-model)). Earlier draft
  names retain their spelling and identity.
- **Objects are closed except for `x-` fields.** Each OBI-defined object
  carries only its defined fields and fields beginning with `x-`; any
  other field violates OBI-02 ([§12](openbindings.md#12-extensions)), so a
  removed 0.1 member left in place makes a 0.2 document non-conformant. Keys
  inside the document's maps are entry names, not fields. Presence is
  distinct from value. An extension cannot override a declaration. A native
  reference may explicitly select a value in an extension.
- **An OBI is UTF-8 JSON.** Invalid UTF-8, malformed JSON, duplicate object
  keys, a leading byte-order mark, and an escape that denotes an unpaired
  surrogate (such as `"\ud800"`) make a document non-conformant (OBI-01).
  Surrogate pairs and noncharacters remain permitted.
- **JSON Schema 2020-12 is the dialect.** Every schema the document contains
  is a 2020-12 schema in object or boolean form, valid against the 2020-12
  meta-schemas with `format` as an annotation (OBI-10). A `$schema`, where
  present, names 2020-12 (OBI-09), and every schema the document contains is
  read as 2020-12 ([§5.5](openbindings.md#55-schemas)), so a `$schema` has no
  other effect, even where JSON Schema does not permit one. Beyond §5.5 and §7, JSON
  Schema governs meaning, resolution, and evaluation; OpenBindings defines no
  keyword or evaluation of its own. In 0.1, tools declared the dialects they
  supported, with 2020-12 the recommended default.
- **References are location-independent.** No OBI-defined reference resolves against
  the URI a document was obtained from (invariant 4,
  [§7](openbindings.md#7-reference-resolution)). `$ref` and `$dynamicRef` in
  the document resource are absolute URIs or same-document references, and an
  `$id` at an OBI position is absolute (OBI-11). A same-document reference
  there identifies what [§7.3](openbindings.md#73-same-document-references)
  defines (`#` the document itself), and each must identify a schema the
  document contains, as must every reference that resolves into a schema
  resource the document contains (OBI-12). No plain name is declared twice in
  the document resource, and no `$id` by two schemas (OBI-13). No
  `$dynamicAnchor` appears in the document resource, where it would capture
  `$dynamicRef`s throughout the document (OBI-14). A schema that declares `$id`
  begins its own resource, resolved as JSON Schema defines. Schema reference
  cycles are permitted. External schemas needed only for instance evaluation
  do not affect document conformance. In 0.1, relative
  references resolved against the document's location and cycles failed
  closed.
- **Versions are read by line.** A document means what the text of the
  `major.minor` line its `openbindings` value names says, or of the
  prerelease it names
  ([§8.1](openbindings.md#81-openbindings-field-specification-version)). The
  patch number carries no meaning, build metadata is ignored, and a
  prerelease names itself, not its line. §8.1 defines when a text declares a
  version (UTF-8 with no byte-order mark, the JSON grammar, and exactly one
  `openbindings` member holding a SemVer string); a text that declares none
  violates OBI-01 or OBI-03. Each line or prerelease is its own document
  model, and a line's rules govern texts that declare it, or no version
  ([§10](openbindings.md#10-conformance)). 0.1 required refusal for a higher
  major version.
- **0.1's same-major promise is withdrawn.** 0.1.0 promised that, within the
  same major version, existing fields would neither change meaning nor be
  removed. While pre-1.0, a minor version may break, as SemVer allows for major
  version zero, and 0.2 removes and changes 0.1 fields; software reads each
  document by the line it declares
  ([§8.1](openbindings.md#81-openbindings-field-specification-version)).
- **`version` is an opaque label.** It is a non-empty string with no
  ordering, compatibility, or identity meaning
  ([§8.2](openbindings.md#82-version-field-interface-version-label)); 0.1
  recommended SemVer.
- **The derived schema governs OBI-02.** `openbindings.schema.json` has an
  `$id` naming the release that publishes it
  (`https://openbindings.com/schema/openbindings-0.2.0.json` for 0.2.0; 0.1:
  `openbindings-0.1.0.json`), and
  `https://openbindings.com/schema/openbindings-0.2.json` serves the latest
  release of the line's schema. Where it and the prose disagree, it governs
  OBI-02 until a patch release corrects it under an `$id` of its own. In 0.1
  the schema was descriptive and the prose governed. Its descriptions are short labels that cite the
  section defining each member.
- **Examples are author claims.** Each example `input` and `output` is one
  caller-facing value the author claims satisfies the corresponding schema,
  where present. A value that fails it makes the claim false, and examples
  never change the schema ([§5.1](openbindings.md#51-operations)). An
  explicit `null` member is the JSON value `null`. In 0.1, examples were
  documentation that SHOULD validate.
- **Security considerations describe exposure.**
  [§9](openbindings.md#9-security-considerations) describes the exposure the
  format creates and names common measures against it. 0.1's requirements on
  fetching, transform timeouts, and cycle rejection are gone.

### Removed

- **0.1 members**: root `roles`, `security`, and `transforms`; operation
  `satisfies` and `idempotent`; source `format`, `location`, and `priority`;
  binding `ref`, `priority`, `security`, `inputTransform`, and
  `outputTransform`. Where a replacement exists, it is described under
  Changed.
- **Compatibility checking**: the schema-comparison profile, normalization,
  the operation-matching algorithm, interface conformance, and compatibility
  reports. OpenBindings fixes only when two kinds are the same and which operation
  a string identifies ([§6](openbindings.md#6-kinds), [§5.1](openbindings.md#51-operations)).
  Correspondence through keys and aliases replaces `roles` and `satisfies`.
- **Security methods**: the `bearer`, `oauth2`, `basic`, and `apiKey` types.
- **Transforms**: transform objects, named transforms, and the JSONata
  requirement. Value adaptation is read under the source's kind, typically
  from binding `data`; OpenBindings defines no transform or expression
  language.
- **Source addressing rules**: the requirement of exactly one of `location`
  or `content`, and resolution of a relative `location` against the
  document's location.
- **Literal `null` for an unspecified `input` or `output`.** Omission is the
  only way to leave the schema unstated.
- **Binding coverage, actionability, and location-based interface identity.**
  OBI assigns no document identity; `name` and `version` are labels.
- **YAML** as an alternate serialization.
- **HTTP discovery.** This specification no longer defines
  `/.well-known/openbindings` or any discovery convention; see the HTTP
  Discovery companion below.

### Repository

- **HTTP Discovery companion.** [`http-discovery.md`](http-discovery.md),
  version 0.1.0, is an optional, independently versioned specification. A
  service MAY publish its OBI at `/.well-known/openbindings`; DISC-S-01 to
  DISC-S-04 bind servers and DISC-C-01 to DISC-C-03 bind clients, as separate
  conformance classes. It gives registration details for the well-known URI
  suffix `openbindings`. A successful response carrying the OBI uses `200 OK`;
  redirects, `304 Not Modified` to a conditional request, `401`/`403` gating
  and negotiated representations remain ordinary HTTP. The served document may
  declare any line and conforms under the text governing it. Fetching changes
  no document's meaning: a 0.2 document takes no base from its retrieval URI,
  and a line whose text resolves against that URI, as 0.1's does, gets the URI
  the document was finally retrieved from.
- **Document conformance corpus.** `conformance/` replaces 0.1's schema-comparison,
  normalization, and operation-matching fixtures. `document/` holds validity
  fixtures, one file per rule and one per section that answers a case; each
  case carries exactly one of `document`, `documentText`, or
  `documentBase64`, an expected verdict, and optional `violates` and
  `notViolated` rule lists. `scenarios/` holds scenarios in format
  `openbindings.document-scenarios@4` (`scenario.schema.json`), grouped by the
  section that answers them: which operation a string identifies, whether
  values satisfy a schema, whether a binding meets a dependency's `kinds`,
  what examples claim, and whether a document conforms or, declaring a version
  that no published text governs, is not assessed. The `identify-operation`
  action returns `identified` when a string equals an operation key or alias
  (OpenBindings §5.1). Each rule file quotes
  its rule as its description, which `scripts/verify-corpus.mjs` checks. The
  corpus is reference material; the prose governs.
- **Binding-specification candidates.** [`binding-specs/`](binding-specs/)
  holds unreleased first-revision candidates: one OpenAPI kind per OAS line
  (`openbindings.openapi-2.0@1`, `openbindings.openapi-3.0@1`,
  `openbindings.openapi-3.1@1`, `openbindings.openapi-3.2@1`) and candidates
  for command-line programs described by Usage 7.7
  (`openbindings.usage-7.7@1`), AsyncAPI, GraphQL, gRPC, Connect, MCP, and
  operation graphs. None is published. The four OpenAPI candidates are written
  for the current document model, 2.0, 3.0 and 3.2 by incorporating the 3.1
  document at a pinned revision, and so are the Usage 7.7 and operation graph
  candidates; the others are not yet revised to the kind model. The operation
  graph candidate was written anew: a node names an operation, an edge carries
  values, and the graph holds no expressions, schemas or conditions. Three of its
  questions are still open and marked in its text: how the values that reach a
  node are grouped into calls, what a graph takes and gives as the supplier of a
  node, and what happens to an inner graph when the run around it stops. It says
  what a failed run tells its caller, and fixes no form. Where nobody knows what
  a supplier takes or gives, its values wait until its call has ended well. A
  graph that supplies a node is called like any other operation, and what
  happens in it is its own affair, but a graph within itself is refused. How
  calls, waiting and room are arranged is open, and an informative page
  describes one way.
  The OpenAPI and Usage 7.7 candidates state results that a caller or the called
  service or program can notice, and leave the way to them open. Advice for
  tools stands on pages of its own beside the OpenAPI 3.1, OpenAPI 3.2 and Usage
  candidates. How many redirects are followed is the host's bound under all four
  OpenAPI candidates. The Usage candidate says that a run ended by a signal has no exit status, that no
  input is never a terminal, and that a program file is asked for only when
  nothing else prevents the call. A limit of the host refuses the call before the
  start and leaves no known exit status after it. The folder and the environment
  that nobody supplies are the host's choice, usually its own.
  The three OpenAPI 3.x candidates refuse an unquoted, untagged YAML `<<` key
  and identify its line, path and two remedies. The shared multipart rule refuses
  a form declaring a charset other than UTF-8 or US-ASCII in `_charset_`, or
  declaring US-ASCII with non-ASCII text in a part that has no charset label.
  A JSONata evaluation that must carry an exact integer as binary64 fails if
  conversion would change that integer. In 3.0 and 3.1, a refusal for a supplied
  `deepObject` parameter with `explode` absent or false names `explode: true`.
  An embedded 3.2 description has a private base for Schema Objects and for a
  relative `$self`. References can reach those local identities without a fetch.
  Relative server URLs still need a retrieval URI or caller-supplied base URL.
  The 3.0 and 3.2 candidates now incorporate the 3.1 rules through OA31-135 at
  `3c0330ac`, including the shared charset and integer checks and refusal classes.
  A binding in any of the three lines can name `responseMedia` to request one
  success media type plus the media of responses its `failure` array selects.
  A final 2xx with content in another media type completes with
  `openbindings.openapi.response`. The 3.2 sequential media exclusion still applies.
  In all three lines, `responseMedia` can omit parameters of a matching success content key.
  Parameters named by both must agree, and a final 2xx with content must still
  carry every parameter the binding names in `responseMedia` with an equal value.
  Multipart parts declaring `contentEncoding` of `7bit`, `8bit` or `binary`
  in 3.1 and 3.2 carry the octets of the supplied canonical Base64 value.
  In documents declaring OpenAPI 3.1.0 or 3.1.1, `type: string` with `format: binary`
  defaults to `application/octet-stream` in the form media branch. Multipart parts
  carry decoded bytes with filename `blob`. In 3.1.2, `format: binary` alone leaves
  the string's default at `text/plain`.
  OpenAPI 3.0 uses `format: binary` for octets and excludes `format: byte` multipart parts.
  All three lines refuse a supplied `multipart/form-data` body that yields no part
  as `cannotBeSent`, even when the request body is required.
  When matching a binding's request `media`, all three lines rank a structured-suffix key
  such as `application/*+json` below an exact match and above `application/*`.
  In all three lines, `partMedia` can select one concrete media type by multipart member
  name from its declared `contentType` list or range. When content is sent, an entry naming
  no such member or choosing a type outside its declaration makes the binding unusable.
  A part needing a choice is excluded until the binding supplies one.
  In all three lines, an optional `Accept-Encoding`, `Content-Encoding` or `Content-Length`
  header parameter can be omitted. A value supplied for one cannot be sent.
  A required `Content-Encoding` parameter still makes the target unusable.
  In all three lines, an otherwise usable target can be called without an optional parameter
  that declares neither `schema` nor `content`. Pull leaves it out of the input and names
  it in an OA31-023 notice. Supplying a value for it is refused before sending.
  A required parameter missing both fields or an unresolved Parameter reference still
  makes the target unusable.
  `binding-specs/PROJECT-POLICY.md` (PB-01 to PB-04: exact identifiers,
  publication completeness, revisions, JSONata for transforms) governs only
  the project's own `openbindings.*` kinds. The 0.1 operation-graph companion
  in `formats/operation-graph/` is now the `openbindings.operation-graph@1`
  candidate. The `conformance/binding-specs/`
  subcorpus is not evidence of conformance to the current OpenBindings
  specification.
- **Publication tooling.** `scripts/publish-binding-specifications.mjs`
  publishes named candidate revisions as immutable, self-contained bundles
  under `binding-specs/releases/`, recorded in `publications.json` with a
  hash chain that CI verifies. After publication, clarifications are
  append-only errata registered in `errata.json`, and an incompatible change
  takes a new identifier. Nothing has been published yet.
- **Interfaces and guides.** Project interfaces now live in the
  independently versioned `openbindings/interfaces` repository rather than
  `interfaces/`, and guides on openbindings.com rather than `guides/`.

## 0.1.0 — 2026-04-15

Initial public release.

- Core operations, schemas, bindings, sources, transforms, and security
  document model.
- JSON Schema compatibility profile, normalization, and operation matching.
- Well-known HTTP discovery convention.
- Initial conformance suite and operation-graph companion specification.
- Initial role interfaces.
