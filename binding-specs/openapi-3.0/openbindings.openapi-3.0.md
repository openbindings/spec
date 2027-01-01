# `openbindings.openapi-3.0` kind

**Status: unpublished candidate.** This document defines the candidate kind
`openbindings.openapi-3.0@1`. The project has not published it under the
[binding-specification lifecycle](../README.md#publication-lifecycle), so it changes in
place ([PB-03](../PROJECT-POLICY.md#pb-03-published-meaning-and-revisions)), and the
identifier names nothing an implementation may claim. Until publication, implementations
use private kind strings of their own, so a stored document cannot change meaning when
this text does.

## 1. Status and identifier

**OA30-001 [convention]** A source of this kind carries or addresses an OpenAPI 3.0
description, and a binding naming it identifies one operation in it; this document gives
their data meaning (OpenBindings §6).

**OA30-002 [convention]** The candidate identifier is `openbindings.openapi-3.0@1`, spelled
as [PB-01](../PROJECT-POLICY.md#pb-01-exact-project-identifiers) prescribes. The kind covers
the OpenAPI 3.0 line alone, as OAS §4.1 puts the feature set in `major.minor`; other lines,
OpenAPI 2.0 and 3.1 included, are outside it (OA30-025).

## 2. Incorporation and authorities

**OA30-003 [convention]** This document incorporates the
[OpenAPI 3.1 kind document](../openapi-3.1/openbindings.openapi-3.1.md), called the 3.1
document here, as it stands at commit `4224b8377609` of this repository: the revision whose
bytes have SHA-256
`196c3202f8aa50469b8f15c8ab69a29c3e844ec3a0741f08a7fa275c4f285926`. Its rules OA31-003
to OA31-143, with the definitions, tables and schemas they contain, are rules of this
kind, except where a rule of this document states a difference; that rule governs where
the two meet. OA30-001 and OA30-002 replace OA31-001 and OA31-002. In incorporated text,
"this kind" and "this document" mean this kind and this document, the identifier
`openbindings.openapi-3.1@1` reads `openbindings.openapi-3.0@1`, and a bare section number
such as "§9.4" names a section of the 3.1 document.

OAS 3.0.4, like OAS 3.1.2, does not model content as a sequence of items. So a response is read
one record or event at a time only where the binding says so with `responseRecords: true`
(OA31-137), never because of its media type. Each item is then the value itself (OA31-141).

In OA31-044 and the corresponding row of OA31-055, require a supplied input value
to be an object only when the map declares a member read. A string naming a member
or a rest slot counts, even alongside constants or for an optional lookup that finds
nothing. The `body` rest slot counts as a read. A string inside a `const` value names
no member.
An empty map or one with only constants ignores any otherwise admissible value.
With no input value the incorporated rules are unchanged.

**OA30-004 [convention]** Every requirement of this document stands in a rule: the text from
an identifier `OA30-NNN` to the next identifier or heading. Each rule carries one of the
provenance labels of OA31-004, and §5 lists them with the OAS 3.0.4 sections they rest on.
The overview (§3) and §4.7 add no requirement, and neither do the reasons, evidence and
examples a rule gives. The [delta corpus](conformance/README.md) beside this document is
informative: it holds vectors for each difference and for a few ordinary calls, tagged
with OA30 and OA31 rules, and where it and this text differ, the text governs.

**OA30-005 [convention]** Each authority is incorporated at one edition, as OA31-008 sets
out, and "OAS §x" in this document cites OAS 3.0.4.
This kind incorporates [OpenBindings Specification 0.2.0](../../openbindings.md).
Under OA31-009, apply OpenBindings first, then OAS 3.0.4 and the authorities it incorporates.
Where those are silent or ambiguous, apply this document and the incorporated rules,
giving this document's rules precedence. OA31-008's table applies with these changes:

| Authority | Edition | Governs |
| --- | --- | --- |
| OpenAPI Specification | [3.0.4](https://spec.openapis.org/oas/v3.0.4.html), in place of 3.1.2 | The description: paths, parameters, media, servers, security |
| JSON Reference | [draft-pbryan-zyp-json-ref-03](https://datatracker.ietf.org/doc/html/draft-pbryan-zyp-json-ref-03), through OAS §4.6 and §4.7.23 | References (OA30-010) |
| JSON Schema | Draft 2020-12, as OA31-008 names it | Only the data schemas of the 3.1 document's §5.1 and §6.1; Schema Objects are OAS 3.0.4's own (§4.7.24) |
| Uniform Resource Locators | [RFC 1738](https://www.rfc-editor.org/rfc/rfc1738) §2.2, through OAS Appendix E.3.1 | `~` in form-urlencoded content (OA30-018) |

**OA30-006 [incorporated]** An incorporated rule's citation of OAS 3.1.2 reads as the OAS
3.0.4 section this table gives, which states what the rule cites it for; a section the
table does not name keeps its number. The rules from OA30-007 on restate each incorporated
rule whose cited text OAS 3.0.4 lacks or words differently.

| OAS 3.1.2 | OAS 3.0.4 |
| --- | --- |
| §4.3.3, Resolving Implicit Connections | §4.3.2 |
| §4.8.n and its subsections, for each Object section n from 1 to 30 | §4.7.n and the subsection of the same number, except as the rows below say |
| §4.8.12.6, Style Examples | §4.7.12.4, whose `form` and query-style examples carry the `?` of a parameter alone in a query |
| Appendix D.1 | Appendix D |
| Appendix E.2, E.3 and E.4 | Appendix E.1, E.2 and E.3 |

OAS 3.1.2's `webhooks` field (§4.8.1.1), its §4.8.12.4, URL Percent-Encoding, and its
§4.8.24.5, Specifying Schema Dialects, have no OAS 3.0.4 counterpart: a member named
`webhooks` offers no target (OA31-025), and OA30-018 and OA30-017 restate the rules that
cite the other two.

## 3. Overview (informative)

This kind is the 3.1 kind applied to OpenAPI 3.0 descriptions read under OAS 3.0.4. A
binding names a Paths key and a method, the input value becomes the same native request,
and the request, its credentials and the response follow the same rules. The descriptions
differ where the two OAS texts differ: references follow JSON Reference and Schema Objects
are OpenAPI 3.0's own; GET, HEAD, DELETE, OPTIONS and TRACE targets have no request body;
form members take OAS 3.0.4's defaults, keyed on `format`, and multipart members have no
style branch; a server variable's `enum` limits only supplied values; and `mutualTLS` does
not exist. Four incorporated rules keep their outcome on another ground (OA30-011,
OA30-012, OA30-018, OA30-022).

With `"openapi": "3.0.3"` in its description and this kind's identifier, the 3.1
document's overview sends the same two requests and reads the same response (corpus
vectors Q30-001, Q30-002 and S30-001). Its §9.4 multipart example does not: OAS 3.0.4
ignores `style` and `explode` in multipart content and gives no default for a property
schema without `type`, so every member takes the media branch and `file`, holding the
string `"AAE="`, is text:

```http
Content-Type: multipart/form-data; boundary=B

--B
Content-Disposition: form-data; name="file"
Content-Type: text/plain

AAE=
--B
Content-Disposition: form-data; name="ids"
Content-Type: text/plain

1
--B
Content-Disposition: form-data; name="ids"
Content-Type: text/plain

2
--B
Content-Disposition: form-data; name="meta"
Content-Type: application/json

{"n":1}
--B
Content-Disposition: form-data; name="tags"
Content-Type: text/plain

a
--B
Content-Disposition: form-data; name="tags"
Content-Type: text/plain

b
--B--
```

Corpus vector Q30-024.

## 4. Differences

### 4.1 Documents and references

**OA30-007 [convention]** OA31-010's schema constrains an embedded `document` object's
`openapi` with the pattern `^3\.0\.(0|[1-9][0-9]*)$`.

**OA30-008 [pin]** OA31-012's edition gate passes when `openapi` is a string `3.0.`
followed by a patch number. In place of OA31-013, every document passing it is read under
OAS 3.0.4, since "the patch version SHOULD NOT be considered by tooling" (OAS §4.1), so a
document declaring `3.0.0` to `3.0.3` is read under the 3.0.4 text.

**OA30-009 [convention]** OAS 3.0.4 requires `paths` (§4.7.1.1) and an Operation Object's
`responses` (§4.7.10.1), which OAS 3.1.2 leaves optional. A document without `paths` still
passes the load gates (OA31-012) and has no targets (OA31-026). An Operation Object without
`responses` stays usable. This departs from OA31-023, under which a missing field makes its
declaration unusable. This kind reads that field only for media keys (OA31-105), so the
defect reaches nothing else in the call. The request carries no `Accept`, as for a 3.1
operation without `responses`, and a binding that names `responseMedia` is unusable, since
no key matches it. An empty `responses` object, which §4.7.16 does not permit either, is
read as an absent one.

This recovery is a project convention. Its evidence is practice under OAS 3.0:
swagger-client 3.28.0 sends either request without `Accept`, oapi-codegen 2.4.0 generates a
client for the operation, and openapi-typescript 7.4.0 generates its types. kin-openapi
0.128.0 loads either description, and only its separate validation reports the defect. The
convention covers these two alone. A `responses` that is malformed in another way stays
under OA31-023. The losing reading refuses the operation for a field that says nothing
about its request.

**OA30-010 [incorporated]** In place of OA31-019, every reference, in a Schema Object or
elsewhere, is a Reference Object or a Path Item `$ref`, resolved as JSON Reference resolves
it (OAS §4.6, §4.7.23, §4.7.24.1): against the base of the document holding it
(draft-pbryan-zyp-json-ref-03 §4), the members beside a Reference Object's `$ref` ignored
(OAS §4.7.23.1). `$id` and `$anchor` are not Schema Object keywords, so they set no base
and name no fragment, and a fragment that is not a JSON Pointer cannot be resolved
(OA31-020, whose SHOULD here is JSON Reference's).

### 4.2 Parameters

**OA30-011 [pin]** A header parameter with `schema` uses `simple` style and is not
percent-encoded, as OA31-070 states, on this ground. OAS 3.0.4 defines `simple` by RFC
6570 (§4.7.12.3, Appendix C), whose expansion percent-encodes, and advises `content` where
that encoding does not suit a header (§4.7.12.2.2, Appendix D); the
[OAS 3.1.2](https://spec.openapis.org/oas/v3.1.2.html) text states in its Appendix D.1
that "percent-encoding was never intended to apply to headers". That later text is no
evidence of how 3.0 descriptions were used, but clients built for them agree: swagger-client
3.28.0 and the oapi-codegen runtime 1.1.1 write a header value without percent-encoding. The losing
reading percent-encodes header values, which servers do not decode, so a date, an entity
tag or a token holding `/`, `+` or `=` would arrive altered. Corpus vector Q30-012.

**OA30-012 [pin]** A cookie parameter with `schema` expands without the leading `?`, as
OA31-072 states: OAS Appendix D leaves the choice implementation-defined, and a name
beginning with `?` is no cookie-name (RFC 6265 §4.1.1).

### 4.3 Request content

**OA30-013 [pin]** In place of OA31-075, a target whose method is `get`, `head`, `delete`,
`options` or `trace` has no Request Body Object, though its Operation Object declares one.
OAS §4.7.10.1 says the `requestBody` "SHALL be ignored by consumers" where HTTP leaves
request content vague, naming GET, HEAD and DELETE; RFC 9110 defines no use for content in
an OPTIONS request (§9.3.7) and forbids it in TRACE (§9.3.8), so they are ignored too. A
`body` slot therefore makes the binding unusable (OA31-054), a `body` member cannot be sent
(OA31-055), and the declaration's `required` and defects change nothing (OA31-023). The
losing reading ignores the declaration for the three named methods alone.

**OA30-014 [pin]** In `application/x-www-form-urlencoded` content, a member whose Encoding
Object sets `style`, `explode` or `allowReserved` takes OA31-076's style branch, each of
the three it does not set taking its default and its `contentType` ignored, and a member
setting none of them takes the media branch, as OAS §4.7.15.1.2 recommends. The losing
reading gives every member the style defaults, so that no `contentType` would apply.

**OA30-015 [incorporated]** In `multipart/form-data` content an Encoding Object's `style`,
`explode` and `allowReserved` "SHALL be ignored" (OAS §4.7.15.1.2), in place of OA31-076's
branch: every member takes the media branch (OA31-078), and no part is a style-branch part
(OA31-077, OA31-082). OA31-082's refusal of a supplied body that yields no
part applies here, even when the request body is required.

**OA30-016 [pin]** OAS §4.7.15.1.1 admits a `contentType` list or range. OA31-078
governs the concrete type of a multipart part and the representation of a URL-encoded
member. A member without `contentType`
takes OAS 3.0.4's default for its property schema (§4.7.15.1.1) in place of OA31-078's
table, by the first row that matches:

| Property schema | Media type |
| --- | --- |
| `type` `object` | `application/json` |
| `type` `array` | Each item's, from `items` by these rows |
| `type` `string` with `format` `binary` or `byte` | `application/octet-stream` |
| `type` `string`, `number`, `integer` or `boolean` | `text/plain` |
| None, no `type`, or a `type` that is not one of these names, other than a multipart `type` array (OA30-017) | By the value's JSON type, as the rows above with no `format` |

The first four rows are OAS 3.0.4's. It gives no default for a schema without `type`,
where OAS 3.1.2 gives `application/octet-stream`; the pin lets the value decide, as
OA31-078 does for a member without a property schema. A `type` array is not an absent
`type`: OAS 3.0.4 does not support one (§4.7.24.1), so in `multipart/form-data` it
takes no row and the value does not decide (OA30-017).

**OA30-017 [pin]** In place of OA31-079's reading, a member's property schema is its entry in
the `properties` of the Media Type Object's `schema`, and both, like `items`, are OAS 3.0.4
Schema Objects (§4.7.24): a Reference Object in place of one is followed (OA30-010) and the
members beside its `$ref` are ignored; `type` is a string naming one type (§4.7.24.1); and
`nullable` admits `null` without changing the type (§4.7.24.2). Schema Objects have no dialect
to choose, so `jsonSchemaDialect` and `$schema` carry no meaning. OA31-059 reads declared
shapes under its own rule. For media selection and binary carriage, a property or item
schema's `type` and `format` (OA30-016, OA30-019, OA30-020, OA30-026) are those the schema
states and those the entries of its `allOf` state, each entry read in the same way, a
Reference Object among them followed as above. A schema that leads back to itself adds
nothing. Types that differ are intersected, `integer` lying within `number`. An array's items
are read from the `items` of the schemas so read, taken together as `allOf` entries. For a
media-branch member without a `contentType`, types with no value in common, or a `string`
whose formats select different rows of OA30-016's table, give no default, and the member
cannot be sent.

OAS 3.0.4 keeps JSON Schema's `allOf` (§4.7.24, §4.7.24.1), whose entries are
"validated independently" (§4.7.24.2.1): a value is valid only when every entry admits
it, so a `type` or `format` an entry states holds for every valid value, and OAS 3.0.4's
table applies to what the entries state. So a property schema
`{"allOf": [{"$ref": "#/components/schemas/Binary"}]}`, with `Binary` a `string` of
`format` `binary`, is `application/octet-stream`. OAS 3.0.4 does not say which
subschemas a reader inspects; OAS 3.2.1 §4.24.4.2 later requires this inspection
through `$ref` and `allOf`, whose schemas apply to every instance. The losing reading
takes only the property schema's own `type` and `format`, finds no `type`, and sends
the member's Base64 text as a `text/plain` part.

In `multipart/form-data`, a `type` that is an array is malformed. This includes a
`type` array read as above in a property schema, an item schema, an `allOf` entry or a
reference's target. The member then has no default under OA30-016, and its value does
not choose one. A `type` array in a schema not read here, such as a nested `properties`
entry, changes nothing.

The defect stays with that default. Where the member's own Encoding Object gives a
`contentType`, OA31-078 settles the member's media type however the property schema is
written: a sole concrete type, or the type that a `partMedia` entry selects from a list or
range. The value is written under that type as any other member's would be (OA31-073,
OA31-080, OA31-082). Without a `contentType`, a value supplied for the member cannot be sent,
and `partMedia` has nothing to select from. A body that omits the member, or holds it as a
`null` that OA31-080 omits, is sent with its other members. The `contentType` determines the
encoding only. It does not validate or repair the list, give the list OAS 3.1 meaning, or
project the value onto it.

OAS 3.0.4 says a `type` "MUST be a string" and "Multiple types via an array are not
supported" (§4.7.24.1). Absence leaves the type open; an array states an intent that
the 3.0 text cannot carry, so this kind does not guess a part's media type from the
value. A `contentType` the description supplies for the member offers the part's media
types without reading the list. The losing reading treats the array
as absent and lets the value choose, so `"type": ["string", "null"]` would send an
object as an `application/json` part that the description declares nowhere.

**OA30-018 [pin]** OA31-081 serializes a media-branch value of
`application/x-www-form-urlencoded` content with a space as `+` and `~` as `%7E`, citing
OAS 3.1.2 §4.8.12.4, which OAS 3.0.4 lacks. Its grounds here are OAS Appendix E.1, under
which `+` stands for a space in form-urlencoded content; Appendix E.3, which gives
content-based serialization to RFC 1866 §8.2.1 and names the URL Standard's §5 as
superseding RFC 1738 for it; and Appendix E.3.1, under which an implementation needing
historical interoperability follows RFC 1738, whose §2.2 counts `~` unsafe.

**OA30-019 [pin]** OAS §4.7.15.3 equates `format: byte` on a multipart field with
a `Content-Transfer-Encoding: base64` part header. In place of OA31-084, send the
supplied Base64 text unchanged with that header once, despite RFC 7578 §4.7's
recommendation against it. Read `format` from the property schema or, for an array
value, its item schema, under OA30-017, whatever `type` it declares, a `type` array
included. OA31-082 and OA31-083 govern the other part headers. A transfer header whose schema
requires `base64` has the same effect as `format: byte`, including for the
default media type. A header schema that disallows the declared coding makes
the part unusable.

**OA30-020 [pin]** In place of OA31-085, in `application/x-www-form-urlencoded`, a text
format that carries binary only as encoded text (OAS §4.4.2, §4.7.15.2.2), a media-branch
member or item whose schema, taken as OA30-019 takes it, declares `format` `byte` is sent as
its own text, after any choice OA31-078 requires: OAS §4.4.2 uses
`byte` for binary data embedded in a text format, and its §4.7.15.2.2 example sends a `byte`
member under `contentType: image/png, image/jpeg` as its Base64 text. A member or item whose
media type falls in the content table's last row, such as a `format` `binary` string
(OA30-016), is sent as its Base64 text, the canonical Base64 string that row admits, not as
the octets it encodes. The losing reading decodes it and percent-encodes the octets, which a
form reader decoding UTF-8 does not recover.

### 4.4 Servers

**OA30-021 [pin]** A Server Variable Object's `enum` limits only supplied values, in place
of OA31-089's `enum` condition. OAS §4.7.6.1 says the array "SHOULD NOT be empty" and the
`default` "SHOULD exist in the enum's values", where OAS 3.1.2 says MUST, so an empty
`enum`, or a `default` outside it, is no defect, and the default is inserted when context
supplies no value. A supplied value cannot be sent when it is outside the `enum` and
differs from the `default`.

**OA30-022 [pin]** A Server Object whose URL, with its defaults substituted, holds a query
or fragment is unusable, as OA31-090 states, though OAS §4.7.5.1 does not forbid one: a
Paths key is "appended (no relative URL resolution)" to the server URL (§4.7.8.1), and
after a query or fragment it would extend no path.

### 4.5 Security

**OA30-023 [pin]** In a Security Requirement Object, the array for a scheme other than
`oauth2` and `openIdConnect` "MUST be empty" (OAS §4.7.30.1). A non-empty one changes
nothing, since scopes do not change the request (OA31-097); the losing reading makes its
alternative unusable for a defect no request shows.

**OA30-024 [incorporated]** OAS 3.0.4 defines no `mutualTLS` security scheme (§4.7.27.1).
A scheme whose `type` is `mutualTLS` is malformed, so an alternative naming it is unusable
(OA31-023, OA31-098), and the host presents no client certificate (OA31-103).

### 4.6 Exclusions and limits

**OA30-025 [exclusion]** OA31-132's first row excludes documents of OpenAPI lines
other than 3.0 (OA30-002, OA30-008). Each line has its own kind.

**OA30-026 [limit]** OA31-133 applies with one item changed: a form property schema of
`type` `string` with `format` `binary` makes its member `application/octet-stream`, so a
plain string that is not canonical Base64 cannot be sent, and a property schema without
`type` follows the value instead (OA30-016).

XML is carried whole, as one string that holds the finished document. The kind does not apply
the XML Object (OAS §4.7.26). The media type alone decides what the string holds, for sending
and for receiving (OA31-073, OA31-121):

- under a `text/*` XML type such as `text/xml`, or an XML type with a `charset` of `utf-8` or
  `us-ascii`, the XML text;
- under any other XML type without a `charset`, plain `application/xml` included, the document's
  octets in Base64.

So `<a/>` received as `application/xml` gives `PGEvPg==`, and received as `application/xml;
charset=utf-8` gives `<a/>`. No call is refused for it, and the declared structure is what is
lost. An operation with ordinary data needs a binding or a caller that writes and reads the
XML, and JSONata does not parse it.

### 4.7 Where the two texts agree (informative)

The two texts read alike in these matters, so the incorporated rules apply unchanged:

- the representation, YAML and key rules of OAS §4.2, word for word;
- path templating, Paths keys and template matching (§3.5, §4.7.8), and the merging of a
  Path Item `$ref` (§4.7.9.1);
- the Request Body and Response Objects' media keys and the most specific key (§4.7.13.1,
  §4.7.17.1), so request media, its rule for a `patch` target included, and `Accept`
  (OA31-033, OA31-105) hold;
- response keys, `default` and the `1XX` to `5XX` ranges (§4.7.16.2);
- parameter locations, the style table and its defaults, `explode`, `allowEmptyValue` and
  `allowReserved` (§4.7.12.1 to §4.7.12.3), apart from the grounds OA30-011 and OA30-012
  restate;
- `deepObject` with `explode` absent or false, which both texts leave undefined
  (§4.7.12.2.2), so OA31-059's reading and its `arrayFormat` choices apply;
- Appendix C's RFC 6570 equivalences and its undefined values;
- an Encoding Object's `headers` and a `contentType` list or range (§4.7.15.1.1);
- effective servers and the `/` default (§4.7.1.1, §4.7.9.1, §4.7.10.1), and a relative
  server URL's base (§4.7.5.1);
- security alternatives, anonymous access and scheme names resolved from the entry
  document (§4.3.2, §4.7.30), and the `http`, `apiKey`, `oauth2` and `openIdConnect`
  schemes (§4.7.27.1);
- callbacks, which are not targets (§4.7.18);
- a Components member named `pathItems`, which is no OpenAPI 3.0 field, and which a Path
  Item `$ref` still reaches by JSON Pointer as it reaches any member;
- Schema Object keywords the kind never reads, such as `exclusiveMinimum`, whose boolean
  form differs, `readOnly` and `writeOnly`, whose request meaning differs, and `default`
  (OA31-056).

## 5. Rules

Each rule is the text from its identifier to the next identifier or heading (OA30-004). This
table gives every rule in order, the OAS 3.0.4 sections it rests on, and the incorporated
rules it changes, including the input convention in OA30-003.

| Rule | Label | OAS 3.0.4 | Incorporated rules |
| --- | --- | --- | --- |
| OA30-001 | convention | | Replaces OA31-001 |
| OA30-002 | convention | §4.1 | Replaces OA31-002 |
| OA30-003 | convention | | Incorporates OA31-003 to OA31-143. Changes the supplied-value condition in OA31-044 and OA31-055 |
| OA30-004 | convention | | Extends OA31-004 |
| OA30-005 | convention | | Changes OA31-008 and OA31-009 |
| OA30-006 | incorporated | As its table gives | Renumbers every OAS citation |
| OA30-007 | convention | §4.7.1.1 | Changes OA31-010 |
| OA30-008 | pin | §4.1 | Changes OA31-012; replaces OA31-013 |
| OA30-009 | convention | §4.7.1.1, §4.7.10.1, §4.7.16 | Changes OA31-023; applies OA31-026 and OA31-105 |
| OA30-010 | incorporated | §4.6, §4.7.23, §4.7.24.1 | Replaces OA31-019; grounds OA31-020 |
| OA30-011 | pin | §4.7.12.2.2, §4.7.12.3, Appendices C and D | Grounds OA31-070 |
| OA30-012 | pin | Appendix D | Grounds OA31-072 |
| OA30-013 | pin | §4.7.10.1 | Replaces OA31-075 |
| OA30-014 | pin | §4.7.15.1.2 | Grounds OA31-076 |
| OA30-015 | incorporated | §4.7.15.1.2 | Changes OA31-076, OA31-077 and OA31-082 |
| OA30-016 | pin | §4.7.15.1.1, §4.7.24.1 | Replaces OA31-078's default table |
| OA30-017 | pin | §4.7.23.1, §4.7.24, §4.7.24.1, §4.7.24.2.1 | Replaces OA31-079; keeps the defect of a multipart `type` array with its member (OA31-023) |
| OA30-018 | pin | Appendix E.1, E.3, E.3.1 | Grounds OA31-081 |
| OA30-019 | pin | §4.7.15.3 | Replaces OA31-084 |
| OA30-020 | pin | §4.4.2, §4.7.15.2.2 | Replaces OA31-085 |
| OA30-021 | pin | §4.7.6.1 | Changes OA31-089 |
| OA30-022 | pin | §4.7.5.1, §4.7.8.1 | Grounds OA31-090 |
| OA30-023 | pin | §4.7.30.1 | Applies OA31-097 |
| OA30-024 | incorporated | §4.7.27.1 | Changes OA31-098, OA31-101 and OA31-103 |
| OA30-025 | exclusion | §4.1 | Changes OA31-132 |
| OA30-026 | limit | §4.7.15.1.1, §4.7.26 | Changes OA31-133. Applies OA31-073 and OA31-121. |
