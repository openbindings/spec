# gRPC draft: development notes

These notes are informative and exist only on this development branch, based on `21c16bc`. They describe the state of the [candidate text](openbindings.grpc.md) and its fixtures. They change no rule and settle no open question; where they differ from the candidate, the candidate governs.

## Scope and caveats

The candidate proposes `openbindings.grpc@1`. The identifier is unpublished and the text can still change. It covers source and binding `data`, embedded schemas and Server Reflection, all four method kinds, ProtoJSON correspondence, target and transport security, metadata, deadlines and final-status classification.

That is what the text specifies, not what any implementation supports. In particular:

- The examples use a private test kind, `local.grpc.ac13`, not the proposed identifier. Their loopback address is illustrative.
- The Connect candidate cites this one, so a change here has to be evaluated there too.
- Publication review has not happened.

## Fixtures and executable behavior

The files in `examples/` are data. They state expected results, contain no runner and are not a conformance corpus. A listed case is not evidence that an implementation passes it.

| File | Describes |
| --- | --- |
| [stock.obi.json](examples/stock.obi.json) | An embedded proto3 descriptor set with one binding per method kind |
| [stock-reflection.obi.json](examples/stock-reflection.obi.json) | A location-only source with one unary binding |
| [data-cases.json](examples/data-cases.json) | 17 source cases, 9 binding cases and 1 core-document case |
| [value-cases.json](examples/value-cases.json) | 17 input and 9 output cases, with messages as protobuf bytes |

These files have no cases for:

- string `.proto` content, proto2, Editions or groups
- the reflection exchange, including the `v1alpha` fallback
- target replacement, transport elections or TLS
- metadata or deadlines
- bidirectional dispatch when output is awaited before any input
- `Any` and wrapper types, or floating-point fields

The candidate's [§10](openbindings.grpc.md#10-conformance) describes processor scenarios in the project's conformance corpus. Those are separate from the files above.

Executable experiments live in the SDK repository under [`experiments/grpc`](https://github.com/openbindings/sdk/tree/codex/grpc-development/experiments/grpc) on its development branch (base `46f53365`, trials pinned to `66da8938`). Consult them for what has actually been run. Their behavior is evidence for review, not a definition of this kind, and passing trials do not establish full support.

## Unresolved decisions

**TLS when the target is replaced.** A `grpcs://` *effective* target always uses TLS ([§4](openbindings.grpc.md#4-location)). Binding context may replace the target ([§9.3](openbindings.grpc.md#93-configuration-points)), and the text does not say whether a source's `grpcs://` requirement survives replacement by a `grpc://` or bare address. Read literally, the replacement's own form decides, so replacing the target can remove TLS. Decide whether that is intended, needs an explicit plaintext election or is refused.

**Single-response timing.** Unary and client-streaming output is delivered only when the RPC ends with `OK` ([§9.2](openbindings.grpc.md#92-decode)). A message followed by a non-`OK` status therefore yields no output, unlike the streaming kinds, where delivered values stand. Decide whether to keep this or deliver the message on arrival.

**Unknown fields.** Unknown JSON members in input are refused ([§9.1](openbindings.grpc.md#91-input-mapping)). The text does not address unknown protobuf fields in a response, such as those from a server with a newer schema. Decide whether they are omitted, reported or treated as a failure.

**Numeric fidelity.** Accepted numbers are carried exactly or refused, never rounded.

- Read literally, this refuses `0.1` for a `double` or `float` field, which cannot hold it exactly. Decide whether the rule is limited to integer fields.
- Runtimes that parse JSON numbers as binary64 may lose a large `int64` before the mapping sees it. Exact handling has to start at the parser.
- Whether ProtoJSON accepts `100.0` and `1e2` for an integer field still needs checking against the pinned text.

**Unset `Value`.** Absent input for a `google.protobuf.Value` request sends a message with no `kind` set, while `null` sends `null_value`. The only fixture is an illustrative request case. Decide whether sending an unset `Value` is acceptable, and state the result for one received in a response, at the top level or nested: an unrenderable message fails, but an empty message is also described as a value.

**Editions.** The text accepts Editions 2023 and 2024 within the limits in [§3](openbindings.grpc.md#3-accepted-source-representations).

- It calls for option-stripped descriptors, but Editions features are stored in options, so removing all options can change a schema's meaning. Decide which options must be kept.
- The `json_format` limit names only editions files. Decide how it applies to proto2.
- Parser and runtime coverage of each edition needs to be established separately.

**Groups.** Proto2 groups and `DELIMITED` encoding are refused within a bound method's message closure and ignored outside it. Decide whether a refusal affects only that binding or the whole source, since the check is per method but is described as happening at descriptor load. Also decide whether excluding groups is right for this revision.
