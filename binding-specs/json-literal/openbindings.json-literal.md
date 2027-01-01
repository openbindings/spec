# JSON Literal

This 0.2 candidate uses the private kind string `local.json-literal.r1`. It has no publication identifier. Each binding states an operation's complete answer. The answer is public to anyone who can read the document.

The [example](example.obi.json) binds `hours` to `["09:00","17:00"]`. Running `ob invoke example.obi.json hours --no-input -F json` gives **one array**. Replacing that array with `[]` still gives one answer. The [invalid example](invalid.obi.json) leaves the answer out.

## Source and binding

[OpenBindings 0.2](../../openbindings.md) governs document conformance, native references, member presence and JSON equality. The following conventions define this kind. It uses no outside format, artifact, address or service.

- **LT-01 and LT-02.** The source names this exact kind. Omit source `data`. Any supplied source data, including `null`, makes the source unusable for this kind.
- **LT-03 and LT-04.** Supply binding `data`. Every JSON value, including `null`, is an answer. An absent member provides no answer and the binding must be refused.
- **LT-05 and LT-06.** Use the supplied value itself. Do not interpret strings, special keys, expressions or references inside that value. Preserve all array items in order, object names and values, and every number exactly. Equivalent JSON spelling is permitted. A number rounded to a different value fails this rule.
- **LT-07.** If the implementation cannot carry the value exactly it must report failure. It must never send an approximation or omit part of the answer.

Resolve native references supplying a binding or its source according to the document model first. Failure to obtain either leaves its contents unknown. It gives no evidence of a missing member. A host requiring a fully conformant document can withhold a call before this kind sees it. Operation schemas describe each value separately. This kind supplies no schema defaults or conversions.

## Invocation

**LT-08 and LT-09.** Emit the answer once and complete successfully. Read no input and do not wait for a first value or a close. Zero, one or many supplied inputs have no influence. No new invocation follows from an extra input. A caller observing completion may have undelivered inputs. An enclosing graph determines which invocations occur and whether any of them receive a value.

**LT-11 and LT-12.** The provider performs no external action, reads no context and starts no process. It requires no credential. Ignore supplied context. It provides source checking and invocation. It has nothing to pull.

**LT-13.** Check the source before the binding and check both before emitting anything. Refuse an invalid source or binding. A carrier or implementation limit is an execution failure. Cancellation and transport failure cannot undo a value already delivered or an action another operation performed.

When the project's portable invocation interface is used, invocation requires no prior preflight. If requested, preflight is advisory and checks the same conditions. A refusal returns `ERR_REFUSED` with data `{"reason":"source-data"}` for LT-02, otherwise `{"reason":"binding-data"}` for LT-04. The interface governs cancellation and transport failure.

## Conformance

Each [case](conformance/cases.json) specifies the optional source member `sourceData`, the optional binding member `data`, supplied `input` values and the exact ordered `output` values. Preserve presence and parse numbers exactly. An absent `reject` expects successful preflight and completion. Otherwise its value is the reason expected at preflight and invocation. Keep the caller's input open when checking independence. Test cancellation and host limits separately from document faults.
