# `openbindings.openapi-3.2` kind

**Status: unpublished candidate.** This document defines the candidate kind
`openbindings.openapi-3.2@1`. The project has not published it under the
[binding-specification lifecycle](../README.md#publication-lifecycle), so it changes in
place ([PB-03](../PROJECT-POLICY.md#pb-03-published-meaning-and-revisions)), and the
identifier names nothing an implementation may claim. Until publication, implementations
use private kind strings of their own, so a stored document cannot change meaning when
this text does.

## 1. Status and identifier

**OA32-001 [convention]** A source of this kind carries or addresses an OpenAPI 3.2
description, and a binding naming it identifies one operation in it. This document gives
their data meaning (OpenBindings §6).

**OA32-002 [convention]** The candidate identifier is `openbindings.openapi-3.2@1`, spelled
as [PB-01](../PROJECT-POLICY.md#pb-01-exact-project-identifiers) prescribes. It covers the
OpenAPI 3.2 line alone, as OAS §2.1 puts the feature set in `major.minor` (OA32-008).

## 2. Incorporation and authorities

**OA32-003 [convention]** This document incorporates the
[OpenAPI 3.1 kind document](../openapi-3.1/openbindings.openapi-3.1.md), called the 3.1
document here, as it stands at commit `622afc971d72` of this
repository, the revision whose bytes have SHA-256
`d76922487b0a368d3929ab58c1effe41e0d57f56584eca860a1a4de25509cb04`. Its rules OA31-003
to OA31-136 and OA31-143, with the definitions, tables and schemas they contain, are rules of this
kind, except where a rule of this document states a difference. That rule governs where
the two meet. OA31-137 to OA31-142 are not rules of this kind and
`responseRecords` is not a member of its binding data, since OA32-034 to OA32-040 give a value
per record or event. In OA31-048 and OA31-143, the event object of OA31-140 is the one of
OA32-038, and OA32-034 says in place of OA31-141 how a failed evaluation ends the invocation.
OA32-001 and OA32-002 replace OA31-001 and OA31-002. In incorporated text,
"this kind" and "this document" mean this kind and this document, the identifier
`openbindings.openapi-3.1@1` reads `openbindings.openapi-3.2@1`, and a bare section number
such as "§9.4" names a section of the 3.1 document.

**OA32-004 [convention]** Every normative paragraph of this document carries an
`OA32-NNN` identifier and one of OA31-004's provenance labels. The overview, §4.7,
§4.10 and examples are informative. So are the [delta corpus](conformance/README.md), which
tags vectors with rules from both documents, and the companion
[sequence value examples](conformance/sequence-values.md). Where either and this text
differ, the text governs.

**OA32-005 [convention]** Each authority is incorporated at one edition as OA31-008 sets
out, and "OAS §x" in this document cites OAS 3.2.1.
This kind incorporates [OpenBindings Specification 0.2.0](../../openbindings.md).
Under OA31-009, apply OpenBindings first, then OAS 3.2.1 and the authorities it incorporates.
Apply this document and the incorporated rules where those authorities are silent or
ambiguous and for the kind's limits on accepted features. This document's rules take precedence over
incorporated rules. OA31-008's table applies with these changes.

| Authority | Edition | Governs |
| --- | --- | --- |
| OpenAPI Specification | [3.2.1](https://spec.openapis.org/oas/v3.2.1.html), in place of 3.1.2 | The description |
| JSON Schema | Draft 2020-12 as in OA31-008, and by default the OAS [3.2 dialect dated 2026-02-26](https://spec.openapis.org/oas/3.2/dialect/2026-02-26) with its [base vocabulary meta-schema](https://spec.openapis.org/oas/3.2/meta/2026-02-26). Explicit selection of [2025-09-17](https://spec.openapis.org/oas/3.2/dialect/2025-09-17) retains its [corresponding vocabulary meta-schema](https://spec.openapis.org/oas/3.2/meta/2025-09-17) | Data schemas, Schema Object references and form property schemas. The OAS document schemas are informative (OAS §4). |
| URL Standard | The frozen edition OA31-008 names | Target URLs and hosts, and form-urlencoded serialization under OAS §4.15.3 and Appendix E.4 |
| HTTP QUERY | [RFC 10008](https://www.rfc-editor.org/rfc/rfc10008.html), through OAS §4.9.1 | The QUERY method |
| HTML 2.0 forms | The edition OA31-008 names as historical background | Appendix E.4.1 describes its use in earlier OAS editions (OA32-018). |
| HTML Standard, server-sent events | The `source` file of `whatwg/html` at commit `24c5e48bf66ea61bc199ec6338c81258275ba9c6`, a fixed revision rather than the living text. This candidate cites the sections "Parsing an event stream" and "Interpreting an event stream" by title | `text/event-stream` content, through OAS §4.14.4 (OA32-037) |
| Encoding Standard | The `encoding.bs` file of `whatwg/encoding` at commit `2e7ee1f8bbbb92f5d35a932e72fb01f8e1bc84ca`, a fixed revision rather than the living text | The UTF-8 decode the HTML Standard invokes for event streams (OA32-037) |

**OA32-006 [convention]** Incorporated OAS 3.1.2 citations refer to their OAS 3.2.1
counterparts as follows. The rows for individual sections take precedence over the
row for the numbered Objects. The rules in §4 state changes needed where the source
text differs.

| OAS 3.1.2 | OAS 3.2.1 |
| --- | --- |
| §3.5, §3.8, §3.9 | §4.8.2, §3.2, §2.2, respectively |
| §4.1, §4.2 | §2.1, §3 including §3.1 |
| §4.3.1 and §4.3.2, §4.3.3 | §4.1.2.1 and Appendix G.1, Appendix G.2, and §4.1.2.3 and Appendix G.3, respectively |
| §4.4, §4.4.1, §4.4.2 (including its migration example) | §4.24.3, §4.24.3.1, §4.24.4.3 (including §4.24.4.3.2), respectively |
| §4.5, §4.6, §4.7 | §3.3, §4.1.2.2, §4.5.2, respectively |
| §4.8 and §4.8.n for Object sections n from 1 to 30, including their subsections | §4 and §4.n, retaining the subsection suffix except as stated below |
| §4.8.5.2, §4.8.8.2, §4.8.12.7 | §4.5.3, §4.8.2.1, §4.12.8, respectively |
| §4.8.14.2 (Media Type Examples) | §4.14.6 |
| §4.8.14.3 (File Uploads) | §4.14.7 |
| §4.8.14.4 (URL-encoded Request Bodies) | §4.15.3 |
| §4.8.14.5 (Multipart Content) | §4.14.5 for mapping, §4.15.4 for multipart Encoding |
| §4.8.15.2 and §4.8.15.3, including their example subsections | §4.15.3 and §4.15.4. The latter's three original examples are §4.15.4.3 to §4.15.4.5 in order. |
| §4.8.16.3 | §4.16.4 |
| §4.8.19.2 (Working with Examples) | §4.19.2 |
| §4.8.19.3 (Example Object Examples) | §4.19.3 |
| §4.8.21.2 (Header Object Example) | §4.21.4 |
| §4.8.24.3 to §4.8.24.6 | §4.24.5 to §4.24.8. The generic model example moved to §4.24.8.10. |
| §4.8.25.4, §4.8.26.2 to §4.8.26.4 | §4.25.5, §4.26.4 to §4.26.6, respectively. The XML example for null moved to §4.26.6.8. |
| §4.9, §4.10, §5 | §5, §6.4, §6. The former §5.1 to §5.3 are §6.1 to §6.3, and §5.4 to §5.6 are §6.5 to §6.7. |
| Appendices A to E, F, G | A to E keep their numbers. F moves to G.3.1. G becomes H. |

## 3. Overview (informative)

The two ordinary calls in the 3.1 overview use the same binding data, context and
exchange with an OpenAPI 3.2 description. The new targets use `method: "query"` for
`query` and `additionalMethod` for an exact key of `additionalOperations`. The
`querystring` slot supplies the whole query as one value, a form object or the value of its media type. A request body
in a JSON sequence format, an event stream or a multipart type with unnamed parts is one
array of its items. The source's `location`
still says where a document was obtained. A `$self` can give that document a different
identity and reference base. Except for a final 2xx in a JSON sequence format or an
event stream, the invocation still yields at most one value, after the complete final
response, as in the 3.1 document's §7. For such a 2xx, `output` sees each record
or dispatched event itself, never the whole sequence, in order, each as framing ends
its record or the stream dispatches its event, and gives at most one value for each. An
event is an object of the fields its own block supplied, its `data` a string (§4.9).
Values already emitted stand if the response later fails (§4.8). A non-2xx that
`failure` reads sees the complete sequence or event stream as one ordered array, `[]` for
no records or events, and the kind never reconnects.

## 4. Differences

### 4.1 Documents, identifiers and references

**OA32-007 [convention]** OA31-010's schema constrains an embedded `document` object's
`openapi` with the pattern `^3\.2\.(0|[1-9][0-9]*)$`. OA31-010's `location` remains the
source's retrieval address, and has no meaning for the enclosing OBI's schema references
(OpenBindings invariant 4 and §7.2).

**OA32-008 [pin]** OA31-012's edition gate passes when `openapi` matches the pattern in
OA32-007. In place of OA31-013, every document passing it is read under OAS 3.2.1,
including a document declaring 3.2.0 or a later 3.2 patch (OAS §2.1). The revised YAML
recommendation (OAS §3.1 and [RFC 9512](https://www.rfc-editor.org/rfc/rfc9512) §3.4)
does not impose OA31-012's tag restriction. Keep that restriction and its
JSON-value, key and representation gates as kind pins.

**OA32-009 [pin]** An OpenAPI Object at a document root has the reference identity its
`$self` gives (OAS §4.1.1). Its retrieval URI is the final URI after redirects or the
address of its supplied reading under OA31-011 or OA31-016. With `document` alone, the
embedded document has no retrieval URI. Give it a private, hierarchical base URI unique to
the document and drawn from nowhere else, with a path ending in `/` (RFC 3986 §5.1.4).
Resolve a relative `$self` against the retrieval URI when there is one, otherwise against
that private base ([OAS §4.1.2.2.1](https://spec.openapis.org/oas/v3.2.1.html#establishing-the-base-uri),
[RFC 3986 §5.1](https://www.rfc-editor.org/rfc/rfc3986.html#section-5.1)). Use the absolute URI
without its fragment as the description base. Register the full identity and use that base
to locate the root for references to other fragments. Without `$self`, use the retrieval URI
if there is one. For an embedded document without either, the private base serves its Schema
Objects. A malformed `$self` supplies neither a base nor an absolute identity. A URI derived
from the private base can identify only a target within that document. Neither the private
base nor such a URI is ever dereferenced. Empty and fragment-only references can still
resolve locally under OA31-020. Userinfo in a valid identity or base does not prevent local
lookup. Other dereferencing follows OA31-020 and the acquisition policy of §5.3. In a Schema
Object, use OA31-019 with this description base when no enclosing `$id` applies.

**OA32-010 [pin]** Fully parse the entry document and each obtained or provided description
document before declaring a reference into them unresolvable. Look for the resolved URI
among known `$self`, Schema Object identifiers (`$id`, `$anchor` and `$dynamicAnchor`), and
retrieval aliases, including an address already followed to a redirected resource, before
dereferencing it. Compare the absolute URIs after RFC 3986 §5.2 resolution, folding
ASCII scheme and host case under OA31-007 and comparing other parts as strings.
Multiple names for one target are allowed. Distinct known targets at one URI in
the expected role make a reference by that URI unresolved. Two distinct
schemas claiming one URI conflict even within a single document
([JSON Schema Core](https://json-schema.org/draft/2020-12/json-schema-core.html) §9.1.2).
Where an OpenAPI root and a schema resource claim one URI, use the schema identifier for
schema references and the document identity for other OpenAPI references, including their
respective fragment rules. A pointer into a document can still name a Schema Object.
Apply a defect only where resolution depends on the conflicting identifier (OA31-023).
Read each addressed node as the type the referring position expects, independently for
each type. For references into representations with a non-OpenAPI root, keep OA31-020
and OA31-023 and the JSON Schema rules where they apply. There is no search outside
the documents supplied or obtained under §5.3.

**OA32-011 [incorporated]** In OA31-090, a relative server URL uses the retrieval URI of
the document holding its Server Object, with the retrieval URI as determined in
OA32-009. The private base, `$self` and `$id` supply no server URL base. This applies also
to the default server, whose location is the entry document's. OA31-094 and OA31-095 still
apply to live documents.

### 4.2 Targets and methods

**OA32-012 [pin]** Add `query` to OA31-024's `method` table and schema enum
and OA31-026's fixed-field lookup. Send it as `QUERY`. RFC 10008 §2 defines the query
by its content and media type and places the missing or inconsistent Content-Type error
on the server. This kind requires a supplied body and usable request media type before
sending, even under an optional Request Body Object. A supplied representation of zero
octets counts. The alternative would honor a declaration's optionality and expose the
server's response. QUERY is safe and idempotent for OA31-038 and OA31-124. Under
OA31-113, 301, 302, 307 and 308 retain QUERY and its content, and 303 sends GET with the
content removed under OA31-114.

**OA32-013 [pin]** OA31-024's binding data also accepts `additionalMethod`,
a string holding a case-sensitive HTTP method token (RFC 9110 §9.1). The schema
requires `path` and exactly one of `method` and `additionalMethod`, and admits
`additionalMethod` with pattern `` ^[!#$%&'*+.^_`|~0-9A-Za-z-]+$ ``.
In OA31-025 and OA31-026, `additionalMethod`
names an exact key under the resolved Path Item's `additionalOperations`. Send the
token as written (OAS §4.9.1). A key with the uppercase spelling of a fixed-field
method is forbidden by OAS. A malformed, reserved or excluded key (including
`CONNECT`) makes that entry unusable under OA31-023. Such entries do not affect
other methods. For the conflict choice OAS leaves open, two maps merge when their
valid, nonreserved and nonexcluded keys are disjoint. A shared key in that set,
another request-affecting field conflict or a cycle makes the Path Item unusable.
Other readings would treat the whole `additionalOperations` field as a conflict
whenever it appears twice, or make only a duplicated method unusable.
For OA31-038 and OA31-124 treat additional methods as neither idempotent nor safe.
The alternative would use a fixed method classification for known additional
methods. A known-unprocessed request can still be repeated under OA31-039, and a
first 401 can require context if the no-earlier-processing condition holds.

### 4.3 Parameters

**OA32-014 [pin]** A `querystring` parameter adds a `querystring` location to
OA31-024's input-map schema and OA31-053 to OA31-055. Its value there is an object
keyed by the declared parameter name, as for `query`. It admits only a `content` map
with one entry, and no `schema` or style fields. A key `*/*` or `text/*` without parameters
is read as `text/plain`, and any other range is malformed, as in OA31-063. More than one
effective `querystring`, or one alongside any effective `query`, makes the target unusable
(OA31-023). An Operation Object can override the same parameter at Path Item level under
OA31-029.

For a media type other than `application/x-www-form-urlencoded`, write the supplied
parameter value under OA31-062 and OA31-063, JSON as compact text and text as its own
characters. `application/jsonpath` is text here, as OAS §4.12.8 shows. A `multipart/*`
value cannot be sent, since a query has no field to name its boundary.
Append `?` and that content percent-encoded once
under OA31-064. Keep only RFC 3986 unreserved characters as written.
Include no parameter name, equals sign or other pair. This covers every value the media
type admits, including JSON null and the empty string, which gives `?` alone. For example,
`{"a":1}` gives `?%7B%22a%22%3A1%7D` and the text `a[0]=b` gives `?a%5B0%5D%3Db`.
OAS §4.12.4 and Appendix E.4 have a value percent-encoded for its place in a URL when its
media type does not do so itself, and §4.12.8 encodes a JSONPath's `$`, `[`, `:` and `]`. The
losing reading sends the delimiters of a plain-text query as written, but a delimiter and the
same character in data look alike in the text. The cost is that a server that parses its
query as a form sees one name and no pairs in `a%5B0%5D%3Db%26c%3Dd`, sent for the text
`a[0]=b&c=d`. Form content with the members `a[0]` and `c` sends both pairs.

A format can also do its own percent-encoding. OAS §4.12.4 exempts such a media type, and
§4.12.7 leaves a `text/plain` format to its author, so the description does not say which
it is. OA31-024's table and schema also admit `querystringEncoded`, whose only value is `true`.
It says that the content is already encoded. Append it as written, except that an apostrophe is written
`%27` as in OA31-091. The text `a%5B0%5D=b&c=d` then gives `?a%5B0%5D=b&c=d`. Content that
does not match RFC 3986 §3.4's `query`, such as one with a space, a `#` or a `%` that starts
no escape, cannot be sent. The member makes the binding unusable unless the target has a
`querystring` whose type OA31-073 reads as text or as Base64, because the kind writes the
content of every other type itself.

An absent optional parameter contributes nothing. A missing
required value cannot be sent. A value of these types cannot be sent with a Paths key
that supplies a query or with an elected query credential, since appending
a pair changes the single value. For that invocation, an alternative
requiring a query API key is unusable under OA31-098, OA31-100 and OA31-130,
including when offering alternatives after a 401. A JSON object member
does not supply a query API key. An explicit election of an unusable
alternative goes to OA31-100 step 5. Do not silently elect another.
An absent optional parameter of these types leaves any independent query or
credential in place.

For `application/x-www-form-urlencoded`, the supplied parameter value is a
form object serialized under §9.4 of the 3.1
document as changed here, without an outer pair or a second pass of percent-encoding.
In OA31-024's table and schema, `arrayFormat` also admits a `querystring`
member with the same schema as `body`. Its keys name style-branch members of
this form directly. The table and schema also admit `querystringPartMedia`, with the schema
of `partMedia`. When this form is supplied, it makes OA31-078's choices for the form's
media-branch members, and OA32-030's inside them. `partMedia` makes only a body's, whose
members can have the same names. In a target without this form, `querystringPartMedia` makes
the binding unusable.
With no query in the Paths key, OA31-069 and OA31-091 append `?` whenever a form
object is supplied, even when it serializes to zero octets. Where the key supplies
pairs, append any form pairs after them with `&`. An absent optional parameter adds
nothing.
For this form branch an absent required parameter or a supplied non-object, including null, cannot be sent.
A query API key follows the form's pairs, as OA31-069 orders it, and is also sent when the
form is empty or an optional one is omitted. When a form is supplied and OA32-020 finds the
key's name in `properties` itself, OA31-098 applies to that member as to an optional `query`
parameter. A literal pair in the Paths key supplies no form member, which leaves a key of its
name unusable (OA31-098). OAS §4.12.1 bars only `in: "query"` parameters beside the form. The
losing reading takes "the entire URL query string" to leave no room for a key. Other
parameters and credential locations follow the incorporated rules, with the cookie rules in
OA32-015.

**OA32-015 [pin]** A cookie parameter's declared name must be a token, or its
declaration is defective (OA31-023). Each emitted name must also be a token
(OA31-072). In either cookie style this kind follows OAS
§4.12.2.2's explicit ban on `explode: false` over the primitive example in §4.12.6.
`form` keeps OA31-072's one-pair limit and percent-encoding. For `style: cookie`,
`explode` defaults to true. Expand a scalar as one pair, an array as repeated pairs
under the declared name, or an object as pairs under its member names. Pass raw
values without percent-encoding, decoding or automatic escaping (OAS §4.12.2.2
and Appendix D.1). Omit undefined values under OA31-061 in both styles, including
raw null, in preference to the `color=` undefined example. Use OA31-062 for object
order and OA31-072 for the cookie-octet checks and for joining pairs.

**OA32-016 [pin]** OAS §4.12.2.2 now gives `allowReserved` scope in paths and
form-style cookies in addition to OA31-065's cases. In a path value, the reserved
expansion of RFC 6570 §3.2.3 passes reserved characters and valid percent triples
through, subject to OA31-067, OA31-068, OA31-091 and OA31-093. A literal `/`,
`?`, `#`, `[` or `]` in the expansion must be percent-encoded for the path grammar
(OAS §4.8.2, RFC 3986 §3.3), and a literal backslash is encoded as under OA31-064.
In a form-style cookie value, reserved expansion passes reserved cookie-octets and
valid percent triples. The first `=` separates the token name from the value;
any later `=` is data. The one-pair limit means `&` in the value is data too.
A semicolon inside a value is encoded, since it separates pairs in the Cookie field
and is outside cookie-octet (RFC 6265 §4.1.1). Names follow their existing rules. Elsewhere, including query values and form fields, apply OA31-064 to OA31-067
as written.

### 4.4 Media and forms

**OA32-017 [incorporated]** A place OAS declares as a Media Type Object or Reference
Object in a `content` map may refer to a Media Type Object in `components.mediaTypes`
or at another reference target. Follow the reference under OA32-009 and OA32-010 when
the kind uses the object's fields, preserving the containing map's media key. A failed
resolution makes that declaration unusable where it is selected for sending (OA31-023).
See OA32-028 for response keys.

**OA32-018 [incorporated]** In OA31-081's media branch and for a `content` parameter
serialized as a query pair, serialize names and values under the pinned URL Standard
§5.2 and §5.3 as OAS §4.15.3 and Appendix E.4 prescribe. There is no RFC 1866 line
break conversion. An LF, CR or CR LF is encoded as received. The WHATWG references
also replace OA31-081's RFC 1866 explanation of `+` and the media-branch form encoding.
Keep OA31-081's style-branch encoding (OAS §4.12.4 and Appendix C).

**OA32-019 [incorporated]** Use a property's Encoding Object when that property occurs
in the supplied instance, whether or not a schema names it. Ignore unused Encoding
entries. Under OAS §4.14.5.1, apply the Encoding Object separately to each item of a
top-level array member, emitting one value under the member's name per item, in order.
Apply it to the entire value of a non-array member or of an item, even when the
item is itself an array. This selection precedes both branches (OAS §4.15).
OA32-030 applies the kind's omission and style limits.

**OA32-020 [pin]** For named forms, replace OA31-079's schema selection. Inspect the form
schema and all schemas reached through `$ref` or `allOf` (OAS §4.24.4.2). Search each schema
independently for the member's exact `properties` entry and for every `patternProperties`
entry its name matches or, where it has neither, for `additionalProperties` (JSON Schema Core
§6.4, §10.3.2). Read each schema found as if `properties` declared the member with it, also
where OA31-059 reads declared shapes. In the last two keywords `true`, `false` and `{}` say
nothing, so a member with nothing else takes OA31-078's default for no property schema. The
losing reading takes them as schemas without `type`, whose default is
`application/octet-stream` (OAS §4.15.1.1). A request cannot be sent when a supplied member's
schemas depend on a pattern that cannot be evaluated. For an array member,
inspect its applicable property schemas through `$ref` and `allOf`. For each such schema
take the schema at the item's index in `prefixItems`, or that schema's `items` if the
index is beyond `prefixItems` or there is no `prefixItems`. Apply this before inspecting
the selected item schemas through `$ref` and `allOf`. Use OA32-009 for bases and
OAS §4.24.7 for dialect. Keep OA31-079's resource, declaration and interpretation
rules for this inspection, with OA32-005 supplying the default OAS dialect.
An explicit OAS 3.1 dialect also retains its own meaning. A `$schema` outside a
resource root (JSON Schema Core §8.1.1) makes the form unusable.
Read a schema at the same base and dialect only once per search, reusing its reading
where it is reached again and skipping it where it is reached again while still being
read. Intersect applicable `type` constraints for the same value, counting `integer`
within `number`. A schema without `type` gives no type constraint. In reading a member's
or item's type, also inspect each `anyOf` and `oneOf` in the schemas so read, as
OAS §4.24.4.2 permits, reading each entry by this rule. Such a keyword admits the types
at least one entry admits, an entry giving no type constraint or `true` admitting every
type and `false` none, and that union is one more `type` constraint. The keyword is
unambiguous only when every entry gives a type constraint. Otherwise, as with
OAS §4.24.4.2's `anyOf: [{"type": "number"}, {"maximum": 100}]`, it is ambiguous and
gives no type constraint, `contentEncoding` or item schema. An unambiguous keyword's
entries supply their `contentEncoding`, and for an array member the item schemas they
hold, taken as above. Only entries admitting an array supply item schemas, which are
read together as the entries of an `anyOf`, and the keyword supplies none when one of
those entries supplies none. An empty intersection cannot be sent. When the
allowed types imply different defaults, use the type the supplied JSON value selects.
If different defaults remain possible, refuse. For an array member, apply OA31-078's
media defaults to the schema for the selected item instead of using its array row
for the whole property. Under OA31-078, distinguish a schema that admits every type
after this inspection from an absent property schema. OA32-030 gives the default for
a nested array item.
Apply OA31-084 and OA31-085 to any applicable `contentEncoding`.
Unrelated members and unused schemas do not cause refusal. The explicit style
branch selects its encoding without a media default or a `type` intersection.
For styled multipart parts use the schema selection only to apply OA31-084. This is
inspection for serialization within OA31-056's limits on schema validation and coercion.
The kind validates no value, so it holds no validated data to inspect in place of the
schemas, and OAS §4.24.4.2 has it inspect the schemas.

So FastAPI's login form field
`anyOf: [{"type": "string", "pattern": "^password$"}, {"type": "null"}]` admits a string
and `null`, and a supplied string is `text/plain`, as with `"type": ["string", "null"]`,
while `anyOf: [{"type": "number", "minimum": 0}, {"type": "number", "maximum": 100}]`
admits only numbers. Every valid value satisfies the union, so reading it resolves no
ambiguity (OAS §4.24.4.2 forbids resolving one), and an ambiguous keyword leaves the type
open, as a schema without `type` does. The losing reading inspects only `$ref` and
`allOf`, finds no `type` in the FastAPI field, and decodes the string as Base64 under
OAS §4.15.1.1's row for an absent `type`.

**OA32-021 [pin]** In OA31-033's automatic media election, discard excluded
representations only when proposing a concrete type from the remaining usable keys.
For a `patch` target, or where a declared key is a patch document type (§6.3 of the 3.1
document), discard nothing. OA31-033 then considers excluded keys and keys with unusable
values too, so such a key beside one usable key leaves the choice to
`media`, and the kind never infers the patch format from what it can send.
A `query` target, and one named by `additionalMethod`, elect as a `patch` target does, by
OA31-033's step 3 and with OA31-023's exception for `patch` request media. RFC 10008 §2
says that the content of a QUERY and its media type define the query, so two types can ask
two questions. OAS §4.9.1 says nothing about what an additional method's content means,
so the kind cannot tell that its types are equivalent. The cost is that a QUERY offering
one question both as JSON and as a form needs `media` too. The losing reading elects the
one JSON key beside another type, or reads a sole `*/*` as `application/json`. For step 3's
comparison, follow a Media Type Object reference under OA32-017. Keys agree only when
every value resolves and all resolved objects lie in one document, so that their schemas
share a base and dialect. Their `itemSchema` values must also be equal JSON values or all
absent, as their `schema` values must. `prefixEncoding` and `itemEncoding` apply only to
multipart media (OAS §4.14.1) and are not compared.
For either an automatic proposal or explicit `media`, apply OA31-033's specificity
comparison to all well-formed keys, including keys with unusable or excluded values.
For a sole malformed key, explicit `media` selects that entry under OA31-033.
In either case the selected representation must be usable under this kind.
Do not fall back to a less specific key.
When OA31-119 and OA31-120 give final response content in one of the JSON
sequence formats below, frame it into records, the items OAS models as one
ordered array (OAS §§4.14.3.1 and 4.14.3.1.1). For a final 2xx, OA32-034 maps
each record on its own, giving at most one value per record, and never merges them. For a non-2xx that `failure` reads,
the content's one value is that ordered array of all its records, `[]` for zero
records, and OA31-046 and steps 4 and 5 of OA31-117 apply unchanged.
Zero decoded octets frame no records. A response without content under OA31-119
frames none either. It is not a sequence, gives no body value and leaves `$`
undefined. Compare media essences without parameters,
ignoring ASCII case. Read each record as one UTF-8 JSON text under OA31-122,
without a byte order mark.

- For `application/jsonl` ([JSON Lines](https://jsonlines.org/)), each line
  holds one record. Separate lines by LF. The last LF is optional. A record
  ends at its LF, or at the end of complete content for a last line without one.
  A blank line is no JSON value, so it cannot be read.
- For `application/x-ndjson` ([NDJSON §3](https://github.com/ndjson/ndjson-spec)),
  each record ends with LF or CR LF and contains neither CR nor LF. An empty line, with
  nothing before its LF or CR LF, is no record and is ignored. NDJSON §3.2 lets a parser do
  so if it says so, and a server can send one to keep a quiet connection open. The losing
  reading ends such a response at its first empty line.
- For `application/json-seq` and subtypes ending in `+json-seq`, use the
  parser framing in [RFC 7464 §§2.1 and 2.4](https://www.rfc-editor.org/rfc/rfc7464#section-2.1).
  One or more RS octets precede each record. A record ends at the next RS or
  at the end of complete content. A number, boolean or null requires trailing
  JSON whitespace. A final RS without a record is incomplete.

Complete content is content whose exchange completes (OA31-117). A record that
is malformed, or incomplete when complete content ends, cannot be read under
OA31-117. Never skip a bad record or read a prefix of its octets as a value. RFC 7464 §2.1
and §2.3 have a parser go on after a text it cannot parse, but let an application stop
there. This kind stops in every format. The losing reading gives the later records and
hides from the caller that one is missing.
In a non-2xx such a record leaves the whole content unread. In a final 2xx,
OA32-034 governs the values of records framed before it. Framing never depends
on the description. Neither `schema` nor `itemSchema` changes how the response
is read (OA31-118), and OA32-036 keeps their contracts apart.
OA32-037 to OA32-039 read `text/event-stream` content. Other representations in the
sequential-media exclusion are unreadable under OA31-117, even if undeclared.
Other received types follow OA31-118 and OA31-121, with no framing inferred from
`itemSchema`.
For OA31-105, omit an excluded media key from `Accept` when the key itself fixes an
excluded representation. A range never makes an excluded representation readable.

**OA32-041 [pin]** The value of request content in a sequence format is one array holding
its items in order, as OAS §4.14.3.1 requires. These rows come before OA31-073's, compared
as OA32-021 compares media essences, and apply wherever that table does, a `content`
parameter included (OA31-063).

| Media type | Each item | Written as |
| --- | --- | --- |
| `application/jsonl`, `application/x-ndjson` | Any JSON value | Its compact JSON text (OA31-063), then LF |
| `application/json-seq`, or a subtype ending in `+json-seq` | Any JSON value | RS (U+001E), its compact JSON text, then LF (RFC 7464 §2.2) |
| `text/event-stream` | An event object as OA32-038 defines it | The lines below, then a blank line |

An event's lines are its `event`, `data`, `id` and `retry`, in that order. Each member
present gives the member's name, a colon, a space, its value and LF, and `data` gives one
such line for each piece between its LFs. `retry` is written in base-ten digits. An event
that OA32-037 and OA32-038 would not read back as supplied cannot be sent: one without
`data`, with another member, a value of another type or a negative `retry`, with a CR in any
value, an LF in `event` or `id`, or U+0000 in `id`.

These formats are UTF-8 and need no label to say so. OA31-074 governs only a `charset` the
media type declares. In a form or a query, OA32-018 keeps each LF as it is. An empty array
gives content of zero octets. A value that is not an array cannot be sent. JSON Lines makes
the last LF optional and NDJSON requires it, so both end with one. The losing reading sends
one record per input value, which OA31-037's single input value cannot carry.

`itemSchema`, like `schema`, changes nothing about how a value is written (OA31-056). It
gives no framing for a media type outside these rows. OA31-073 then applies as it stands,
and a string for a text type, or Base64 for another type, holds content already framed.

For example, the body `[{"n":1},null]` under `application/jsonl` sends the lines `{"n":1}`
and `null`. The body `[{"event":"add","data":"a\nb"}]` under `text/event-stream` sends the
lines `event: add`, `data: a` and `data: b`, then a blank line.

**OA32-042 [pin]** Content under a `multipart/*` type other than `multipart/form-data` is a
list of unnamed parts. Its value is an array with one item per part, in order (OAS
§4.14.5.2). Any other value cannot be sent, nor can an empty array, since RFC 2046 §5.1.1
requires a part. The losing reading sends an object's members as parts named by a
`Content-Disposition: form-data` field. OAS §4.14.5.3 lets a tool support that older
workaround and expects few to.

An item takes the `prefixEncoding` entry at its index, counted from 0, or `itemEncoding`
where `prefixEncoding` has none. An entry with no item is ignored. An item with no entry
takes the defaults. The item's schemas are those OA32-020 finds for an array member's item,
with the Media Type Object's `schema` in place of the member's, and with `itemSchema` as one
more schema for every item.

- OA31-078 gives the part's media type from that entry and those schemas. An item that is
  itself an array is one part, `application/json` by default, as in OA32-030.
- The part's content is the item under that media type, as for a form part. Text follows the
  request content rules of OA31-036 and OA31-074 instead, since RFC 7578's default charset
  reaches only a form's parts. A null is sent under a JSON type. Under any other, or where
  neither the entry nor a schema gives a type, it cannot be sent, because leaving it out would
  move every later part.
- The part carries `Content-Type`. OA31-084 governs a transfer field and OA32-043 the headers
  its entry declares. It has no `Content-Disposition` unless its entry declares one. `style`,
  `explode` and `allowReserved` are ignored (OAS §4.15.1.2).

Where an item's `contentType` is a list or range, `partMedia` chooses under OA31-078. A key
is the item's index in decimal digits, `"0"` for the first, or `"*"` for every item under
`itemEncoding` that no index names.

An array is also a value of `multipart/form-data`, whose parts then keep its order (OAS
§4.14.5.2). Each item is an object with exactly one member and gives exactly one part. The
member's name is the part's name under OA31-082, and its value is the part, with the entry at
the item's index and the schemas OA32-020 finds for that member in the item's schemas. The
rules above for an array value and a null hold here too. Text and part fields are those of any
form part. In the style branch write the value as OA32-030 writes one item, so a style that
would rename or split it cannot carry it, and a value that the style leaves out (OA31-061)
cannot be sent. The losing reading applies the entry to the whole object, which leaves the
part without a name. The JSON type of the body decides. An array ignores
`encoding`, and an object ignores `prefixEncoding` and `itemEncoding`, since the value holds
none of their items. `partMedia` names positions where the Media Type Object has
`prefixEncoding` or `itemEncoding`, and members otherwise.

The chosen media type gains a `boundary` as OA31-036 and OA31-082 give one to a form, and it
occurs in none of the parts it separates. OA31-136 names files in a
`multipart/form-data` body. Where that body is an array, a key of `filename` is the item's
index in decimal digits. A part without a name takes no file name. OA31-116 compares every `multipart/*`
`Content-Type`, a nested part's included, without its `boundary`, and multipart content at
each level as the same parts in order. A parameter cannot carry such content, since it has no
field to name the boundary.

**OA32-043 [convention]** `partHeaders` in the native request gives the headers of unnamed
parts, which OAS §4.15.1.1 lets an entry's `headers` declare. It is an object. A key is a JSON
Pointer (RFC 6901) into `body` that names the value of an unnamed part, `/0` for the first part
of the body and `/file/0/1` for the second part nested in the first item of the member `file`.
Each value is an object from a header name that the part's entry declares, compared ignoring
ASCII case, to the header's value. In a member map each entry is a slot, and OA31-024's schema
admits it beside `header`. A slot makes the binding unusable when the target's elected request
media type (OA31-033, OA32-021) is not `multipart/*`.

Write a value as a header parameter with that `schema` or `content` is written (OA31-070,
OA31-071), one field on its part. A header without a value, or with an undefined one
(OA31-061), is left out, and the request cannot be sent when the header is required. Nor can it
with a key that names no unnamed part, a name the entry does not declare or two equal names.
`Content-Type` and `Content-Transfer-Encoding` take no value here, and the request cannot be
sent with one. A declared `Content-Type` is ignored, required or not (OAS §4.15.1.1). OA31-084
alone settles `Content-Transfer-Encoding`. Where it settles no coding, the part goes without
that field, required or not, since RFC 2045 §6.1 reads its absence as `7bit`. OA32-026 excludes
a required one whose `enum` lists several codings and not `7bit`. The parts of
`multipart/form-data` take none either, and OA31-083 applies to them, because RFC 7578 §4.8
forbids them other fields. RFC 2046 §5.1 sets no such limit on other parts. The losing
reading leaves a declared header out, and in OAS §4.15.4.7's example the page's links then
lead nowhere.

For example, with the body `["<p>"]`, `{"partHeaders":{"/0":{"Content-Location":
"/page.html"}}}` sends that field on the one part.

### 4.5 Security, Paths and servers

**OA32-022 [pin]** Resolve each Security Requirement key first by exact name in
`components.securitySchemes` of the entry document, even for a requirement in another
document (OA31-022, OAS §6.3). A matching name wins even if it looks like a URI or
its declaration is unusable. Otherwise resolve the key as a URI reference to a
Security Scheme Object from the document containing the requirement (OA32-009,
OA32-010 and OA31-020). For example, with a component named `auth.key`, use
`./auth.key` to refer to a separate resource (OAS §4.30).

Use the key as written for election and credentials (OA31-126), including when it
is a URI reference. Resolving it grants no authority to retrieve a resource or
send credentials. Acquisition follows §5.3 of the 3.1 document. Credentials remain
bound to the request's destination origin (OA31-128).

**OA32-033 [convention]** If a scheme in the effective security declaration needs
a base it lacks or its reference is ambiguous, refuse before
sending. If the only obstacle to resolving schemes is the unavailability
of one or more external resources, and only such resources make some alternative unusable
(OA31-098), apply the following rules instead of automatic
election. These rules do not excuse malformed declarations or waive other
dependencies of the target.

- Require explicit `security` in context. An alternative can be elected here when it is
  usable (OA31-098) and every scheme it names resolves. Requirements with the same set of
  keys are one alternative, whatever their scopes or roles (OA31-097).
- A `security` in context elects the alternative whose complete set of keys it names, when
  that one can be elected. An empty set selects only a declared `{}`.
- When context elects no alternative this way and some alternative that can be elected covers
  the parameters (OA31-098), context is required, and OA31-130's choices are exactly the
  alternatives that do both. When some can be elected and none of them covers the parameters,
  the request cannot be sent. When none can be elected, refuse before sending.
- Apply the usual checks to the elected alternative. Never substitute another.
  Check the form of credentials for resolved schemes under OA31-127 even if
  unelected. A required parameter takes its value as OA31-055 and OA31-098 say.
- Missing credentials are required only for the elected alternative (OA31-130).
  For a first-request 401, consider only that alternative under OA31-124 and
  OA31-125. An anonymous election therefore keeps the 401 as an ordinary response.

Otherwise OA31-097 and OA31-100 continue to apply as modified by OA32-023. That is so with
every scheme resolved. It is also so when each alternative with a missing scheme is unusable
anyway, since the missing resource could not add a choice.

**OA32-023 [pin]** An otherwise usable alternative with a `deprecated: true` scheme can be
elected through explicit context `security`. In step 3 of OA31-100 it is never satisfied and
does not count among the usable alternatives that need credentials. In step 4 a credential held
for it counts as configured, so the kind does not go on anonymously, and step 5 applies. If
every usable alternative needs explicit election for this reason, step 5 applies too. The
choices are then those OA31-130 gives, deprecated ones included. For a first-request 401, an alternative with a deprecated scheme can trigger OA31-124 or appear in
the OA31-125 challenge only if it was explicitly elected for that request. An anonymous first
request with only deprecated credential alternatives therefore takes the ordinary 401 path.
This gives effect to OAS §4.27.1's recommendation and lets a caller select an API's deprecated
scheme.

**OA32-024 [convention]** OAS §4.8.2's path-template grammar has no query or fragment
component. This kind tolerates both in a Paths key under OA31-027 and OA31-091. The evidence
is practice before OAS 3.2 stated a grammar. Box's description (version 2024.0) and the
APIs.guru description of Amazon S3 (2006-03-01), both OAS 3.0, tell operations apart by a
fragment in 19 and 46 keys, and swagger-client 3.28.0 appends a key to the server URL as
written, its query included. The recovery covers these two components alone. The losing
reading makes each such target unusable under a grammar its description predates.
Read component delimiters outside template expressions. Percent-encode literal
characters the URL cannot carry raw as in OA31-091. The path component otherwise
follows the grammar, whose `path-segment = 1*( path-literal / template-expression )`
allows no empty interior segment. Such a segment, a malformed template, a repeated
expression or a backslash makes the target unusable. A `?` or `#` in a path template expression
belongs to the parameter name. Match the name as written before expanding its
value. Neither character in the name starts a query or fragment.

**OA32-025 [convention]** A Server Object whose URL template fails OAS §4.6's
server-url-template grammar or repeats the same server variable is unusable. It
still counts as effective under OA31-023. A caller can elect another usable server or
supply `server.baseUrl`. Add one case to OA31-130's context table. With every effective
server unusable for this grammar defect and no supplied replacement, require context
with `server.baseUrl` before sending.

### 4.6 Exclusions and limits

**OA32-026 [exclusion]** Replace the first row of OA31-132's table with the same
line restriction for 3.2 and keep its other rows. Of the cases it lists without a reason,
drop multipart requests other than form-data (OA32-042) and keep the rest. Add the rows and
cases below. OA31-082 to OA31-085 and OA31-133 govern part
headers and filenames. OAS §4.15.1.1 allows media lists and ranges. OA31-078 governs
`partMedia` for named multipart and URL-encoded members, OA32-014 the choices in a whole
query, OA32-042 those for positions and OA32-030 those for nested content. Check the named Encoding entry
even when the member is absent. OA31-084 applies on the grounds of OAS §4.15.4.2.
When at least one Encoding field applies to the media, `encoding` cannot coexist
with `prefixEncoding` or `itemEncoding` (OAS §4.14.1), including in a URL form used as
a whole query. Once the declaration passes this check, ignore fields inapplicable to the
media. Where none apply, ignore them all (OAS §4.14.5).

| Excluded | Applied by | Reopened by |
| --- | --- | --- |
| Complete or streamed content of the media essences `application/jsonl`, `application/x-ndjson`, `application/json-seq`, any subtype ending in `+json-seq`, `text/event-stream` or `multipart/mixed`. Compare ASCII case-insensitively, ignoring parameters. OA32-041 admits request and parameter content in all of these but `multipart/mixed`, and OA32-042 admits that in a request. OA32-021 admits final response content in the JSON-based sequence formats listed there, and OA32-034 gives a final 2xx at most one value per record. OA32-037 to OA32-039 admit `text/event-stream` content, and give a final 2xx at most one value per dispatched event. | OA32-021, OA32-035, OA32-039, OA31-063, OA31-073 and OA31-121 | For mixed multipart bodies in responses, define framing and the correspondence of parts to values, and say whether OA32-034's cardinality, completion, cancellation and late-failure contract applies. |
| Tunnels (`CONNECT`) and protocol switching. The connection then carries another protocol, which neither the description nor binding data can state in HTTP's terms (RFC 9110 §§7.8 and 9.3.6). | OA32-013 and OA31-117 | A tunnel or upgrade interaction contract |
| Nested `multipart/*` content in a URL-encoded member, which has no place to name a boundary. Nesting below the first level, which OAS §4.15.2 leaves optional. | OA32-019 and OA32-030 | OAS defining multipart content in a URL-encoded field. A demonstrated need for deeper nesting. |
| Ordinary parameters whose `content` is `multipart/form-data`. No parameter has a field to name a multipart boundary. | OA31-063 | OAS defining multipart content in a parameter |
| Sending modeled `application/linkset` outside a request body or header parameter | OA32-032, OA31-063 | Placement-specific encodings of the RFC 9264 representation |
| Optional inspection through `$dynamicRef`, which OAS §4.24.4.2 leaves to each implementation. This kind reads a schema whose type stands only behind it as one without `type`. | OA32-020 | An admitted value mapping with the additional selection and constraint combination rules |
| An encapsulating format such as `multipart/related`, whose support OAS Appendix F.2 does not require. It can hold several documents, each with a base of its own. Source data carries one, and a description in several documents is used through its references or bundled into one (OA31-021). | OA31-010 and OA31-021 | A source representation with a defined document and base for each part |
| An application-assigned default reference base other than the private base of OA32-009. Neither the description nor source data states it, so two hosts could take one relative reference to different places (RFC 3986 §5.1.4). An author states a base in `$self` or `location`. | OA32-009 | An authority that fixes such a base |

Four more cases stay excluded until they are settled, though PB-02 allows no reason to leave
them out. OAS settles how to carry them out, or binding data could state it. This list is
empty when this document is published. By then each case is admitted, or the project's policy
gives a reason for it:

- the parts of a `multipart/mixed` response as one array in order, which OAS §4.14.3.1
  requires (OA32-021);
- `application/x-www-form-urlencoded` content in an ordinary parameter (OA31-063). In a path,
  header or cookie its text meets no query delimiters. In a query it could be encoded again,
  as OA32-030 does for a form inside a form. The whole-query form in OA32-014 is supported;
- a required `Content-Transfer-Encoding` on an unnamed part whose header schema has an `enum` of
  several codings without `7bit`, since binding data could name one (OA32-043);
- modeled `application/linkset` in a path, query or cookie parameter, for which OAS §4.21.2
  gives the text (OA32-032).

**OA32-027 [limit]** OA31-133 applies with two items modified. In its item on a response that
never ends, the sentence on `responseRecords` does not apply, since OA32-034 and OA32-039 give
the values without it. In its cookie item, form or content cookies retain the one-pair limit. A
cookie-style parameter can emit several pairs (OA32-015). A form property schema that admits
every type under OA32-020 takes OA31-078's octet-stream default. Neither Server `name`, Example
Object `dataValue` and `serializedValue`, Tag `parent`, `kind` and `summary`, nor Response
`summary` is read by this kind. Fixed fields and entries in normative maps or patterns are
still checked when used (OA31-023). OAS §5 describes extension fields. Source and binding data
follow OA31-010 and OA31-024.

XML is carried whole, as one string that holds the finished document. The kind does not apply
the XML Object (OAS §4.26), `nodeType` included. The media type alone decides what the string
holds, for sending and for receiving (OA31-073, OA31-121):

- under a `text/*` XML type such as `text/xml`, or an XML type with a `charset` of `utf-8` or
  `us-ascii`, the XML text;
- under any other XML type without a `charset`, plain `application/xml` included, the document's
  octets in Base64.

So `<a/>` received as `application/xml` gives `PGEvPg==`, and received as `application/xml;
charset=utf-8` gives `<a/>`. No call is refused for it, and the declared structure is what is
lost. An operation with ordinary data needs a binding or a caller that writes and reads the
XML, and JSONata does not parse it.

A response in a form type is carried whole in the same way, without its fields. A
Discriminator, `defaultMapping` included, selects no schema, since the kind validates no value
(OA31-056) and OA32-020 reads every alternative.

**OA32-028 [pin]** In OA31-023 and OA31-105, a Response Object without
`description` is usable if its declaration otherwise allows it (OAS §4.17.1).
Resolve Response Object references to discover their `content` keys. Build `Accept`
under OA31-105 and OA32-021. Do not resolve Media Type Object references
just to collect those keys. A broken media value leaves the key available for this
purpose. Decoding still uses the received representation under OA31-118, OA31-121 and
OA32-021.

**OA32-029 [incorporated]** A named `multipart/form-data` Media Type Object
without a `schema` is usable if its declaration otherwise allows it (OAS §4.14.5.1
and §4.15.4). OA31-078 still pins runtime-based defaults where no property schema
exists. For example a scalar string is text/plain there, while OAS §4.15.1.1 lists
application/octet-stream for a schema with absent `type`.

**OA32-030 [pin]** In place of OA31-080's media-only array rule, use OA32-019.
Keep OA31-061's undefined-value handling in the style branch, ahead of OA32-031's test of
the value's type, and OA31-080's null omission in the media branch. Apply OA31-059 after
OA32-019's per-item selection.
OAS §4.14.5.1 requires one encoded value with the original name per array item.
A form that would rename or split that item cannot carry it. If no form can
carry a declared item, the member takes no entry. Omitting that member does not invalidate the
binding. A supplied value for it cannot be sent. This restriction
does not apply to the expansion of a top-level non-array object
member. Under OA31-078's media defaults a nested array at the item level is
`application/json` as one field or part (OAS §4.15.1.1). Keep OA31-081's field and
part order.

A media-branch part whose media type, declared or chosen under OA31-078, is
`application/x-www-form-urlencoded` or `multipart/*`, without `contentEncoding`, holds nested
content. This applies to a named part and to a positional one (OA32-042). Write the part's
value as this kind writes a body of that type, with the nested `encoding`, `prefixEncoding`
and `itemEncoding` in place of the Media Type Object's and with the value's own schemas (OAS
§4.15.2). In a part, a nested URL form takes no leading question mark and no second
percent-encoding pass, and nested content has no synthesized filename. An array on a named
outer member still contributes one part per non-null item. The same request limits apply
across all parts and fields. OA32-026 limits deeper nesting.

A member of a URL-encoded form, in a body or a whole query (OA32-014), holds a nested URL form
in the same way. OAS §4.12.1 has a whole query use Encoding Objects as a body of that type
does. The nested form is one text value, which the outer form encodes again under OA32-018,
since OAS §4.15.3 has it percent-encode what complex objects were serialized to. So `{"o":{"a":"1","b":"2"}}` sends
`o=a%3D1%26b%3D2`. The losing reading takes OAS §4.12.4 and Appendix E.4 to exempt a type that
already percent-encodes, but the nested `&` would then end the member. Such a member cannot
hold `multipart/*` content, since it has no place to name a boundary (OA32-026).

Where nested content needs a choice of its own, the `partMedia` value of the outer member or
position is an object with `partMedia`, `arrayFormat` or both and, only where the outer
`contentType` is a list or range, the member `media`. They hold what binding data's members
hold for a body: `media` the outer type, `partMedia` the nested choices, as strings under
the keys of OA31-078 or OA32-042, and `arrayFormat` the entries of `arrayFormat.body`, for the
style-branch members of a nested form. OA31-059's rules on required and needless entries
apply to that form. OA31-024's schema admits that object beside a string.
Without a `media` that the outer list or range needs, that choice is not made, and OA31-078
applies. A `media` beside one concrete type, an empty `partMedia` or `arrayFormat`, or an
object for a member or position without nested content makes the binding unusable.

For example, where the member `file` declares `multipart/mixed` and one JSON
`prefixEncoding` entry, `{"file":[[1]]}` contributes one named part with one inner part,
and `{"file":[1]}` supplies a number where that part requires an array and cannot be sent.

**OA32-031 [pin]** Apply the location, style and value types in OAS §4.12.3 to
schema-based parameters under OA31-058 and OA31-070, and the query combinations to
the Encoding style branch under OA31-076, with the OA31-059 readings below.
A forbidden effective parameter declaration
is defective under OA31-023. A supplied value of a type the selected style does not
admit cannot be sent. A forbidden style or style/type combination for a used
Encoding Object makes the selected form unsendable for that invocation, whether it
is the request body or the whole query. The invocation cannot send a partial form
by dropping the offending member. Unused Encoding entries are ignored under
OA32-019. Media selection still follows OA32-021.
Under OA32-019 the table applies to each item of a top-level array member. A
scalar item therefore cannot use `spaceDelimited` or `pipeDelimited`, which only
admit an array or object. This follows OAS §4.14.5.1's per-item rule. The other
reading would apply the style to the whole array as under OA31-076 in 3.1.
For `deepObject`, OAS §§4.12.2.2, 4.12.6 and 4.15.1.2 give the same effect
to omitted, false and true `explode`. The table admits only an object there, so a
supplied primitive or array cannot be sent, as a parameter or, after per-item selection,
as a form member. A declared shape of such a value takes no `arrayFormat` entry and does
not make the binding unusable. The losing reading keeps OA31-059's `name=value` for a
primitive, which OAS 3.1.2 leaves undefined and OAS 3.2.1 does not permit. Within the
object, apply OA31-059 to nested arrays and objects, whose representation the table leaves
undefined, also in a form member. OA31-061 governs
undefined values. The undefined column gives `empty` for matrix and
label, and `color=` for form and cookie.

**OA32-032 [incorporated]** A header parameter named `Link` (ASCII case-insensitive)
cannot use `application/linkset+json` content (OAS §4.21.2). Treat that as a
defective declaration under OA31-023. Compare these media by essence.
`application/linkset+json` uses ordinary JSON carriage in a body. OAS §4.21.2
requires conversion to RFC 9264 syntax when sending modeled `application/linkset`.
For a request body or header parameter the logical value is the RFC 9264 §4.2
JSON model. Send one RFC 9264 §4.1 representation without line breaks. Emit a
link for each target in context and target array order, preserving its relation,
explicit anchor and target attributes. Do not invent an absent anchor. Encode
internationalized attributes per RFC 8187. For a header use that text as the field
value, without a media label. Other placements remain excluded by OA32-026.
A value that cannot be represented without loss cannot be sent.
Received text-format linksets still use OA31-121's opaque correspondence; OA31-123
exposes allowed received field lines without interpreting Link and omits Set-Cookie.

### 4.7 Where the two texts agree (informative)

- Both texts put the feature set in `major.minor`, accept JSON and YAML descriptions,
  treat HTTP field names as case-insensitive, and resolve fragments into JSON or YAML
  with JSON Pointer as the recommended mechanism.
- Paths remain exact selectors in this kind. HTTP path templating and concrete-path
  precedence are the same. Path Item `$ref` conflicts still leave a choice to tooling.
- Ordinary styles keep the inherited serialization within the combinations listed by
  OAS, with the `deepObject`, cookie, reserved expansion and named array item changes
  above. Whole-query presence is independent of the number of emitted pairs.
- Both texts leave request media specificity, response status ranges and `default`,
  server fallback and variables, and entry-document implicit security connections
  in place. The response view still uses the received representation, subject to the
  explicit sequential media limit.
- Examples, documentation and link annotations never supply request or output data.
  The added metadata, registries, syntax examples and schema validation guidance add
  no operation behavior here. JSON Schema remains based on Draft 2020-12.

### 4.8 Sequence values, mappings and lifetimes

**OA32-034 [convention]** For a final 2xx whose content OA32-021 frames as a JSON
sequence, `output` applies to one response view per record, in record order. The view's
`$` is that record's JSON value as it is, an array only when the record is one. Its `$status`
and `$headers` are those of the final response, the same for every record (OA31-123).
The losing reading puts each record in an array of one, because OAS §4.14.3.1 models the
content as one array. That array holds the content's items. How many values a response gives
says nothing about the shape of one of them.
Records are never merged into one view or value, and never split, reordered or
deduplicated. Zero records give no view. Every other final 2xx, apart from
event-stream content under OA32-039, gives exactly one view under OA31-123, its `$`
undefined without content. Non-2xx responses keep OA31-046 and
OA31-117 unchanged. A string `failure` is evaluated once, and an array `failure` gives
at most one value, both over the complete content as OA32-021 reads it.

Each view gives at most one output value under OA31-045.

- Without `output`, a view whose `$` is defined gives that value, and a view whose `$`
  is undefined gives no value.
- A member map gives one object per view. Its `body` member holds the view's `$`, and is
  omitted when `$` is undefined. `"*"` places the members of a record that is an object, and
  a record of any other type completes with `openbindings.openapi.response` (OA31-045).
- An `output` expression gives one output value for each view whose result is defined,
  whatever JSON value that is, `null`, `false` and `[]` included. An undefined result
  gives no value for that view alone, and later records still apply.

The end of the content adds no evaluation of `output`. It can end a last JSON Lines or
RFC 7464 record under OA32-021, and that record's view is mapped like any other. With
zero records `output` is never evaluated. In the table every case succeeds, and every
status other than 204 is 200.

| Final 2xx | Views, by `$` | Without `output` | `{"body": "b"}` | `"$status"` |
| --- | --- | --- | --- | --- |
| No content under OA31-119, such as a 204, whatever its `Content-Type` | One, undefined | No value | `{}` | `204` |
| A JSON sequence of zero records, such as `application/jsonl` with zero decoded octets | None | No value | No value | No value |
| A JSON sequence whose one record is `null` | One, `null` | `null` | `{"b":null}` | `200` |
| A JSON sequence of the records `1` and `[2]` | Two, `1` then `[2]` | `1`, `[2]` | `{"b":1}`, `{"b":[2]}` | `200`, `200` |
| `application/json` content `null`, `[]` or `[1,2]` | One, that value | That value | `{"b":null}`, `{"b":[]}` or `{"b":[1,2]}` | `200` |

Timing. A record's view is available once OA32-021 ends the record. Its value is given
without waiting for later records or for the end of the content, where the transport delivers
content as it arrives. A transport that gives only the complete content still
yields one view per record, each mapped on its own. The count is a property of each
received response. The description, its declared media and this kind fix no number of
values, promise nothing about when the server sends records or the transport delivers
them, and add no cardinality member to the operation.

For these responses, OA31-037's cells read as follows. Its other cells are unchanged,
and OA31-040's success carries zero or more output values. The value of which OA31-006 speaks
is then each of these values, in order.

| Cell | A final 2xx JSON sequence |
| --- | --- |
| Output cardinality and ordering | Zero or more values, at most one per record, in record order |
| Partial output and late failure | A value may be emitted before the outcome is known. Emitted values stand after a later failure, and no value follows the outcome |
| Completion | Exactly one outcome of OA31-040 after the last value. Success when complete content ends and every record has been mapped |
| Cancellation | At any point. Emitted values stand, no further value is owed, and a sent request's effects may have happened |

Late failure. Checks that precede content, such as `responseMedia` under step 6 of
OA31-117, are decided before any view, and so ahead of a cut (step 1 there). After values
may have been emitted, each of these completes the invocation, and the record it concerns
gives no value.

- A record that cannot be read under OA32-021, including content OA31-120 cannot
  decode, a number OA31-122 cannot hold and a record past a depth bound, completes with
  `openbindings.openapi.response`.
- An `output` evaluation that fails (OA31-052) completes with
  `openbindings.openapi.response`.
- A transport failure, truncation or a size bound that stops the content completes as an
  exchange failure (OA31-117), and a
  record not yet ended under OA32-021 gives no value.

Every value emitted before the failure stands, and a failure never removes or alters
one. When the transport hands over the received part of a cut-off body, as it arrives, at
the end or both, each record that ended in it is mapped as above, in order and once, up to
the first failure. If none fails, the invocation then completes as an exchange failure.
The first failure in content order decides the outcome, ahead of step 1 of OA31-117. So a bad
record before the cut completes with `openbindings.openapi.response`, whether the transport
hands over the content in pieces or whole. A record can fail this way only once it has
ended. What the cut leaves unended gives neither a value nor a failure of its own.
A host that ends the exchange itself, at a deadline for example, may stop mapping there, and
no record after that point gives a value. The kind requires no value for a record whose
octets the transport withheld or rejected, and demands no delivery after cancellation or
without downstream capacity.
The kind identifier carries no record, count or position (OA31-040). A sequence that
never ends keeps the invocation open, and its emitted values stand (OA31-133).

No implicit replay. OA31-038 and OA31-039 permit a repeat only of a request to which no
response was received. A sequence response, its late failure or its cancellation is
never the occasion to resend the request, send another, resume, or emit a value again.
The kind does not deduplicate or paginate (OA31-133). Host bounds (OA31-112) remain a
separate policy and enter no value, and nothing a host is told does (OA31-040).

**OA32-035 [convention]** A configured `input` applies once per logical input value,
never per response record or output value. A sequence response, or the values it has
given, never causes `input` to be evaluated again.

Separately, OA31-041's construction without an input value is unchanged. An absent
`input` gives `{}`, a member map supplies only its constant slots, and a string sees `$`
undefined, an undefined result giving `{}`. OA31-037's request limits are unchanged too.
There is at most one input value, a second one is refused before sending, the request is
formed once input closes, and request content is written whole from that value, all
records of a sequence included (OA32-041). No input value streams into request content,
and this kind defines no upload of several values. Records that arise only while the
request is being sent are therefore outside it.

Where the exchange and the protocol support it, an early final 2xx or a first output value
does not by itself end the sending of request content. Sending ends when the request content
is rejected, on cancellation, or on a completion that precludes further sending. Without that
support, whether the rest of the request content is sent once a final response has begun is
the host's (OA31-112). Cancellation follows OA31-037.

**OA32-036 [convention]** Three contracts stay distinct. For a sequential Media Type
Object, `schema` constrains the complete content as one array of all its items, and
`itemSchema` constrains each item (OAS §§4.14.1, 4.14.3.1 and 4.14.3.1.1). The
operation's output contract constrains each value OA32-034 emits for a final 2xx.
Unmapped, that value is the item itself, which `itemSchema` describes. `schema` as written is
not the per-value contract. Applied to each value, it would impose sequence-wide
constraints, so that `type: array` would reject every item that is no array. With
`output` configured, the per-value contract is that of the mapping's results. For a non-2xx that `failure` reads, `$` is the complete
content as one array, which `schema` describes as written.

Constraints that `schema` places on a 2xx sequence as a whole, such as `minItems`,
`maxItems`, `uniqueItems`, `contains` and position-dependent `prefixItems`, do not in
general carry over verbatim to each value, and an emitted value neither carries them nor
shows them met. Some may still imply a property of a value, and this kind neither
derives nor excludes one. `schema` can also constrain items, as through `items`, and
some of its item constraints depend on the whole sequence. This kind does not sort them
into per-item and sequence-wide ones.

This kind's realization of an operation never batches values implicitly. It does not
merge records into one value, or hold values back, to meet such a constraint, and does
not present one as a constraint on each value. Nor does it rewrite or weaken an authored
operation `output` schema, which keeps its meaning as a per-value contract, to admit
what a sequence gives. Its author may still edit that schema explicitly. This kind
prescribes no per-value schema derived from `schema` or `itemSchema`. Whether and how a
tool states one is its own. As OA31-118 provides, none of this validates a response or
changes how it is read.

### 4.9 Event streams

**OA32-037 [incorporated]** Response content that OA31-117 reads (OA31-119) and whose media
essence is `text/event-stream`, compared ASCII case-insensitively and ignoring
parameters, is parsed as the HTML Standard's event stream, as OAS §4.14.4 requires.
Remove content codings first
(OA31-120). Decode the octets with the Encoding Standard's UTF-8 decode, which removes
one leading byte order mark and replaces each invalid sequence with U+FFFD. A later
U+FEFF is an ordinary character. Event streams are always UTF-8, so no `charset`
parameter is read, and OA31-121's text row does not apply. A line ends at CR LF, at an
LF, or at a CR not followed by LF. Then read each line in order, as "Interpreting an
event stream" does.

- A blank line dispatches the block of lines read since the previous blank line or the
  start of the content.
- A line starting with `:` is a comment and is ignored.
- Otherwise the field name is the text before the first `:`, and the field value the
  text after it, less one leading U+0020 if present. A line without `:` is a field
  name with the empty value. Field names compare case-sensitively.
- `data` appends its value to the block's data. `event`, and an `id` or `retry` that is
  valid, replace any earlier value of that field in the block. An `id` value containing
  U+0000 is invalid. A `retry` value is valid when it is one or more ASCII digits, as
  OA32-038 decides for the empty value. Every other field is ignored, and an invalid
  field changes nothing.

When complete content ends, a block not yet dispatched is discarded and gives nothing,
whether or not its last line ended. This differs from OA32-021's JSON sequences, where
the end of the content can end a last record and an unended record is unreadable.
Parsing never depends on the description. Neither `schema`, `itemSchema` nor a
`contentMediaType` or `contentSchema` for a field changes how the content is read
(OA31-118).

**OA32-038 [pin]** Each dispatch whose block holds at least one `data` field gives one
event object. A dispatch whose block has no `data` field, including a blank line ending
no fields, gives none, as HTML's dispatch creates no event when the data buffer is
empty. The event object has exactly the members its own block supplied, from these
four:

| Member | Present when the block has | Value |
| --- | --- | --- |
| `data` | Always, as the block has one or more `data` fields | A string, the values joined with LF in order, with no trailing LF. It stays a string when it is JSON text, which an `output` can read with `$json(data)` (OA31-143). |
| `event` | An `event` field | A string, the last such value, the empty string included |
| `id` | A valid `id` field | A string, the last valid value, the empty string included |
| `retry` | A valid `retry` field | An integer, the exact base-ten value of the last valid digits, leading zeros allowed |

So `data` with no colon gives `{"data":""}`, while a block of `event: ping` alone gives
no object. As OAS §4.14.4 requires, `retry` is the only member that is not a string. HTML and
OAS leave these points open for this correspondence, and the kind decides them:

- An absent or empty `event` stays absent or `""`. The losing reading supplies
  `message`, the type an `EventSource` dispatches.
- An `id` appears only in the event object of the block that supplied it. The losing
  reading supplies HTML's last event ID, which persists across events and across blocks
  that dispatch nothing.
- `retry` is a datum of its block, not stream state. A `retry` in a block without `data`
  is discarded with that block. The losing reading carries the reconnection time to
  later events.
- An empty `retry` value is invalid. The losing reading takes the empty string as
  consisting only of digits, giving `0`.
- A CR at the end of complete content ends its line, so `data: a` CR CR dispatches. The
  losing reading holds a final CR to await a possible LF, then discards the block.
- A block with `event`, `id` or `retry` but no `data` gives no item. The losing reading
  models it as an item of the sequence OAS describes, which OAS does not decide.

An implementation that cannot hold an exact `retry` value of an event object completes
with `openbindings.openapi.response` when that event would be mapped, the alternative
OA31-122 permits for numbers. A value in a block that gives no event object is never
held.

**OA32-039 [convention]** For a final 2xx with `text/event-stream` content, OA32-034
applies with each event object of OA32-038 in place of a record, in dispatch order. Each
event object gives one view whose `$` is that object, with the final
response's `$status` and `$headers`. `output` applies once to each view and gives at most
one value. Without `output` the value is the event object. A member map's `body` holds
it, and `"*"` places its members. Zero
event objects, including zero decoded octets and content of comments and blocks without
`data`, give no view, and `output` is not evaluated. A response without content under
OA31-119 is not a stream and keeps OA32-034's one view with `$` undefined. An event's
view is available once its dispatch occurs. OA32-034's timing, completion,
cancellation, late failure and no-replay rules apply, and OA32-035 and OA32-036 apply
with the event object as the item.

Every decoded line parses, so an event stream has no malformed record. Its late failures
are a content coding that does not decode (OA31-120), a `retry` the implementation
cannot hold (OA32-038), a failed `output` evaluation (OA31-052), and a transport failure,
truncation or a size bound that stops the content, under which a block not yet dispatched gives no value.

For a non-2xx that `failure` reads, the content's one value is the array of all its event
objects in dispatch order, `[]` when there are none, as OA32-021 reads a JSON sequence.
OAS §4.14.3.1 requires a sequential type to be treated as such an array, and names this
one. OA31-046 and OA31-117 are otherwise unchanged. The losing reading leaves the content
unread and hides from the caller why the server refused. This rule adds no binding
data member. `responseMedia` and the mapping members keep their meaning.

**OA32-040 [limit]** The kind reads one response per invocation. The end of complete
event-stream content completes the invocation with success after its last value,
whatever the stream's fields say. The kind does not reconnect. It sends no request
beyond the redirects OA31-113 to OA31-115 follow and the repeats OA31-038 and OA31-039
permit, all before a final response, and none after a final response or cancellation,
so none after a value, truncation or a late failure. It does not wait for a `retry`
time, resume after an `id`, derive a `Last-Event-ID` from received events, or drop an
event as a duplicate. A `Last-Event-ID` the caller supplies through a header parameter
the operation declares is sent as any other, where the request rules otherwise permit.
`id` and `retry` are values for the caller, who may make a new invocation with its own
input. `EventSource` reconnection, its reconnection time and its last event ID are not
part of this kind's contract, and its restriction to status 200 does not apply. OAS asks for
no reconnection. A reconnection is another request, which OA31-038 and OA31-039 do not permit
once a response has arrived, and which the caller can make.

### 4.10 Grounds of the event stream rules (informative)

| Matter | OAS 3.2.0 and 3.2.1 | HTML and Encoding Standards | This kind |
| --- | --- | --- | --- |
| What an item is | Events parsed under HTML, with `itemSchema` describing each. Fields keep HTML's value types, `retry` an integer and untyped fields strings | No item model. Dispatch creates DOM events | One event object per dispatch with `data`. One view per object, its `$` the object itself (OA32-038, OA32-039) |
| Decoding | Defers to HTML | UTF-8 decode, one leading BOM removed, invalid sequences replaced, no other encoding | Adopted. Displaces OA31-121's text row for this media |
| Lines, comments, fields, one optional space | Defers to HTML | Stated | Adopted (OA32-037) |
| `data` | A string, with `contentMediaType` or `contentSchema` available to describe JSON | Lines joined with LF, final LF removed | Adopted. Read as JSON only where `output` calls `$json` (OA31-143) |
| `event` | A string | Last value. Empty or absent dispatches `message` | Present only as supplied, `""` included, never `message` |
| `id` | A string | Persists across events. A value with NUL is ignored | Only the supplying block's value. Invalid values ignored |
| `retry` | An integer | ASCII digits set the reconnection time | The block's exact integer. Empty is invalid. No timer |
| Block without `data` | Silent | No event, though `id` and `retry` still update state | No object, and its fields are discarded |
| End of content | Silent | Pending data discarded, then the `EventSource` reconnects | Pending block discarded. Success, no reconnection (OA32-040) |
| Status | Silent | `EventSource` accepts only 200 | Any final 2xx. A non-2xx that `failure` reads gives one array of all event objects |
| Cardinality, timing, failure | §§4.14.3.1 and 4.14.3.1.1 model items as one ordered array | Silent | OA32-034 by convention |

Ambiguous points decided here are listed in OA32-038 with their losing readings. The
HTML and Encoding Standards are read at the source commits OA32-005 names. The OAS column
cites §4.14.4 unless it names another section.

## 5. Rules

Each row names one rule, its provenance, its OAS 3.2.1 grounds and the rules of the
3.1 document it incorporates, replaces, changes or applies. A blank ground denotes
a convention of OpenBindings or of the kind.

| Rule | Label | OAS 3.2.1 | Incorporated rules |
| --- | --- | --- | --- |
| OA32-001 | convention | | Replaces OA31-001 |
| OA32-002 | convention | §2.1 | Replaces OA31-002 |
| OA32-003 | convention | | Incorporates OA31-003 to OA31-136 and OA31-143 |
| OA32-004 | convention | | Extends OA31-004 |
| OA32-005 | convention | §4, §4.9.1, §4.15.3, §4.24.1, §4.24.7, Appendix E.4 | Changes OA31-008 and OA31-009 |
| OA32-006 | convention | As its table gives | Redirects incorporated OAS citations |
| OA32-007 | convention | §4.1.1 | Changes OA31-010 |
| OA32-008 | pin | §2.1, §3.1 | Changes OA31-012 and replaces OA31-013 |
| OA32-009 | pin | §4.1.1, §4.1.2.2.1, Appendix F.4 | Changes OA31-011, OA31-016 and OA31-018 to OA31-020 |
| OA32-010 | pin | §4.1.1, §4.1.2.1, Appendices F and G | Changes OA31-017 and OA31-019 to OA31-021. Applies OA31-007 and OA31-023. |
| OA32-011 | incorporated | §4.5.1 and §4.5.2 | Changes OA31-090. Applies OA31-094 and OA31-095. |
| OA32-012 | pin | §4.9.1, §4.10.1 | Changes OA31-024, OA31-026 and OA31-055. Applies OA31-038, OA31-113, OA31-114 and OA31-124. |
| OA32-013 | pin | §4.9.1 | Changes OA31-024 to OA31-026, OA31-028, OA31-038 and OA31-124. Applies OA31-023 and OA31-039. |
| OA32-014 | pin | §4.12.1, §4.12.2.2, §4.12.2.3, §4.12.4, §4.12.7, §4.12.8, §4.15.3, Appendix E.4 | Changes OA31-024, OA31-029, OA31-053 to OA31-055, OA31-063, OA31-069, OA31-078, OA31-091, OA31-098, OA31-100 and OA31-130. Applies OA31-059, OA31-073 and OA32-030. |
| OA32-015 | pin | §4.12.2.2, §4.12.3, §4.12.6, Appendix D.1 | Changes OA31-058 and OA31-072. Applies OA31-061 and OA31-062. |
| OA32-016 | pin | §4.12.2.2, §4.12.4, Appendix D.1 | Changes OA31-064 and OA31-065. Applies OA31-067, OA31-068, OA31-091 and OA31-093. |
| OA32-017 | incorporated | §4.7.1, §4.12.2.3, §4.13.1, §4.17.1, §4.21.1.3, §4.23 | Applies OA31-019, OA31-023, OA31-033, OA31-063, OA31-118 and OA31-121 |
| OA32-018 | incorporated | §4.12.4, §4.15.3, Appendix E.4 | Changes OA31-063 and OA31-081 |
| OA32-019 | incorporated | §4.14.5.1, §4.15.1.2 | Changes OA31-076 to OA31-080 |
| OA32-020 | pin | §4.15.1.1, §4.24.1, §4.24.4.2, §4.24.7 | Changes OA31-078 and OA31-079. Applies OA31-056, OA31-059, OA31-084 and OA31-085. |
| OA32-021 | pin | §4.9.1, §4.13.1, §4.14.3, §4.14.5, §4.17.1 | Changes OA31-023, OA31-033, OA31-105 and OA31-121. Applies OA31-046, OA31-117 to OA31-120 and OA31-122, and OA32-037 to OA32-039. |
| OA32-022 | pin | §4.1.2.2, §4.1.2.3, §4.30, §6.3, Appendix G.3 | Changes OA31-022. Applies OA31-020, OA31-126 and OA31-128. |
| OA32-023 | pin | §4.27.1 | Changes OA31-100, OA31-124, OA31-125 and OA31-130 |
| OA32-024 | convention | §4.8.2 | Changes OA31-027 and OA31-091. Applies OA31-023. |
| OA32-025 | convention | §4.6 | Changes OA31-090 and OA31-130. Applies OA31-023 and OA31-088. |
| OA32-026 | exclusion | §§4.9.1, 4.14.1, 4.14.3 to 4.14.5, 4.15.2, 4.15.4.1, 4.15.4.2, 4.21.2 and 4.24.4, and Appendix F.2 | Changes OA31-132. Applies OA32-009, OA32-034, OA32-035, OA32-039 to OA32-042, OA31-021, OA31-037, OA31-040, OA31-063, OA31-073, OA31-078, OA31-082 to OA31-085, OA31-117 and OA31-121. |
| OA32-027 | limit | §4.5.1, §4.12.3, §4.17.1, §4.19, §4.22, §4.24.4.2, §4.25, §4.26, §5 | Changes OA31-133. Applies OA31-010, OA31-023, OA31-024, OA31-027, OA31-056, OA31-073, OA31-121 and OA32-020. |
| OA32-028 | pin | §4.17.1 | Changes OA31-023 and OA31-105. Applies OA31-118 and OA31-121. |
| OA32-029 | incorporated | §4.14.5.1 and §4.15.4 | Applies OA31-023, OA31-073 and OA31-078 without a required schema |
| OA32-030 | pin | §4.12.1, §4.12.4, §4.14.5.1, §4.15.1.1, §4.15.2, §4.15.3 and Appendix E.4 | Changes OA31-024, OA31-059 and OA31-076 to OA31-080. Applies OA31-061, OA31-081, OA32-018 and OA32-042. |
| OA32-031 | pin | §§4.12.2.2, 4.12.3, 4.12.6, 4.14.5.1 and 4.15.1.2 | Changes OA31-058, OA31-059, OA31-061, OA31-070, OA31-076 and OA31-077. Applies OA31-023. |
| OA32-032 | incorporated | §§4.21.2 and 4.21.3 | Limits OA31-063, OA31-071 and OA31-073. Applies OA31-023, OA31-121 and OA31-123. |
| OA32-033 | convention | §4.30 and §6.3 | Changes OA31-023, OA31-097, OA31-100, OA31-124, OA31-125 and OA31-130. Applies OA31-055, OA31-098, OA31-127 and OA31-128. |
| OA32-034 | convention | §4.14.3.1 and §4.14.3.1.1 | Changes OA31-006, OA31-037, OA31-040, OA31-045, OA31-117 and OA31-123 for final 2xx responses. Applies OA31-038, OA31-039, OA31-046, OA31-052, OA31-112, OA31-118 to OA31-122 and OA31-133. |
| OA32-035 | convention | | Applies OA31-037, OA31-041 to OA31-044, OA31-112 and OA32-041 |
| OA32-036 | convention | §§4.14.1, 4.14.3.1 and 4.14.3.1.1 | Applies OA31-118 |
| OA32-037 | incorporated | §4.14.4, with the HTML and Encoding Standards | Changes OA31-121 for this media. Applies OA31-118 to OA31-120. |
| OA32-038 | pin | §4.14.4, §4.14.1 | Applies OA31-118 and OA31-122 |
| OA32-039 | convention | §§4.14.3.1 and 4.14.3.1.1 | Changes OA31-006, OA31-037, OA31-040, OA31-045, OA31-117 and OA31-123 for final 2xx event streams, as OA32-034, and OA31-121 for a non-2xx. Applies OA32-034 to OA32-036, OA31-046, OA31-052, OA31-119 and OA31-120. |
| OA32-040 | limit | | Extends OA31-133. Applies OA31-037 to OA31-039 and OA32-034. |
| OA32-041 | pin | §§4.14.1, 4.14.3.1, 4.14.4 and 4.14.6.2 | Changes OA31-063 and OA31-073. Applies OA31-037, OA31-056, OA31-074, OA32-018, OA32-019, OA32-037 and OA32-038. |
| OA32-042 | pin | §§4.14.1, 4.14.5.2, 4.14.5.3, 4.15.1.1 and 4.15.1.2 | Changes OA31-024, OA31-063, OA31-073, OA31-074, OA31-078, OA31-082, OA31-116 and OA31-136. Applies OA31-036, OA31-083, OA31-084, OA32-020 and OA32-030. |
| OA32-043 | convention | §4.15.1.1, §4.15.4.7 | Changes OA31-024, OA31-053, OA31-054 and OA31-083. Applies OA31-055, OA31-061, OA31-070, OA31-071, OA31-084 and OA32-042. |

## 14. Realization through the project's interfaces (informative)

When every effective server is unusable for a grammar defect (OA32-025), the challenge
asks for `server.baseUrl`.

Pull keeps a member that no form can carry under OA32-030 in the offered
operation, discloses that a supplied value cannot be sent and writes no
`arrayFormat` entry for it.

When OA32-033 requires a choice, a host can also say which scheme it left out and why, such
as a document it could not retrieve.

A host can supply `{"security":["auth.key"]}` in the context for this binding,
with a credential for the destination origin, as in Q32-163. It can do this
without exposing the service's security scheme to the application. The operation
and its input are the same when the host elects anonymous access in Q32-164.

For a 2xx declaring a JSON sequence key, any output schema pull writes describes each
emitted value under OA32-036, and pull discloses the constraints of `schema` that bind
only the complete sequence. Whether it writes such a schema, and how, is its own. Where the same response also declares a non-sequence key, such as
`application/json`, pull says that each received response's media decides whether
it gives one value or one per record. It infers no operation cardinality from either.

For a 2xx declaring `text/event-stream`, the same holds with the event object of OA32-038 as
the item. An `itemSchema` there describes the event object, which is the emitted value when
there is no `output`. Pull discloses that `data` arrives as a string even where the declaration
gives it a `contentMediaType` or `contentSchema`, names `$json(data)` for events whose text is
JSON (OA31-143), and discloses that `id` and `retry` drive no reconnection (OA32-040).

For XML content, and for a response in a form type, pull describes a string and says that the
declared structure is not applied (OA32-027).

For a multipart body with unnamed parts, pull describes an array whose items are what
`prefixItems`, `items` and `itemSchema` describe (OA32-042). It offers the headers their entries declare through `partHeaders` (OA32-043). For a request body in a sequence format, pull describes an array whose items are what
`itemSchema` and the `items` of `schema` describe (OA32-041).

Where the host's HTTP stack supports it, the request and the response have independent
lifetimes, and an implementation keeps the progress of input and of the response apart. The
response, and with it OA32-034's values, can begin before the request content has been
completely sent, and can continue after it (OA32-035). A completed write, a status or an
emitted value does not by itself show that the server read or consumed every octet of the
request content, though a response may explicitly acknowledge facts of the application.
Emitting a value establishes nothing about whether the caller consumed it.

In the binding invoker's realization, OA32-034's values are output values delivered
in record order, and OA32-039's in dispatch order. A later `openbindings.openapi.response` error,
`ERR_EXECUTION_FAILED` or `ERR_CANCELLED` follows them without retracting them, and
carries no record or count. The project interfaces define how values are delivered
and consumed, and this kind asserts nothing about consumption.
