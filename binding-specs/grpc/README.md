# gRPC kind candidate

[openbindings.grpc.md](openbindings.grpc.md) is the unpublished candidate for
`openbindings.grpc@1`. This page is informative and adds no requirements.

One kind covers gRPC with Protobuf messages from proto2, proto3 and Editions 2023 and 2024 files, in
any mixture, all four call shapes, plaintext and TLS, and schemas carried in the document or asked
for by server reflection, v1 or v1alpha. The [corpus](conformance/README.md) beside the document has
an example for every rule that an exchange can show. No independent implementation has run it yet.

## Publication completeness

| [PB-02](../PROJECT-POLICY.md#pb-02-publication-completeness) item | Where the candidate answers it |
| --- | --- |
| 1. Artifact, representations and editions | GRPC-D-01, GRPC-D-08 to GRPC-D-11, GRPC-P-13, GRPC-P-15, GRPC-P-16, GRPC-P-61 |
| 2. Address interpretation and acquisition | GRPC-D-02, GRPC-P-01, GRPC-P-17, GRPC-P-18 |
| 3. Source data and its presence or absence | GRPC-D-04, GRPC-D-01 |
| 4. Composition and bases | GRPC-P-22, GRPC-D-08, GRPC-D-09. There is no base: imports resolve by file name |
| 5. Target and binding data | GRPC-D-05, GRPC-D-03, GRPC-P-23, §9.7 |
| 6. Interaction, cardinality and lifecycle | GRPC-P-04, GRPC-P-24 to GRPC-P-30, GRPC-P-08, GRPC-P-59 |
| 7. Value correspondence, success, failure and runtime choices | §9. Its JSONata edition and boundary (PB-04) are in §2.2 and §9.8 |

## Writing a binding

- Put the server's address in `location`, always with its port: `grpcs://api.example.com:443`. Use
  `grpcs://` whenever the server speaks TLS. A plain `host:port` makes every caller say.
- Leave `content` out if the server offers reflection to those who will call it. Otherwise carry the
  schema: the text of a single file that imports nothing but the files Protobuf bundles (GRPC-D-11), or a descriptor
  set for anything larger. Write the set with a Protobuf compiler, imports included, and convert it to
  JSON. Do not strip its options, which hold the settings of Editions files.
- Name the method in `selector` as `package.Service/Method`.
- When the operation's values already are the method's ProtoJSON values, leave `input` and `output` out.
  Otherwise map members: `"input": {"sku": "id"}`. Map every member the operation declares, unless
  leaving one out is meant: a member without a slot is ignored, and no caller is told. Use an
  expression for nesting, computation or choices, and for `output`: `"output": "$exists(quantity) ? $number(quantity) : 0"`.
  A field at its default is left out of the response value, so an expression that needs it says what its
  absence means. `$number(quantity)` alone gives no value for a quantity of zero.
- On a stream, `input` and `output` apply to each value by itself. An `output` without a result gives no
  value for that message.
- Say in the operation's description when it takes or gives several values. The binding does not say it,
  and a caller sees it only in the source's schema.
- Write the operation's schemas for ProtoJSON values. 64-bit integers come back as strings. Fields at
  their default are left out, so no output member without presence can be required. A field the server
  adds later never appears, and an enum may give a number where the server knows more names than you.
- Say in the description which credential the method wants and the metadata name it goes under. gRPC
  schemas have no place for it, so nobody can work it out from the source.

## Calling through a binding

- The outcome says whose answer it was. `openbindings.grpc.status` is what the server answered. It
  does not always mean that nothing happened: `DEADLINE_EXCEEDED` can come after the work was done. An
  exchange failure means that no answer is known, and the call may have happened or not.
- No status code or message comes with an outcome. A host's diagnostics can show them.
- An input value with a misspelled member is refused before anything is sent, except in the middle of a
  stream, where it ends the call. The same goes for an `input` expression that fails. A member map
  ignores the misspelled member instead.
- Context is `server`, `transport`, `credentials`, `metadata` and `timeout` (GRPC-P-56). Put a credential
  under `credentials`, beside the address it is for. It then goes nowhere else, and a host knows that
  it is secret. Under `metadata` neither holds.
- To call a local copy of a server whose source says `grpcs://`, run it with TLS under a certificate your
  machine trusts, and set `server.baseUrl`. A `grpc://` address is refused (open question 1).

## Open choices

| Question | State |
| --- | --- |
| Whether a source's `grpcs://` still requires TLS after context replaces the address | Open question 1. The text says yes. Either answer is fixed once the identifier is published (PB-03) |
| Whether binding data can turn chosen statuses into values (`failure`) | Open question 2. Without it, an operation that answers "not found" with a value cannot be bound to a method that answers with `NOT_FOUND` |
