# Standalone JSONata

This 0.2 candidate uses the private string `local.jsonata.r1`. The expression realizes an operation. It does not transform individual messages in another interaction. The [example](example.obi.json) computes a line total. With `ob invoke example.obi.json lineTotal --input '{"quantity":3,"unitPrice":0.5}' -F json` the answer is `1.5`. The [invalid example](invalid.obi.json) omits the operand after the multiplication sign.

## Meaning and scope

[OpenBindings 0.2](../../openbindings.md) governs conformance, native references, member presence, operations and JSON values. [JSONata 2.2.2](https://github.com/jsonata-js/jsonata/tree/6c7e95fdbf4405a1e741852a7cd8cd985b4305bb) defines the expression language and evaluation, including functions, selection, predicates, sequence processing, errors and argument conventions. Use ECMAScript 2020 where the reference relies on that host language. The mapping below defines the project conventions, including preservation of carried numbers. A specific evaluator's limitations do not redefine JSONata.

**JN-01 to JN-03.** The binding's `data` must be one string containing a valid expression. The source has no `data`. An explicit `null` is present in either place. Resolve native references supplying the source and binding first. An unavailable entry is unknown. No additional document is fetched. Check source and syntax without evaluating. The expression `'eu'` gives a string. The expression `eu` looks up a field.

**JN-04 to JN-07.** Use the full language of the named release. Give the evaluation a private view of its root. It cannot modify the caller's values. Use the release's initial focus and root conventions for `$` and `$$`. Supply no host bindings, user credentials, filesystem or network access. In particular the operation supplies no `$part`, `$headers`, `$status` or `$json` extension. Normal local variable bindings still work. Time and random functions can depend on the host as in the named release. An implementation lacking a required capability must report its limit.

## Completion and result

**JN-08.** Evaluate exactly once after the caller ends input successfully, even when the expression is constant. Do not treat a pause, failed input or cancellation as successful closure. With no input the root is undefined. One delivery is one root, including an explicit null or an entire array. A call of `$sum($)` over one `[2,3]` returns 5.

**JN-09.** Standalone evaluation has a single root. Refuse a second input as soon as it arrives, even for a constant expression. Do not evaluate or wait for the end of input in this case. Two deliveries of 2 and 3 cannot serve as one array. To evaluate over both numbers, supply one array as in JN-08. This rule belongs to this operation. A transform in another kind still runs per delivery according to that kind.

**JN-10 to JN-12.** Apply the language's normal sequence rules. A JSON result gives one output, followed by completion. A list, including an empty array, is one value. Undefined succeeds without an output. Explicit null gives one output. Fail if the result contains anything outside JSON, including a function or a nonfinite number. Earlier operations of an enclosing graph keep their outputs and effects.

## Numeric fidelity

**JN-13.** A number copied from input keeps its exact JSON value, including through selection, variable binding, construction and functions returning an original item. Equal binary64 representations do not license substituting one input value for another.

**JN-14.** Use the reference's binary64 semantics for computations. Fail if computing or converting to text would consume an input integer that cannot be represented exactly. For a comparison involving such an integer, fail if replacing it with the binary64 approximation changes the comparison result. Comparing a value with itself still works. Computations on decimals can round. Copying the same decimal must preserve it. A transformation that invokes the language's own text conversion is subject to those conversion rules.

**JN-15.** Written numbers and numbers parsed from text follow JSONata. In the expression `9007199254740992 + 1`, the computed result is 9007199254740992. A supplied integer 9007199254740993 passed through `$` remains 9007199254740993. Using that supplied integer in `$ + 0` must fail. A consumer should transport identifiers with exact JSON support.

## Failures, authority and recovery

**JN-16 and JN-17.** A failed expression emits no value. It reports refusal with no effect of its own. Preserve the author's message from `$error` or a failing `$assert`, including the reference's substitutions. Do not substitute an evaluator diagnostic for the author's text. A missing or empty message supplies no author text. If a host cannot carry the whole message, disclose the limitation and never attribute a shortened message to the author. The message may contain input values. Treat it as caller data and keep it out of incidental logs.

**JN-18.** Check the source before the binding. Distinguish an unsupported feature or a limit on work, depth or memory from invalid data or a failed expression. Return no substitute answer. Syntax rejection can precede input. Evaluation failure cannot.

When the project's portable invocation interface is used, a refusal returns `ERR_REFUSED`. Its data contains `reason` equal to `source-data` for a source with data, `binding-data` for missing, mistyped or invalid expression data, `input-value` for a second delivery, `failed` for evaluation failure or `implementation` for an evaluator limitation. The optional `error` member carries the author's text on a failed evaluation. The interface governs host cancellation and carrier failure.

**JN-19 and JN-20.** This binding starts no program and contacts no external service. Supplied context is ignored. It supports checking and invocation, with no remote artifact to pull. The binding text is visible to anyone who can read the document. A host may restrict execution of untrusted expressions. Operation schemas describe each delivered value and each output. They do not supply an evaluation context.

## Conformance

Each [case](conformance/cases.json) gives optional source `sourceData`, optional binding `data`, ordered `input` and ordered `output`. Preserve exact numbers and distinguish absence from null. A `reject` is the reason for preflight and invocation refusal. Otherwise preflight succeeds without a challenge. A `refuseOnSecond` is the reason on receipt of a second delivery while input remains open. A `failure` is the reason on invocation after clean close, with `error` if supplied. Other cases complete successfully. Check open input, failed input, cancellation, effects and exact error transport separately.
