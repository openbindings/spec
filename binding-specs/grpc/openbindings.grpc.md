# `openbindings.grpc` kind

**Status: unpublished candidate.** This document defines the candidate kind
`openbindings.grpc@1`. The project has not published it under the
[binding-specification lifecycle](../README.md#publication-lifecycle), so it changes in
place ([PB-03](../PROJECT-POLICY.md#pb-03-published-meaning-and-revisions)), and the
identifier names nothing an implementation may claim. Until publication, implementations
use private kind strings of their own, so a stored document cannot change meaning when
this text does. Open questions stand in the text where they matter, marked **Open
question**. Readers new to the kind can start at the overview ([§2.3](#23-overview-informative)).

## 1. Status and identifier

**GRPC-D-06 [convention]** A source of this kind addresses one gRPC server, and carries the
server's Protobuf schema or leaves it to be asked for. A binding naming the source identifies one
RPC method. This document gives their data meaning (OpenBindings §6).

**GRPC-D-07 [convention]** The candidate identifier is `openbindings.grpc@1`, spelled as
[PB-01](../PROJECT-POLICY.md#pb-01-exact-project-identifiers) prescribes. One kind covers
gRPC over HTTP/2 with Protobuf messages, whatever language each `.proto` file is written in:
proto2, proto3, Edition 2023 or Edition 2024. The language is a property of a file, and one method
can use messages from files of all four, so a kind for each language could not describe such a
method. §10 lists what is outside.

## 2. Scope and incorporated authorities

### 2.1. Conventions

**GRPC-P-09 [incorporated]** The key words MUST, MUST NOT, REQUIRED, SHOULD, SHOULD NOT, MAY and
OPTIONAL are interpreted as described in BCP 14
([RFC 2119](https://www.rfc-editor.org/rfc/rfc2119),
[RFC 8174](https://www.rfc-editor.org/rfc/rfc8174)) only when they appear in all
capitals.

**GRPC-P-10 [convention]** Every normative paragraph carries a rule identifier and one of six
provenance labels. `GRPC-D` rules say what source and binding data may hold and mean, `GRPC-P` rules
what acting on a binding means. §13 lists them all. A number given up is not used again:

| Label | Meaning |
| --- | --- |
| `[incorporated]` | The cited source states the rule. |
| `[pin]` | An incorporated authority governs the matter but leaves this point ambiguous or open, and this document decides, naming the losing reading where it is not obvious. |
| `[convention]` | The matter is this document's own construct (source, binding or context data, outcomes, precedence), which no incorporated authority governs, and this document decides. |
| `[configuration point]` | The rule says where the caller can supply a choice and when it applies. |
| `[exclusion]` | Outside the accepted domain, with the reason ([PB-02](../PROJECT-POLICY.md#pb-02-publication-completeness)). |
| `[limit]` | Admitted, with what is not covered. |

The status line, §2.3, §11, §12, open questions, examples, and paragraphs that explain the rule
before them carry no label and add no requirement. The corpus in
[`conformance/`](conformance/README.md) is informative: where it and this text differ, the text
governs.

**GRPC-P-11 [convention]** These terms are used:

- **Caller**: the party requesting this invocation and receiving its outcome. A service making a
  further invocation is the caller for that invocation.
- **Host**: the environment that performs an implementation's external effects and holds its policy
  (bounds, permitted destinations, trust roots). Here it makes the connections and RPCs.
- **Invocation**: one act on a binding, ending in exactly one outcome (§9.4).
- **Context**: binding context (OpenBindings §3) supplied for this invocation, apart from
  operation input, such as a credential. The host may supply it on the caller's behalf. §9.6 lists
  what this kind reads.
- **Input closes**: the caller has completed its input, as by ending a stream of input values or
  passing one argument. A stream that breaks off first has not closed.
- **Request value**: what a request message is read from (§9.1). It is the input value or, under a
  binding's `input`, what that makes of it (§9.7).
- **Response value**: what a response message gives (§9.2). It is the output value or, under a
  binding's `output`, what that expression reads (§9.7).
- **Bound RPC**: the RPC of the method the binding identifies. Reflection RPCs (§3) are not it.
- **Effective target**: the address the bound RPC goes to, after context is applied (§9.3).
- **Opened**: the bound RPC is opened once any octet of its request headers may have been written to
  a connection.
- **Source's schema**: the Protobuf declarations the source carries or its server gives (§3).
- **Closure** of a method: its request and response message types, the extensions the source's schema
  declares for any message in the closure, and every message and enum type that a field or an extension
  in it reaches.
- **Refused**: the invocation completes unsuccessfully before the bound RPC is opened. That includes a
  connection that is never made, where the implementation knows it. A failure it cannot place is an
  exchange failure.
- **Context required**: the invocation completes unsuccessfully before the bound RPC is opened,
  describing context with which a later invocation can proceed.
- **Not valid**: said of source or binding data outside §3 to §5 or §7. **Unusable**: said of a
  declaration, a source or a binding the kind cannot act on. **Cannot be sent**: said of a condition
  of one invocation's request. An invocation depending on any of them is refused, except as
  GRPC-P-41 says for a bound RPC already open.

**GRPC-P-12 [convention]** An implementation that acts on bindings conforms when every invocation it
does not refuse sends the messages, and ends in the values and outcome, this document states. Refusing
is always allowed, but only before the bound RPC is opened, so an implementation without some part of
this kind, such as a method shape, a schema language or TLS, refuses the bindings that need it. One that
cannot evaluate a binding's JSONata refuses before then too. This document says what acting on a binding
means, never what must be supported, and never through which calls or objects a program does it.

A service, simulator or inspector reads the same rules for which messages a binding's input values
are and which values a response gives.

### 2.2. Authorities

**GRPC-P-13 [convention]** This kind incorporates these authorities at the editions named.
A later edition changes nothing here. Moving to one publishes a new identifier.

| Authority | Edition | Governs |
| --- | --- | --- |
| [OpenBindings](../../openbindings.md) | 0.2.0 working draft; publication names the released text | The document model and values |
| Protobuf descriptors | [`descriptor.proto`](https://github.com/protocolbuffers/protobuf/blob/e59364c38e10de3686a3305ff11fbfc59a10dbd8/src/google/protobuf/descriptor.proto) and the other bundled files (GRPC-D-11) at protobuf `v35.0`, commit `e59364c38e10de3686a3305ff11fbfc59a10dbd8` | What a schema holds, bundled imports, edition defaults |
| Protobuf languages | The [proto2](https://github.com/protocolbuffers/protocolbuffers.github.io/blob/c42a0a804ac01e48631dbce5dc738bb9a4bb8190/content/reference/protobuf/proto2-spec.md), [proto3](https://github.com/protocolbuffers/protocolbuffers.github.io/blob/c42a0a804ac01e48631dbce5dc738bb9a4bb8190/content/reference/protobuf/proto3-spec.md), [Edition 2023](https://github.com/protocolbuffers/protocolbuffers.github.io/blob/c42a0a804ac01e48631dbce5dc738bb9a4bb8190/content/reference/protobuf/edition-2023-spec.md) and [Edition 2024](https://github.com/protocolbuffers/protocolbuffers.github.io/blob/c42a0a804ac01e48631dbce5dc738bb9a4bb8190/content/reference/protobuf/edition-2024-spec.md) specifications, with their guides and the [feature settings](https://github.com/protocolbuffers/protocolbuffers.github.io/blob/c42a0a804ac01e48631dbce5dc738bb9a4bb8190/content/editions/features.md), at documentation commit `c42a0a804ac01e48631dbce5dc738bb9a4bb8190` | Presence, enums, and schema text, whose validity the compiler of protobuf `v35.0` judges (GRPC-D-08) |
| Protobuf encoding | [Encoding](https://github.com/protocolbuffers/protocolbuffers.github.io/blob/c42a0a804ac01e48631dbce5dc738bb9a4bb8190/content/programming-guides/encoding.md), same commit | Message bytes |
| ProtoJSON | [ProtoJSON Format](https://github.com/protocolbuffers/protocolbuffers.github.io/blob/c42a0a804ac01e48631dbce5dc738bb9a4bb8190/content/programming-guides/json.md), same commit, and for the edge cases it leaves there the [Protobuf Conformance Test Suite](https://github.com/protocolbuffers/protobuf/tree/e59364c38e10de3686a3305ff11fbfc59a10dbd8/conformance) at protobuf `v35.0` | Values and messages |
| gRPC | [gRPC over HTTP/2](https://github.com/grpc/grpc/blob/c876f4da50f7da2f331888b88b2a7243514139fe/doc/PROTOCOL-HTTP2.md), [status codes](https://github.com/grpc/grpc/blob/c876f4da50f7da2f331888b88b2a7243514139fe/doc/statuscodes.md) and [HTTP to gRPC status mapping](https://github.com/grpc/grpc/blob/c876f4da50f7da2f331888b88b2a7243514139fe/doc/http-grpc-status-mapping.md), and for the form of a timeout the [service configuration](https://github.com/grpc/grpc/blob/c876f4da50f7da2f331888b88b2a7243514139fe/doc/service_config.md), at gRPC `v1.83.0`, commit `c876f4da50f7da2f331888b88b2a7243514139fe` | The RPC, its metadata, deadline and status |
| gRPC reflection | [`grpc.reflection.v1`](https://github.com/grpc/grpc/blob/c876f4da50f7da2f331888b88b2a7243514139fe/src/proto/grpc/reflection/v1/reflection.proto) and [`v1alpha`](https://github.com/grpc/grpc/blob/c876f4da50f7da2f331888b88b2a7243514139fe/src/proto/grpc/reflection/v1alpha/reflection.proto), and the [protocol's description](https://github.com/grpc/grpc/blob/c876f4da50f7da2f331888b88b2a7243514139fe/doc/server-reflection.md), same commit | Asking a server for its schema |
| JSONata | jsonata-js at tag v2.2.2, commit `6c7e95fdbf4405a1e741852a7cd8cd985b4305bb`: the program in [`src`](https://github.com/jsonata-js/jsonata/tree/6c7e95fdbf4405a1e741852a7cd8cd985b4305bb/src), published to npm as `jsonata` 2.2.2, with its [documentation](https://github.com/jsonata-js/jsonata/tree/6c7e95fdbf4405a1e741852a7cd8cd985b4305bb/docs) and [test suite](https://github.com/jsonata-js/jsonata/tree/6c7e95fdbf4405a1e741852a7cd8cd985b4305bb/test/test-suite) | String `input` and `output` (§9.8) |
| ECMAScript | ECMA-262, 11th edition (2020) | JSONata's host (§9.8) |
| HTTP | [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110) §4.3.4; [RFC 9113](https://www.rfc-editor.org/rfc/rfc9113) | Certificate verification; HTTP/2 |
| URI | [RFC 3986](https://www.rfc-editor.org/rfc/rfc3986) §3.2.2 | IP literals in `location` |

**GRPC-P-14 [convention]** Apply OpenBindings first, then the authority the table names for
the matter. This document governs where those are silent or ambiguous, and in the choices it names.
Where an authority permits several behaviors, this kind keeps all of them open unless a rule picks
one. In this text, "the guide" is ProtoJSON Format and "the suite" the conformance test suite.

### 2.3. Overview (informative)

A binding names one method of the source's schema. Each input value becomes one request message and
each response message one output value, both by ProtoJSON. The method's own declaration says how many
of each there are. The RPC's final status decides success.

```json
{
  "openbindings": "0.2.0",
  "operations": {
    "findItem": {
      "input": {"type": "object", "properties": {"sku": {"type": "string"}}},
      "output": {"type": "object", "properties": {"sku": {"type": "string"}, "quantity": {"type": "string"}}}
    },
    "watchItem": {"input": true, "output": true}
  },
  "sources": {
    "stock": {
      "kind": "openbindings.grpc@1",
      "data": {
        "location": "grpcs://stock.example.com:443",
        "content": "syntax = \"proto3\";\npackage stock.v1;\nservice Stock {\n  rpc Lookup(Query) returns (Item);\n  rpc Watch(Query) returns (stream Item);\n}\nmessage Query { string sku = 1; }\nmessage Item { string sku = 1; int64 quantity = 2; }\n"
      }
    }
  },
  "bindings": {
    "findItem.stock": {"operation": "findItem", "source": "stock", "data": {"selector": "stock.v1.Stock/Lookup"}},
    "watchItem.stock": {"operation": "watchItem", "source": "stock", "data": {"selector": "stock.v1.Stock/Watch"}}
  }
}
```

Invoking `findItem.stock` with `{"sku": "A"}` opens `/stock.v1.Stock/Lookup` over TLS and sends the
message `0a0141`. The response message `0a01411005` with final status `OK` gives
`{"sku": "A", "quantity": "5"}`: ProtoJSON writes a 64-bit integer as a string. Invoking
`watchItem.stock` gives one value for each message as it arrives (vectors G-001 and G-002).

Binding data can also hold `input` and `output`, which fit an operation's own values to the method's
messages (§9.7).

Leaving `content` out makes the server the schema's source, through reflection. A schema of several
files goes in `content` as an object, the `FileDescriptorSet` a Protobuf compiler writes.

## 3. Accepted source representations

**GRPC-D-04 [convention]** Source data is an object holding `location` (§4) and optionally `content`
(§5). Members whose names begin with `x-` carry no meaning (compare OpenBindings §12). Absent data,
other values, an absent `location` and any other member are not valid.

A source with `content` and no `location` addresses no server, and nothing in it says which one to
call, so its data is not valid.

**GRPC-D-01 [convention]** The schema comes from exactly one of three places, told apart by `content`
alone:

| `content` | The source's schema |
| --- | --- |
| A string | The one `.proto` file whose text it is (GRPC-D-08) |
| An object | The `google.protobuf.FileDescriptorSet` it is in ProtoJSON (GRPC-D-09) |
| Absent | What the server at the effective target gives by server reflection (GRPC-P-17) |

Any other value, `null` included, is not valid. Only absence selects reflection.

**GRPC-P-15 [convention]** These gates, and no others, make a whole source unusable before its
methods are considered. Failing one of the first three makes the source data not valid:

| Gate | Passes when |
| --- | --- |
| Data | Source data has the form of GRPC-D-04, GRPC-D-01 and GRPC-D-02 |
| Text | String `content` is Protobuf source as GRPC-D-08 says |
| Set | Object `content` is a descriptor set as GRPC-D-09 says |
| Reflection | The server offers one of the two reflection services (GRPC-P-01) |

An author can correct a text, so the compiler judges it (GRPC-D-08). A finished schema from a tool is
what exists, so it is refused as a whole only where it has no single meaning (GRPC-D-09). Three
other things concern only the methods whose closure needs them:

- **A name nothing in the schema declares**, its import missing or not. Such a method is unusable.
  protobuf's C++ and Go libraries go on without the name when asked to. An import no name comes from
  can be missing too, such as `google/api/annotations.proto`, which only options use: custom options
  change neither messages nor values (GRPC-D-09).
- **A file of an edition this document does not cover** (GRPC-P-61). It is no fault, since a later
  compiler accepts it.
- **An extension number that a message has twice**, by two extensions or by an extension and a field.
  A method whose closure holds that message is unusable. Two custom options with one number concern a
  method only if its own messages hold that options message.

The files a server gives by reflection are judged as a set is. Where they would not be valid as
`content`, every method of the service is unusable, needing the faulty part or not. A schema with no
service is accepted, and every binding naming its source is unusable.

**GRPC-P-16 [incorporated]** Every method whose closure the descriptors define is accepted: messages
and enums from proto2, proto3, Edition 2023 and Edition 2024 files, importing one another in any way
their languages permit; required fields, groups and `DELIMITED` fields, extensions, message sets,
maps, oneofs, open and closed enums, and either `json_format` setting. What each means follows from
the descriptors, with features resolved from the edition defaults of `descriptor.proto`. A group's
encoding differs from a message field's only on the wire, so in values it is an ordinary field named
by its descriptor. `DELIMITED` never applies to a map field or to a message held as a map's value, as
in protobuf's own implementation.

`json_format = LEGACY_BEST_EFFORT`, which every proto2 file has, drops the compiler's checks for JSON
name conflicts. It does not forbid ProtoJSON. GRPC-P-35, GRPC-P-63 and GRPC-P-46 say what an actual
conflict does.

**GRPC-P-01 [pin]** With no `content`, the schema is asked for through
`grpc.reflection.v1.ServerReflection`. If and only if that RPC ends with `UNIMPLEMENTED`, received or
given by gRPC's mapping of an HTTP status with no gRPC status, it is asked for through
`grpc.reflection.v1alpha.ServerReflection`. If neither gives an answer the source is unusable. The
losing reading tries `v1alpha` after any failure, which turns a refused credential or a lost
connection into a second attempt with the same outcome or a misleading one.

**GRPC-P-17 [pin]** Under reflection, the source's schema is what the server declares. The
invocation obtains the files that declare the service the selector names, with the files they import,
before the bound RPC is opened. A name the method needs, such as a field's type, is found in any file
the server sends, imported or not. One that none declares is asked for by name. Without a leading dot,
each full name it can mean is asked for, the innermost first. An import or a name the server does not
give when asked for it, for whatever reason, is missing (GRPC-P-15). Which of the protocol's requests
it uses, and in which order, is its own. The server need not list the service, and may leave out a
file it already sent on the same stream. When a message needs a declaration those files lack, the
server is asked for that one too: the type an `Any` value names, an extension a request member names,
or an extension a response field number within a declared extension range belongs to. A server that
answers such a request with an `error_response` of code `NOT_FOUND`, which the protocol's description
names, has none: the thing is not declared. Any other error settles nothing, and neither does a stream
that breaks or ends without answering the request, whatever its status. They do not show that the
thing is undeclared, nor that the server's answer is at fault: one server library ends the stream with
`NOT_FOUND` for every request about an extension, declared or not. A file given for that which would
not be valid as `content` is a lookup that fails so. A request message whose lookup fails so cannot be
sent. A response message whose lookup fails so ends the invocation as an exchange failure (GRPC-P-52):
an RPC still open is cancelled, and values already given stand.

With such a server, a response holding an undeclared number inside an extension range ends so, where
another server's answer would let the field be left out (GRPC-P-43).

The losing reading stops at the files the service imports. An `Any` value's type is almost never among
them, so a method returning one would fail although the server can describe it.

**GRPC-P-18 [convention]** Reflection RPCs of an invocation go to its effective target,
under the same transport security, with the same metadata, credentials and client certificate and within the
same `timeout` as its bound RPC, and with no other
caller's. Whether a host keeps a reflected schema for later invocations is its policy. Keeping a schema
never permits using one invocation's context for another.

## 4. `location`

**GRPC-D-02 [convention]** `location` is a string in one of three forms:

| Form | Transport security the source states |
| --- | --- |
| `host:port` | None. Context has to say (GRPC-P-02) |
| `grpc://host:port` | Plaintext |
| `grpcs://host:port` | TLS |

`host` is a name in ASCII letters, digits, hyphens, underscores and dots, an IPv4 address, or an IPv6
address in brackets (RFC 3986 §3.2.2). `port` is one to five decimal digits from 1 to 65535, and is
always written: gRPC defines no default this kind could rely on. The scheme and host compare ignoring
ASCII case. User information, a path, `/` included, a query and a fragment are not valid, and neither is
any other scheme.

`location` is the address to connect to, not a place to fetch the schema from.

**GRPC-P-02 [convention]** Transport security follows from the form of the effective target and `tls`
in context, if given (GRPC-P-49):

| Effective target | No `tls` | `false` | `true` |
| --- | --- | --- | --- |
| `host:port` | Context required (GRPC-P-57) | Plaintext | TLS |
| `grpc://host:port` | Plaintext | Plaintext | TLS |
| `grpcs://host:port` | TLS | Cannot be sent | TLS |

A `location` of the form `grpcs://` requires TLS also when context replaces it (GRPC-P-48). The table
holds for every RPC of the invocation, reflection included. No port number, 443 included, implies
TLS.

**GRPC-P-19 [incorporated]** Under TLS, the server's certificate is verified for the effective target's
host, or for the server name context supplies, as RFC 9110 §4.3.4 describes, and HTTP/2 is negotiated
(RFC 9113 §3.2). A TLS connection that cannot be established or verified gives no RPC, and plaintext
is never tried instead. RPCs use `:scheme` `https` under TLS and `http` without it.

**GRPC-P-20 [pin]** `:authority` is the effective target's `host:port`, also when context
supplies a server name, which changes only the name asked for in the TLS handshake and the name
verified. The losing reading, which some gRPC libraries follow when a test override is set, sends the
server name as `:authority` too, so one setting would also change which virtual host answers.

**GRPC-P-21 [convention]** A source says whether TLS is used, by its scheme, and nothing more
about it. Context may ask for TLS, name the server and ask for a client certificate (GRPC-P-49).
The rest is the host's: trust roots, client certificates and their keys, protocol versions, cipher
suites, and which destinations it permits. No certificate or private key stands in a document or in
context.

## 5. `content`

**GRPC-D-08 [pin]** String `content` is the text of one `.proto` file, in the language its `edition`
or `syntax` statement names, and proto2 when it has neither, as the compiler assumes. It is valid when
the compiler, `protoc` at protobuf `v35.0`, accepts it. Text of an edition this document does not
cover is refused by GRPC-P-61 instead. A fault refuses it whether or not the method needs the
faulty part. It can import only the bundled files (GRPC-D-11). A schema with files of its own to
import is carried as a descriptor set. The losing reading resolves other imports beside the source,
but `location` is a server's address and names no directory.

**GRPC-D-09 [pin]** Object `content` is a `google.protobuf.FileDescriptorSet` in ProtoJSON (GRPC-P-03).
It is valid when it reads as one under `descriptor.proto` and has a single meaning. With the bundled
files read for it, it has none, whether or not the method needs the part, when:

- two files have the same name, or a full name is declared twice, in one file or in two. Only a
  package can be named by several files;
- a field number is used twice in one message by its fields, or is one the encoding has no place for,
  such as 0;
- files import one another in a circle, which the compiler refuses;
- a name stands where its declaration does not fit, such as an enum as a method's input; or
- a declaration does not say enough to be read: a field without a type, a `oneofIndex` its message
  does not have, a map entry that is not one key and one value as `map` fields have them, or a
  `syntax` that `descriptor.proto` does not name. An empty one counts as absent, so as proto2.

Nothing else makes a set not valid. The losing reading asks for what `protoc` accepts. But it refuses
sets that tools write: protobufjs lists no imports, and `protoc` itself leaves out options that its
own checks of names and of `local` in Edition 2024 then miss. Those checks are for an author, and
change no meaning. Three points are decided here:

- A name that is declared is found, whether or not its file is imported. One with a leading dot is the
  full name. Any other is tried as a whole in each scope, from the innermost outwards, first among
  what the file declares and imports, then in the whole set. The first message or enum it names
  counts. The losing reading, C++'s, stops at the innermost scope that has the name's first part, so
  in package `acme.google.v1` it does not find `google.protobuf.Timestamp`. Where it finds a type, it
  is the same one.
- A member whose name is in brackets is an extension of an options message, or of `features`. It is
  ignored, whatever its value, since custom options change neither messages nor values. Any other
  member that `descriptor.proto` does not declare is not valid, as in any ProtoJSON input.
- An import of a bundled file (GRPC-D-11) the set does not carry is read from protobuf `v35.0`. A file
  the set does carry is used as carried.

**GRPC-D-11 [pin]** The bundled files are those the compiler's release archive at protobuf `v35.0`
puts under `include/google/protobuf/`: `any.proto`, `api.proto`, `c_sharp_features.proto`,
`compiler/plugin.proto`, `cpp_features.proto`, `descriptor.proto`, `duration.proto`, `empty.proto`,
`field_mask.proto`, `go_features.proto`, `java_features.proto`, `source_context.proto`, `struct.proto`,
`timestamp.proto`, `type.proto` and `wrappers.proto`. Each is imported as `google/protobuf/` and that
name. The losing reading, the repository's `src/google/protobuf` folder, lacks the features files of C#,
Go and Java, which files of an edition commonly import, and holds test files.

**GRPC-D-10 [incorporated]** Options in a set are part of the schema. `features`, `packed`,
`mapEntry`, `messageSetWireFormat`, `jsonName`, `proto3Optional`, `syntax` and `edition` decide how a
message is encoded, whether an enum is open, whether a field has presence and what a member is called
(`descriptor.proto`). The set means what it says, so removing them makes it another schema.

A set is most easily made with a Protobuf compiler, including its imports. Its bytes have no JSON form
other than ProtoJSON, so a tool that has the binary set converts it.

## 6. Composition

**GRPC-P-22 [convention]** When `content` is present it is the schema, and the server is not asked
for one. The bound RPC still goes to the effective target. A server whose own schema has moved on
answers as it does, and GRPC-P-06 and §9.2 read that answer by the carried schema. A tool may compare
the two outside an invocation. What it finds changes no binding's meaning.

## 7. `selector`

**GRPC-D-05 [convention]** Binding data is an object holding `selector`, and optionally `input` and
`output` (§9.7). Members whose names begin with `x-` carry no meaning. Absent data, other values and any
other member are not valid. In particular binding data says nothing about streaming, which the method
declares, nor about target, transport or metadata, which are context. It is valid only when it
satisfies this schema, its strings are JSONata expressions where §9.8 reads them, and an `input` member
map holds `"*"` at most once:

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "properties": {
    "selector": {"type": "string"},
    "input": {
      "oneOf": [
        {"type": "string"},
        {"type": "object", "additionalProperties": {"$ref": "#/$defs/slot"}}
      ]
    },
    "output": {"type": "string"}
  },
  "required": ["selector"],
  "patternProperties": {"^x-": true},
  "additionalProperties": false,
  "$defs": {
    "slot": {
      "oneOf": [
        {"type": "string"},
        {"type": "object", "required": ["const"], "properties": {"const": true}, "additionalProperties": false}
      ]
    }
  }
}
```

**GRPC-D-03 [convention]** `selector` is a string `<service>/<method>`: the service's full name, which
is its package, a dot and its name, or its name alone in a file without a package; one `/`; and the
method's name. `stock.v1.Stock/Lookup` is one. A leading `/` or `.` is not part of the form.

**GRPC-P-23 [convention]** A binding identifies the method whose service and name are exactly the
selector's, compared by code points with no case folding. With none in the source's schema the binding
is unusable. The method is always found before the bound RPC is opened: a selector is never used as a
path without its declaration. Under reflection only the server can settle this, so a check made
without asking it leaves the question undetermined.

## 8. Target and interaction

**GRPC-P-04 [incorporated]** The method's shape is what its descriptor declares by `client_streaming`
and `server_streaming`:

| Shape | Input values | Output values | The bound RPC |
| --- | --- | --- | --- |
| Unary | None or one | One | Opened once input closes. One request message, then the half-close |
| Server-streaming | None or one | One for each response message | As for unary |
| Client-streaming | Any number | One | Opened with the first request message, or once input closes. One request message for each input value, in order, then the half-close once input closes |
| Bidirectional | Any number | One for each response message | One request message for each input value, in order, then the half-close once input closes, with responses independent of requests (GRPC-P-27) |

The counts are those without an `output` that gives nothing for a message (GRPC-P-70). An operation
says nothing about shape (OpenBindings §2), so a caller learns from the source, not from
the operation, whether several values can go or come.

**GRPC-P-24 [incorporated]** The bound RPC is one gRPC call over HTTP/2: path `/` followed by the
selector, `content-type` `application/grpc` or `application/grpc+proto`, and each message in Protobuf's
binary encoding under its descriptors.

**GRPC-P-25 [pin]** Request messages are sent uncompressed, because neither schema nor context
says the server accepts anything else. An implementation offers in `grpc-accept-encoding` only codings
it can remove, and removes them from response messages.

**GRPC-P-26 [convention]** For a unary or server-streaming method, a second input value before input
closes cannot be sent. The request is not sent until input closes, since until then a second value may
come. Input that breaks off before closing sends nothing.

**GRPC-P-27 [incorporated]** The two streams of a bidirectional RPC are independent. When the source,
context and method are settled, its responses can be received while input is open and no input value has
been given. A server that speaks first is therefore heard, and the caller's first value then goes on
the same RPC. No request message is made up to start it. Whether an implementation opens the RPC at
once, or when output is first asked for or a value given, is its own choice: only waiting for a first
input value is ruled out. A client-streaming RPC does wait for it. gRPC leaves the moment to the
client, there is no value to receive before input closes, and a first value that cannot be sent then
leaves the server uncalled. The losing reading opens at once, and makes an exchange failure of it.

**GRPC-P-28 [incorporated]** A unary or client-streaming RPC that ends `OK` carries exactly one
response message. With none, or more than one, the invocation completes with
`openbindings.grpc.response` and gives no value.

**GRPC-P-29 [incorporated]** The server may end the RPC at any time, also while input is open. The
status it sends is the final status, and input values not yet sent are not sent. This holds for `OK`
too. A request message having been sent does not mean the server read it.

**GRPC-P-30 [incorporated]** A caller that abandons an invocation cancels its RPCs. Effects may have
happened. Values already given stand.

## 9. Operation-boundary correspondence

§9.1 and §9.2 relate values to messages, by schema alone. §9.3 to §9.6 concern the exchange, and §9.7
and §9.8 fit the operation's own values to those of §9.1 and §9.2. Another kind that carries Protobuf
messages some other way can cite the first two sections without the rest, except
GRPC-P-41 and GRPC-P-47, which are about the RPC.

### 9.1. Input mapping

**GRPC-P-03 [incorporated]** Each request value is one request message: the message ProtoJSON parsing
gives for the method's request type, under the guide's default parser options. A field is named by its
JSON name or its name in the schema. Every type takes the forms the guide's table accepts, so a
`Duration` request is a string and an `int64` can be a number or a string. A member naming no field is
refused, never dropped, and GRPC-P-63 says which field a shared name means. A value that gives no
message cannot be sent.

**GRPC-P-31 [convention]** ProtoJSON's rules apply to the request value, an OpenBindings value, not
to a text that once spelled it. Values equal under OpenBindings §5 give the same message: `100`, `100.0`
and `1e2` are one number, and so are `0` and `-0.0`: a zero is sent without a sign, and sets no field
that has no presence.

**GRPC-P-32 [pin]** A number for an integer field is taken at its exact value. It cannot be sent
when it has a fraction or lies outside the field's range. An implementation that cannot hold it exactly
refuses it rather than send another. A number for a `float` or `double` field becomes the nearest value
of that type, ties to even, and cannot be sent when that is not finite. `NaN`, `Infinity` and
`-Infinity` are strings.

The guide says a parser "should" read a bare number for an `int64` as double precision. That is the
losing reading. It rests on JSON numbers having no agreed precision, while OpenBindings gives them
one, and it would send a number the caller did not give. The suite requires only the integers double
precision holds exactly and leaves larger ones open. A caller who must pass a large integer through
software that loses it writes a string.

**GRPC-P-33 [pin]** For a unary or server-streaming method, no input value and no `input` (§9.7) send
a message with no field set. That message must itself be valid. So a request type with a required field
cannot be sent without a value, and nor can `google.protobuf.Value`, of which `struct.proto` says
"absence of any variant is an invalid state". The losing reading sends the empty message for every type
and leaves the server to find it malformed. For a client-streaming or bidirectional method, no input
value sends no message, and the value `{}` sends one empty message.

**GRPC-P-34 [incorporated]** `null` is a value and not the absence of one. As a whole request value
it is accepted only for a `google.protobuf.Value` request, where it is the JSON null. As a member's
value it leaves the field unset, a list or map included, except that a singular `Value` or `NullValue`
field takes it as its null. It is refused as an element of a list or the value of a map entry, except
where those hold `Value` or `NullValue`. For a repeated `Value` field the guide's rule for repeated
fields holds, under which `null` and `[]` say the same. Protobuf's libraries differ there.

**GRPC-P-35 [pin]** Members that set one thing twice are refused: a field under both its names, two
fields of one oneof, or a map with two keys that denote one key, such as `"1"` and `"01"`. An integer
map key is decimal digits, after a `-` or `+` for a signed type, and nothing else, so `"1.0"` and
`"1e2"` are no keys. A member that is `null` and leaves its field unset does not count. The guide says
a parser should keep the last of two, but prefers rejection where order is not known, and the suite
recommends it for one field given twice. An OpenBindings object has no member order, so there is no
last one.

**GRPC-P-63 [pin]** One name can be the JSON name of one field and the schema name of another. A
member then sets the first, since the JSON name is what §9.2 writes. Under `LEGACY_BEST_EFFORT` a name
can also be the JSON name of two fields. A member of that name cannot be sent. The losing readings are
those of protobuf's own libraries, which differ: some take the first such field declared, and C++
looks at names in another order.

**GRPC-P-36 [pin]** An enum value is one of its names, aliases included, or an integer. An integer
the enum does not declare is accepted for an open enum, which can hold it, and refused for a closed
one, which cannot. A name it does not declare is refused, and so is a number written as a string, which
the losing reading, one library's leniency, takes as the number.

**GRPC-P-37 [pin]** A required field, proto2's `required` or `LEGACY_REQUIRED` in an
edition, must be set in every message of that type that is sent, at any depth and inside extensions.
An input value that leaves one unset cannot be sent. The message inside an `Any` is not checked
for this, here or in GRPC-P-46. An `Any` holds that message as bytes, which may be incomplete without
making the outer message so. Protobuf's own libraries differ: C++ and Go do not look for required
fields there, and Java does, both ways. Java's is the losing reading. It refuses messages the others
send and print.

**GRPC-P-38 [pin]** A member named `[full.name]` sets the extension of that full name, as the
suite writes it, when the source's schema declares it for that message. Otherwise it names no field. A
message set's items are written the same way.

**GRPC-P-39 [pin]** The `@type` of a `google.protobuf.Any` value names, after its last `/`, a type of
the source's schema or of the bundled files. One without a `/` cannot be sent, as `any.proto` and the
suite require, and neither can a type not found there, or an object that has members and no `@type`. No
URL is ever fetched. An empty object is an `Any` with nothing in it.

**GRPC-P-78 [pin]** A leap second, such as `1972-06-30T23:59:60Z`, gives no `Timestamp` and cannot be
sent. RFC 3339 has the form, but in `timestamp.proto` "All minutes are 60 seconds long", so no
`Timestamp` says it. The losing reading, that of protobuf's C++ library, sends the second after it.

**GRPC-P-64 [pin]** A `FieldMask` path goes between `snake_case` and `lowerCamelCase` only when it
comes back unchanged. An input path that holds an underscore cannot be sent, and a response path such
as `x_0`, `foo__bar` or `fooBar` cannot be read (GRPC-P-46). Both are what the suite recommends. A
path is names of ASCII letters, digits and underscores, joined by dots, or `*` alone, which goes both
ways as it is. Any other, an empty one as in `a,,b` included, is refused both ways. The losing reading
of the first prints `x_0` as `x0`, which names another field. The losing reading of `*` refuses it, as
some libraries do, though `field_mask.proto` has update methods support it as "full replace".

**GRPC-P-40 [pin]** A `string` field, map key or name holding an unpaired surrogate has no UTF-8
form and cannot be sent. No replacement character is put in its place.

**GRPC-P-41 [convention]** An input value that cannot be sent, one whose `input` evaluation fails
included, refuses the invocation when the bound RPC is not open. Once it is open, after an earlier value
or on a bidirectional RPC whose server spoke first, the RPC is cancelled and the invocation is an
exchange failure. Output values already given stand. It is never reported as the server's status.

### 9.2. Decode

**GRPC-P-05 [incorporated]** Each response message is one output value: what ProtoJSON serialization
gives for the method's response type under the guide's default options. Members have their JSON names,
enums their names, except `NullValue`, which is `null`, 64-bit integers and bytes are strings, and a
field without presence at its default value is left out, which for an enum is number 0, whichever
value comes first. So a message with no field set gives `{}` for an ordinary type. An extension is a
member named `[full.name]`.

**GRPC-P-43 [pin]** A field the schema does not declare is left out of the value, at any depth,
and the message is otherwise read. ProtoJSON "does not support unknown fields", and serializing to
JSON is one of the ways the proto3 guide names for losing them. Fields the server added later are how
Protobuf schemas are meant to grow. A field that arrives with a wire type its declaration cannot have
is left out in the same way, as protobuf's C++ and Go libraries read it. A repeated field can arrive
packed or not, whichever its declaration says. The losing reading fails the message, so that a caller
learns that its schema is old. An implementation may tell its host that it left something out. That
changes no value and no outcome. Beyond this, GRPC-P-05 and GRPC-P-44, nothing the schema declares
may be left out.

**GRPC-P-44 [pin]** A number an open enum does not declare is given as a number. For a closed enum
it is an unknown field, as the enum guide describes: the field is left unset, a list loses that element,
and a map loses that entry. With several names for one number, the first declared is given.

**GRPC-P-45 [limit]** A `float` or `double` value is given as a number whose nearest value of that
type it is. ProtoJSON does not say which of them, so `0.1` and `0.10000000149011612` are both right for
one `float`. Negative zero is given as zero, since the two are one number in OpenBindings.

**GRPC-P-46 [pin]** These response messages cannot be read. In a server-streaming or bidirectional
method the first of them completes the invocation with `openbindings.grpc.response` when it arrives, and
the RPC is cancelled. A unary or client-streaming response is judged only when its RPC has ended `OK`,
since another status leaves it without a use (GRPC-P-06, GRPC-P-47):

- bytes that are not a message of the response type, or a coding that cannot be removed;
- a message, at any depth but not inside an `Any` (GRPC-P-37), with a required field unset, one set to
  a number its closed enum does not declare included;
- a `Value` with no variant set, or holding a number that is not finite;
- an `Any` with content and no type, whose type has no `/` or is not found (GRPC-P-39, GRPC-P-17), or
  whose content is not a message of that type;
- a well-known type outside the range or form the guide gives it, such as a `Timestamp` past year 9999, or
  a `FieldMask` path GRPC-P-64 names;
- a `string` that is not UTF-8;
- two set fields of one message with the same JSON name.

The losing reading of the third drops an unset `Value` in silence, as one library does.
`struct.proto` calls it "an invalid state", and to drop it would hide a declared field.

**GRPC-P-47 [convention]** For a server-streaming or bidirectional method, a value is given when
its message arrives. It waits neither for the next message, nor for the final status, nor for input.
For a unary or client-streaming method, the value is given only once the RPC has ended `OK`. When the
message is followed by another status, the invocation gives no value. The losing reading gives the
value and then the failure, which leaves a caller unable to tell whether the operation had its one
result.

Values are given in the order of their messages, and the outcome after the last of them. A message has
arrived once the implementation has received it whole, and its value then stands, whether or not the
caller has taken it yet. When the RPC ends afterwards in any way but the caller's abandoning it, a
timeout at the client included, the caller still gets that value and then the outcome. With a complete
response (GRPC-P-52) that is every value. How far an implementation receives ahead of its caller is
its own choice, so of a stream that failed one caller can get more values than another, but always the
first ones, without a gap. The losing reading drops what the caller had not taken.

### 9.3. Configuration points

**GRPC-P-48 [configuration point]** Context may supply `server.baseUrl`, an address of the form
`grpc://host:port` or `grpcs://host:port` (§4). It replaces `location` as the effective target for every
RPC of the invocation, and changes neither the schema `content` carries nor the method. Any other
value cannot be sent, and a `host:port` without a scheme is one. When `location` is of the form
`grpcs://`, a `grpc://` address cannot be sent either, unless context sets `tls` to `true`: what the
source requires outlives the address.

> **Open question 1.** The last sentence is the strict reading. The other lets a `grpc://` address alone
> drop TLS, and leaves the risk to whoever supplies it.

**GRPC-P-49 [configuration point]** Context may supply `transport`, an object with one or more of
these members:

| Member | Value | Meaning |
| --- | --- | --- |
| `tls` | `true` or `false` | Whether TLS is used, with the effect GRPC-P-02 states |
| `serverName` | A DNS name or an IP address | The name to ask for in the TLS handshake and to verify, instead of the effective target's host (GRPC-P-20) |
| `clientCertificate` | `true` | Present the client certificate the host holds for the effective target, if the server asks for one |

`serverName` or `clientCertificate` without `tls` means `"tls": true`, and beside `"tls": false` cannot
be sent. Nor can `clientCertificate` when the host holds none for that target. Without
`clientCertificate` none is presented, also when the host holds one: having a credential does not show
that it is meant to be used.

### 9.4. Classification

**GRPC-P-06 [incorporated]** The RPC's final status decides the outcome. `OK` is success, and every other
status is not. A status is compared as gRPC transmits it, by number, and a number gRPC does not define
is not `OK`. A status that comes after values does not take them back.

**GRPC-P-51 [convention]** An invocation ends in exactly one of these outcomes:

- **Success**, with the output values §8 allows;
- **Refused**, before the bound RPC is opened;
- **Context required**, before the bound RPC is opened (GRPC-P-57);
- **Unsuccessful with a kind identifier**: `openbindings.grpc.status` when the server ended the RPC with
  a status other than `OK`, `openbindings.grpc.response` when what it sent cannot become the values the
  method or binding promises (GRPC-P-28, GRPC-P-46, GRPC-P-70);
- **Exchange failure**: the bound RPC may have been opened, and what the server answered is not
  known, or cannot be read because looking up a declaration failed (GRPC-P-52);
- **Cancelled**, when the caller abandoned the invocation.

No outcome carries more than its output values. The status code, its message and details, and trailing
metadata reach no caller through the kind, and other response metadata only through an `output`
(GRPC-P-71). An implementation can give them to its host, and there they change no
value and no outcome. Keeping protocol facts out of operation values is what lets one operation be bound
over another protocol without its callers changing.

**GRPC-P-52 [pin]** Only a `grpc-status` the implementation received for the bound RPC is the
server's status, meaning what the effective target answered, a proxy there included. It counts only in
the header block that ends the stream, which is the trailers or a response of trailers only: gRPC's
own grammar has it nowhere else, so one in response headers that do not end the stream is ignored.
Where the `content-type` of the response does not begin with `application/grpc`, gRPC's documents
leave open whether its `grpc-status` counts. An implementation goes by it, or ends the invocation as
an exchange failure. gRPC's libraries also make up statuses of their own, with the same codes, and an
implementation tells them apart. The response is complete once the implementation has received the end
of the server's side of the RPC's stream (RFC 9113 §8.1). A complete response decides the outcome,
whatever follows on the stream or the connection, unless reading it needs a lookup that fails. Its
messages count before its status, in order: a stream message that cannot be read (GRPC-P-46), or
whose `output` fails (GRPC-P-70), ends the invocation as those rules say, also when the status has
arrived behind it.
These are exchange failures:

- a complete response without a `grpc-status`, whatever its HTTP status, or with one that is no number;
- before the response is complete, a reset of the RPC's stream, whatever its error code, or the loss or
  closing of its connection;
- before the response is complete, `timeout` running out at the client;
- before the response is complete, a bound of the host's that stops the RPC, on the size of a message
  included;
- a lookup by reflection that a response message needs and that fails without an answer (GRPC-P-17).

A `GOAWAY` frame is not among them. RPCs on streams up to its last stream identifier "might still
complete successfully" (RFC 9113 §6.8), and gRPC's own text lets clients go on with them, so an
implementation does. For an RPC on a stream above it, GRPC-P-59 applies. Nor is a reset with `NO_ERROR`
after a complete response, by which a server that answered early stops the request: RFC 9113 §8.1
forbids discarding the response for it. The losing reading ends the invocation at either, and so
reports an answer the server gave as lost.

A reading that takes whatever status a gRPC library reports loses too. `UNAVAILABLE` from a server is
an answer, and `UNAVAILABLE` for a lost connection is the lack of one, after which the caller cannot
know what happened. `UNAUTHENTICATED` and `PERMISSION_DENIED` from a server are answers like any other:
they name no credential that would do better, so they do not make context required.

**GRPC-P-53 [convention]** When several conditions that end an invocation before the bound RPC is
opened hold, the earliest in this list decides between refused and context required. The list ranks
conditions and schedules nothing. A refusal GRPC-P-12 permits may come at any point.

1. Source and binding data are valid, and with `content` the binding is usable.
2. With `content`, the input values given so far can be sent, `input` applied.
3. The supplied context can be sent.
4. The transport is settled, or context is required.
5. Without `content`, reflection makes the binding usable, and then the input values given so far can be
   sent.

### 9.5. Credentials

**GRPC-P-07 [convention]** gRPC and Protobuf say nothing in a schema about which credential a method
wants. So this kind derives none, writes none into a document, and never guesses where one goes. A
credential travels as metadata under the name its supplier gives, or as a client certificate in TLS. A
credential supplied without a metadata name is not placed. How a host asks for or obtains one is
outside this kind.

**GRPC-P-65 [convention]** `credentials` in context holds credentials that travel as metadata,
for each destination they may go to. Its keys are destinations: `grpcs://host:port` for one reached
with TLS and `grpc://host:port` for one reached without. Each value is an object of metadata as
GRPC-P-54 defines it. Only the entry for the effective target is read, scheme and host compared
ignoring ASCII case and the rest exactly, and it is sent with `metadata`. Two keys for that target
cannot be sent, and neither can a name that stands both there and in `metadata`. An entry for another
destination, or under a key of any other form, is neither read nor checked.

gRPC reserves metadata names and marks none as a credential, and this kind does not guess. A value
here is secret because its supplier put it here. One put under `metadata`, such as an `authorization`
entry, is sent like any other, and nothing tells a host that it is a credential.

**GRPC-P-54 [pin]** Context may supply `metadata`: an object of names, each with a string or a
non-empty array of strings. They are sent with every RPC of the invocation, values of one name in order.
A name has only the characters `0-9`, `a-z`, `_`, `-` and `.`. The string of a name ending `-bin` is its
octets in Base64, as ProtoJSON reads `bytes`, and any other is printable ASCII, spaces included, that is
not empty and neither begins nor ends with a space. A name that begins with `grpc-`, or that the
protocol sets itself (`content-type`, `te`, `user-agent`, `host`, `content-length`, `connection`,
`keep-alive`, `proxy-connection`, `transfer-encoding`, `upgrade`), cannot be sent, and neither can
anything else outside this. Nothing is changed to fit. The losing reading turns names to lowercase, as
RFC 9113 §8.2 has senders do, and strips spaces, as gRPC permits, and so sends something other than what
was given.

**GRPC-P-55 [convention]** Supplied context is used for the invocation it was supplied for, and
its metadata, credentials and client certificate go only to that invocation's effective target. Metadata
an implementation received, from a call it is serving or from a response, is not sent on unless it is
supplied as context for this invocation. No source or binding data can send a credential elsewhere.

### 9.6. Binding context and attempts

**GRPC-P-56 [convention]** Context under this kind is an object with five members, all optional.
Others carry no meaning under it:

```json
{
  "server": {"baseUrl": "grpcs://eu.example.com:443"},
  "transport": {"tls": true, "serverName": "stock.example.com"},
  "credentials": {
    "grpcs://eu.example.com:443": {"authorization": "Bearer k-eu"}
  },
  "metadata": {"x-tenant": "blue", "x-tag": ["a", "b"]},
  "timeout": "2.5s"
}
```

| Member | Value | Meaning |
| --- | --- | --- |
| `server` | `{"baseUrl"}` | The address to call instead of `location` (GRPC-P-48) |
| `transport` | `{"tls"?, "serverName"?, "clientCertificate"?}` | TLS (GRPC-P-49) |
| `credentials` | An object keyed by destination. What stands under a key GRPC-P-65 does not read is not checked | Credentials, for the destination alone (GRPC-P-65) |
| `metadata` | An object keyed by metadata name, each value a string or an array of strings | Metadata for the effective target, whichever it is (GRPC-P-54) |
| `timeout` | A string, as ProtoJSON writes a `Duration` | The time the invocation may take (GRPC-P-58) |

A member of these that is not in the table's form, or an object of theirs with another member, cannot
be sent. A mistyped choice is refused and never taken for none. Context never enters a request message.

**GRPC-P-57 [convention]** Context is required in exactly one case: `location` is `host:port`,
and context supplies neither `server.baseUrl` nor `transport`. A context that proceeds holds one of
them, and keeps what was supplied already.

**GRPC-P-58 [pin]** `timeout` in context is the time the whole invocation may take, reflection
included, and longer than zero. gRPC's service configuration writes its timeouts in the same form.
Each RPC is sent with a `grpc-timeout` of no more than what remains. This kind supplies none.
gRPC lets a client send a timeout of its own choosing, so a host that bounds the time may send that
bound. When it runs out before the bound RPC is opened, during reflection for instance, the
invocation is refused. After that, whichever side sees the time run out first decides the outcome: a
`DEADLINE_EXCEEDED` received is the server's status, and anything else is an exchange failure
(GRPC-P-52).

**GRPC-P-08 [pin]** One invocation is at most one bound RPC that the server may have acted on. A retry or
hedging policy in a service configuration, which gRPC libraries can apply unasked, is not applied, and
`idempotent` (OpenBindings §5.3) is not read. The losing reading lets a server's published policy
repeat effects for a caller that asked once. Whether to invoke again is the caller's decision.

**GRPC-P-59 [pin]** A bound RPC may be sent again only when the protocol shows that no
application processed it: it was never written to a connection, its stream was reset with
`REFUSED_STREAM`, or its stream is above the last stream identifier of a `GOAWAY` received (RFC 9113
§8.7). A connection lost without such a frame shows nothing (RFC 9113 §6.8). Three conditions hold as
well:

- nothing of a response has arrived, response headers included;
- the new RPC sends every request message already sent, unchanged and in order, before any other;
- the caller has not abandoned the invocation and its `timeout` has not run out.

Otherwise the invocation is an exchange failure. Sending again is never required, so ending there is
always right too. The losing reading leaves the conditions
out, as a gRPC library does that sends again after response headers. A server that breaks the protocol
could then make values come twice, and a stream could arrive without its beginning.

### 9.7. Value adaptation

`input` and `output` in binding data fit the operation's values to the request and response values of
§9.1 and §9.2. A binding describes how an operation's value corresponds to a protocol interaction. That
correspondence need not preserve every part of the value.

**GRPC-P-67 [convention]** `input` takes one of three forms:

- **Absent.** The input value is the request value.
- **A member map.** An object naming where the members of the request value come from (GRPC-P-68).
- **A string.** One JSONata expression, evaluated once over the input value alone (§9.8). An undefined
  result is a request message with no field set, on the terms of GRPC-P-33.

It applies to each input value by itself, in every shape, so one input value is still one request
message. A unary or server-streaming method without an input value applies it once: a member map then
supplies its constants, and an expression sees `$` undefined. A client-streaming or bidirectional
method without input values applies it never. The losing reading of an undefined result sends nothing
for that value of a stream, which would hide from the caller that a value went nowhere.

In every form the result is a request value: it must give a message by §9.1, and otherwise cannot be
sent. Any number taken from the input value keeps its exact value.

**GRPC-P-68 [convention]** A member map gives an object with a member for each of its slots that supplies a
value. A slot is named as a member of a request value is, and holds one of these:

| Slot value | Supplies |
| --- | --- |
| A string | The top-level member of the input value with that name; nothing when it is absent; `null` when it is `null` |
| `{"const": <value>}` | That JSON value, as if supplied |
| `"*"`, in at most one slot | An object of every input member that no other slot names, `{}` included |

One member can supply several slots. A member that no slot takes is no part of the request value,
whatever its value, and neither makes the binding unusable nor the call one that cannot be sent. A map
takes members, so a supplied input that is not an object cannot be sent. With no input value, only
constant slots supply values. A map evaluates nothing, no defaults, nesting or computation, so it is
no second transform language beside JSONata. Anything more is the string form. gRPC has no one place
for a body, so any slot can hold `"*"`, and an input member that is itself named `*` needs an
expression.

The binding's author decides which parts of the input take part, as in an expression, and answers for
realizing the whole declared operation (OpenBindings §5.3). The losing reading refuses a call that
supplies a member without a slot. It would separate a map from the expression that says the same, and
refuse a larger value that the operation accepts.

**GRPC-P-69 [convention]** A member map is static. When the request type is a message that ProtoJSON
writes as an object of its fields, a slot that names no field or extension of it, a slot that is the
JSON name of two (GRPC-P-63), or two slots that name one, make the binding unusable, whatever the
input. A name that an expression gives is judged with the value it stands in (§9.1). For any other
type the object the map gives is read as §9.1 reads it.

**GRPC-P-70 [convention]** `output` takes one of two forms:

- **Absent.** The response value is the output value.
- **A string.** One JSONata expression, evaluated once for each response message over that message's
  response view (GRPC-P-71), in order and when §9.2 would give the value (GRPC-P-47). Its result is the
  output value, `null` included. An undefined result gives no value for that message: a stream goes on
  with the next one, and a unary or client-streaming call succeeds without a value.

A message that cannot be read is never passed to `output`. When an evaluation fails, the invocation
completes with `openbindings.grpc.response`. An RPC still open is cancelled, values already given
stand, and no value follows.

There is no member map for `output`: the expression `{'item': $$}` says what one would say.

**GRPC-P-71 [pin]** An `output` expression sees:

- `$`: the response value;
- `$metadata`: an object of the custom metadata in the response's headers, keyed by name. Values of one
  name are joined with `,` in the order received, as gRPC lets any intermediary do, and each is without
  spaces at its ends, which gRPC lets anyone remove. A value of a name ending `-bin` is split at commas,
  as gRPC requires, and each part written in Base64 with padding (RFC 4648 §4). Names GRPC-P-54 keeps
  from context are absent. So is any name with a value that is not printable ASCII or, for `-bin`, not
  Base64: gRPC forbids an error for the first and lets a receiver throw it away, and the second is
  treated alike. The whole name goes, since a joined value does not show which part was at fault.

A field without presence that holds its default is absent from `$` (GRPC-P-05). An expression that
needs its value says what absence means, as the example below does: `$number(quantity)` alone would
give no value for a quantity of zero. Trailing metadata is not there. It arrives with the final
status, after a stream's values are given. The status is not there either, since only `OK` lets a
single value be given and a stream's value does not wait for it.

This binding realizes an operation that takes `{"id": ..., "warehouse": ...}` and gives a number. It uses
the example of §2.3:

```json
{"selector": "stock.v1.Stock/Lookup", "input": {"sku": "id"}, "output": "$exists(quantity) ? $number(quantity) : 0"}
```

`{"id": "A", "warehouse": 7}` sends the message `0a0141`, and the response `0a01411005` gives `5`. The
response `0a0141`, whose quantity is zero, gives `0`. The expression `"input": "{'sku': id}"` says the
same as the map (vectors G-268, G-269 and G-435).

> **Open question 2.** Should binding data have a third member, `failure`, that makes values of chosen
> unsuccessful statuses? Without one, an operation that answers "not found" with a value cannot be bound
> to a method that answers with the status `NOT_FOUND`. Adding it after publication needs a new
> identifier.

### 9.8. The JSONata evaluation boundary

**GRPC-P-72 [pin]** Rules OA31-047 and OA31-049 to OA31-052 of the [OpenAPI 3.1
kind](../openapi-3.1/openbindings.openapi-3.1.md#85-the-jsonata-evaluation-boundary) are rules of this
kind, as that document stands at commit `622afc971d72` of this repository, whose bytes have SHA-256
`d76922487b0a368d3929ab58c1effe41e0d57f56584eca860a1a4de25509cb04`. They say what an expression means
at the pinned release (§2.2), what its result is, when a number stays exact, how a pattern is read and
when an evaluation fails. One expression so means the same in both kinds. At publication this rule
cites the published `openbindings.openapi-3.1@1` in place of the commit. They are read with these
differences, and no others:

| There | Here |
| --- | --- |
| "This kind", "this document", "(§3)" | This kind, this document, §2.2 |
| OA31-048, what an expression sees | GRPC-P-73 |
| `$json`, `failure`, `$headers` | Not in this kind |
| A failed `output` ends with `openbindings.openapi.response` | It ends with `openbindings.grpc.response` (GRPC-P-70) |
| A failed `input` refuses the invocation | It is an input value that cannot be sent (GRPC-P-41), so on an RPC already open it ends as that rule says |
| OA31-006, on refusing in advance | GRPC-P-12 |
| Members of an object are in the order of the JSON text | So are those of an input value. Protobuf gives the members of a response value no order, and gRPC gives the names in `$metadata` none. Any order conforms, and an expression that depends on it can give any of the results |

A 64-bit integer of a response is a string (GRPC-P-05), so `$number` of it is a conversion, and gives the
nearest binary64 value.

**GRPC-P-73 [convention]** An expression sees one value and, in `output`, the binding `$metadata`, and
nothing else: no other value of the stream, no context, no credential, no part of the schema or the OBI,
and no function beyond JSONata's built-in functions at the pinned release. `$$` is JSONata's name for the
whole value it is given. As the value of an object member, at any depth, it gives that value unchanged,
where `$`, inside an object that is itself inside another, reads an array of one as its item and an empty
array as nothing.

### 9.9. Values and schemas

**GRPC-P-60 [convention]** Acting on a binding needs no evaluation of the operation's `input` or
`output` schema, neither before nor after adaptation. A value the operation's schema admits and no request
message can hold is refused here.

## 10. Exclusions and limits

**GRPC-P-61 [exclusion]** These are outside the accepted domain, each for the reason given:

| Outside | Why |
| --- | --- |
| Files of an edition after 2024, Edition 2026 included, or of one descriptors mark as unstable | Edition 2026 is released. This revision covers proto2, proto3 and editions through 2024, and refuses a method that needs a later file before anything is sent. A later revision, with its own identifier, may admit it |
| Connect and gRPC-Web | Other protocols with their own framing and errors. Connect has its own kind |
| Messages in a coding other than Protobuf's binary one | gRPC permits custom codings, and nothing standard describes their messages |
| Target forms of gRPC's name resolution, such as `dns:`, `unix:` or `xds:` | Which exist, and what they reach, differs among gRPC's own libraries. A host may still resolve and connect as it likes for a `host:port` |

**GRPC-P-62 [limit]** These are admitted, with what is not covered:

| Admitted | Not covered |
| --- | --- |
| Status messages and rich error details | They reach no caller through the kind, since no schema declares which can occur |
| `content` as a descriptor set | Its binary form. ProtoJSON is the only JSON form it has |
| Methods that depend on a service configuration, such as for load balancing | The configuration is not read as part of a binding's meaning |

## 11. Security considerations (informative)

Treat documents, schemas, responses and reflected descriptors as hostile. The rules cited carry the
force.

- **A document chooses the destination.** Its `location` can name any host and port the machine can
  reach, internal ones included. Hosts apply destination policy after name resolution, and refuse
  before connecting (OpenBindings §9).
- **Metadata over plaintext is readable.** An entry of `credentials` under a `grpc://` destination was put
  there for a connection without TLS. A host can refuse it all the same, as many gRPC libraries do.
- **Hosts recognize only marked secrets** (GRPC-P-65). Whoever stores, shows or logs context knows that
  `credentials` holds secrets, and knows nothing about `metadata`. Suppliers put credentials in the first.
  `metadata` also follows a replaced target, and `credentials` does not.
- **Reflection is a request of its own.** A source with only a `location` makes the invoker ask that server for
  its schema before the call.
- **Reflection sees the credential too** (GRPC-P-18), before the method is known to exist.
- **Expressions can copy a response into a value**, `$metadata` included. Server metadata can hold a
  session or a token. What an `output` leaves in a value goes wherever the operation's output goes.
- **Reflected schemas are the server's words.** What a server shows can depend on who asks, so a host
  that keeps a schema obtained with one caller's credential can show it to another.
- **`Any` names choose lookups.** Under reflection a response can make the client ask the same server for
  types (GRPC-P-17). A host bounds how many and how deep.
- **Replaced targets and server names** make a client trust another machine. They are for the party that
  may decide that. See open question 1.
- **Unbounded input.** Descriptor sets, imports, nested messages, compressed messages, endless streams and
  expressions can exhaust memory or time. Hosts set bounds.
- **Repeated effects.** After an exchange failure the operation may have happened (GRPC-P-52). A status
  other than `OK` does not prove that it did not: gRPC's own table says `DEADLINE_EXCEEDED` "may be
  returned even if the operation has completed successfully".
- **Diagnostics repeat the server's text.** Status messages and details can hold personal data or
  credentials, and are never instructions.

## 12. Realization through the project's interfaces (informative)

One realization through the project's interface drafts follows. The meaning above stands for any other
invocation surface.

**Binding invocation.** In the binding invoker's realization, a refusal is `ERR_REFUSED`, context
required is `CONTEXT_REQUIRED` with the context document's challenge, `{message, schema}`, whose schema
describes what GRPC-P-57 says will proceed, an exchange failure is
`ERR_EXECUTION_FAILED` and cancellation `ERR_CANCELLED`. The two kind identifiers are the error's code,
with no data.

**Refusal classes.** The corpus tells refusals apart by class. Reporting one
is optional.

| Class | The refusal comes from |
| --- | --- |
| `notValid` | Source or binding data that is not valid, embedded `content` failing a gate included |
| `unusable` | A method, or a declaration it needs, that is missing or defective, reflection that gives none, or a slot GRPC-P-69 names |
| `excluded` | Something GRPC-P-61 names |
| `cannotBeSent` | A condition of this invocation: its input values, a string `input` that fails as §9.8 states, or its context, a `timeout` that runs out before the bound RPC is opened included |
| `notSupported` | A refusal GRPC-P-12 permits where no rule requires one, such as an evaluation past a bound |

**Pull.** A pull that reads a source offers its methods as operations, and leaves out the reflection
and health services unless asked. It writes the smallest complete descriptor set for a schema of
several files, options included (GRPC-D-10). It can say that a `host:port` source needs `transport` or
`server` in context, that a request has required fields, and that ProtoJSON names differ from the
schema's. How it names operations and writes their schemas is its own. Pull writes neither `input` nor
`output` when the operation's values are the method's own, and says which response fields can be
absent (GRPC-P-05). A member map that pull writes takes every member the operation it writes declares.
A tool may point out a declared member that no slot takes, which is an observation about the binding
and no failed call.

**Source check.** In the kind descriptor's realization, `checkSource` applies the first three gates of
GRPC-P-15 and asks no server.

## 13. Rules

Each rule is the paragraph carrying its identifier. This list gives every rule in order with its label.

- §1 Status and identifier: GRPC-D-06 convention, GRPC-D-07 convention.
- §2.1 Conventions: GRPC-P-09 incorporated, GRPC-P-10 convention, GRPC-P-11 convention, GRPC-P-12
  convention.
- §2.2 Authorities: GRPC-P-13 convention, GRPC-P-14 convention.
- §3 Accepted source representations: GRPC-D-04 convention, GRPC-D-01 convention, GRPC-P-15
  convention, GRPC-P-16 incorporated, GRPC-P-01 pin, GRPC-P-17 pin, GRPC-P-18 convention.
- §4 `location`: GRPC-D-02 convention, GRPC-P-02 convention, GRPC-P-19 incorporated, GRPC-P-20
  pin, GRPC-P-21 convention.
- §5 `content`: GRPC-D-08 pin, GRPC-D-09 pin, GRPC-D-11 pin, GRPC-D-10 incorporated.
- §6 Composition: GRPC-P-22 convention.
- §7 `selector`: GRPC-D-05 convention, GRPC-D-03 convention, GRPC-P-23 convention.
- §8 Target and interaction: GRPC-P-04 incorporated, GRPC-P-24 incorporated, GRPC-P-25 pin,
  GRPC-P-26 convention, GRPC-P-27 incorporated, GRPC-P-28 incorporated, GRPC-P-29 incorporated,
  GRPC-P-30 incorporated.
- §9.1 Input mapping: GRPC-P-03 incorporated, GRPC-P-31 convention, GRPC-P-32 pin, GRPC-P-33 pin,
  GRPC-P-34 incorporated, GRPC-P-35 pin, GRPC-P-63 pin, GRPC-P-36 pin, GRPC-P-37 pin, GRPC-P-38
  pin, GRPC-P-39 pin, GRPC-P-78 pin, GRPC-P-64 pin, GRPC-P-40 pin, GRPC-P-41 convention.
- §9.2 Decode: GRPC-P-05 incorporated, GRPC-P-43 pin, GRPC-P-44 pin, GRPC-P-45 limit, GRPC-P-46
  pin, GRPC-P-47 convention.
- §9.3 Configuration points: GRPC-P-48 configuration point, GRPC-P-49 configuration point.
- §9.4 Classification: GRPC-P-06 incorporated, GRPC-P-51 convention, GRPC-P-52 pin, GRPC-P-53
  convention.
- §9.5 Credentials: GRPC-P-07 convention, GRPC-P-65 convention, GRPC-P-54 pin, GRPC-P-55
  convention.
- §9.6 Binding context and attempts: GRPC-P-56 convention, GRPC-P-57 convention, GRPC-P-58 pin,
  GRPC-P-08 pin, GRPC-P-59 pin.
- §9.7 Value adaptation: GRPC-P-67 convention, GRPC-P-68 convention, GRPC-P-69 convention,
  GRPC-P-70 convention, GRPC-P-71 pin.
- §9.8 The JSONata evaluation boundary: GRPC-P-72 pin, GRPC-P-73 convention.
- §9.9 Values and schemas: GRPC-P-60 convention.
- §10 Exclusions and limits: GRPC-P-61 exclusion, GRPC-P-62 limit.
