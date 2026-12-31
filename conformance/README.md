# OpenBindings Conformance Corpus

Test fixtures and scenarios for what an OpenBindings document means, keyed to the rules of `openbindings.md` §10 and to the sections whose text answers each case.

The corpus is reference material, not part of the specification: the specification (`openbindings.md`, with `openbindings.schema.json` as OBI-02 applies it) is the sole source of meaning and conformance, where specification and corpus disagree the specification governs, and a rule without fixtures is no less binding. Being outside the specification, the corpus may speak of the software it exercises; what each case asserts is what a document means.

A document given as a JSON value (`document`) stands for its serialization as UTF-8 JSON text with no byte-order mark, each number at its exact value. Inputs that a JSON value cannot carry use `documentText` (exact Unicode text) or `documentBase64` (exact bytes).

## Status

The fixtures in `document/` and `scenarios/` test the current unreleased
draft, including native references, consumer-local declarations, schema
environments and assessment against explicitly supplied representations. The manifest indexes
these cases. This is a qualification baseline, not a claim that any SDK passes it.

`draft-checks/` retains focused design checks. A
runner must run the complete manifest and report its actual results.
`SOURCE-MODEL-DRAFT.md` records the remaining
implementation and family-candidate work.

A release carries this file, the manifest, the two schemas, `document/` and
`scenarios/`. Everything else named here is in the specification repository,
<https://github.com/openbindings/spec>.

## Coverage

Each row names a rule of §10 or a section of `openbindings.md`, the files that cite it, and what they cover. `node scripts/verify-corpus.mjs` checks that every rule has a row, that every rule or section a file cites has one, and that each row lists exactly the files citing it; a rule row without files must be marked **Deferred**.

| Cited | Files | Coverage |
|---|---|---|
| 5 | `document/section-5.json` | Author claims. Each document carries a claim a plausibility heuristic would doubt (an `idempotent` claim either way, examples outside their schemas, and realization, consumption, and correspondence claims a description seems to contradict); whether a claim is true is outside conformance, so each document conforms. The fixtures concern the document only: whether a claim holds against a realization, the software the OBI describes, or a published set of operations is outside any document fixture. |
| 5.1 | `scenarios/5.1-names.json`, `scenarios/5.1-examples.json` | Which operation a string identifies: keys and aliases alike, exact strings only (case, white space, a trailing newline, prefixes, qualified segments), prototype-like names, `x-` keys, and the keys of other maps, which identify nothing; an operation's bindings are those whose `operation` holds its key, whatever their `deprecated`, `preference`, and `data`. What examples claim for each value: true, false, no claim where no schema is stated, undefined, and resting on a resource the document does not contain. |
| 5.2 | `document/section-5.2.json` | A source's data is arbitrary JSON, and the source position makes no schema of it. While no native reference selects them, schema-shaped values, dialects, IDs, duplicate anchors, dynamic anchors, malformed or dangling references and nested OBI documents in source data do not enter the schema inventory or affect conformance. |
| 5.3 | `scenarios/5.3-preference.json` | What the author signals about two bindings. The higher `preference` is the stronger, up to both ends of the range. Equal values, an omitted value and bindings of different operations give no order. `deprecated` recommends migration only when it is `true`, and neither signal affects the other. Extensions named after the fields signal nothing. |
| 5.5 | `scenarios/5.5-values.json` | Values against schemas under JSON Schema 2020-12: format annotations, ECMA-262 edition 11 patterns in Unicode mode, recursion, exact numbers, the eight default meta-schemas and contained identifiers that take precedence, supplied external schemas and dialects, no stated schema, and dependence on undefined or external results through applicators and annotations. Pointers into identified and nested relative resources preserve their bases. Malformed references within identified resources stay undefined. Former missing-target, ambiguous-name and document dynamic-anchor value scenarios now assert document nonconformance under OBI-12 or OBI-14. |
| 6 | `scenarios/6-kinds.json` | Whether a binding meets a `kinds` constraint, compared with the kind of the binding's source: kinds are exact strings, with no case folding, trimming, Unicode normalization, URI or URN normalization, decomposition, or inferred order; URI-shaped kinds are names, not addresses; the kind is read from the source the binding names, never from another source or from an extension on the binding; `kinds` is an any-of constraint, and without it a dependency places no constraint on kind. |
| 7 | `scenarios/7-native.json` | Adopted aliases, consumer keys, dependency kinds, example claims, dynamic scope, schema bases and external evaluation in the defining environment. |
| 7.4 | `scenarios/7.4-dynamic-scope.json` | Recursive children exercise ordinary references, static anchors and the outermost matching dynamic anchor across two and three resources. |
| 10 | `document/section-10.json`, `scenarios/10-conformance.json` | Assessment with external representations, known violations with incomplete evidence, incompatible uses, empty maps, adopted claims and schema environments. Whether a text conforms, beside the rule fixtures: the `version` field and an `x-openbindings` extension do not change the declared version, the patch number carries no meaning, a violating document violates the rules it breaks, and an escape that denotes an unpaired surrogate makes a text non-conformant. A text declaring a version that no published text governs (`0.3.0`) is not assessed, while a lookalike that declares no version (its `openbindings` member repeated) is governed by these rules and assessed. |
| OBI-01 | `document/OBI-01.json` | Complete. The fixture format's mutually exclusive `documentText` and `documentBase64` carriages preserve exact input text and bytes, covering malformed JSON (a truncation, a `NaN` literal, a trailing comma), malformed UTF-8, a leading UTF-8 BOM, and duplicate keys at root and nested positions, including a key that repeats another only once its escape is decoded (RFC 8259 §8.3), and escapes that denote unpaired surrogates in string values and member names, inside an embedded schema too, with a surrogate pair and an escaped noncharacter as positives, in addition to ordinary positives. A text that declares no version (§8.1, Version declaration: one that is not UTF-8, has a leading byte-order mark, does not parse as JSON, or repeats its `openbindings` member) is governed by these rules, whatever version it looks like it holds; an ill-formed byte anywhere in a text means it declares no version, so a text reading `0.3.0` with an ill-formed byte in another member violates OBI-01. A text that violates OBI-01 is non-conformant through it alone: OBI-02 to OBI-16 apply only to JSON values whose texts meet OBI-01 (§10). |
| OBI-02 | `document/OBI-02.json` | Structural constraints and optional members of current OBI-defined objects. A binding requires `operation` and `source`; a source requires a non-empty string `kind`, and a missing, empty, or non-string kind violates OBI-02 alone, never OBI-07. Source data and binding data may be any JSON, including present `null`; a source's `description` is a string, and only the listed members and `x-` extensions are allowed. The removed root `resources` map and the removed binding `kind` and `content` members are unknown fields. `sources` must be a map of source objects whose keys follow the name grammar. Reference name syntax overlaps OBI-06, OBI-07, and OBI-08; an unfamiliar kind is valid, and a non-empty kind has no grammar. Preference covers type, both bounds and the spelling 1.0. |
| OBI-03 | `document/OBI-03.json` | Complete. An empty prerelease (`0.2.0-`) is not SemVer. Every positive declares a version on the 0.2 line, the only line with text. A missing, non-string, or non-SemVer member, one nested below the root, and a text that is not an object declare no version, so these rules govern them; a text declaring another line is not governed by them (§10), so no fixture holds one, and `scenarios/10-conformance.json` carries the `not-assessed` case. |
| OBI-04 | `document/OBI-04.json` | Every map key category and aliases, including source keys. x- source keys are ordinary entries and must be nonempty; names inside a source's data are unconstrained. Includes non-string aliases and names ending in a newline. |
| OBI-05 | `document/OBI-05.json` | Complete. An identifier shared by two operations is invalid. An alias repeated within one operation or equal to its own key is allowed; names that differ only in case are distinct. |
| OBI-06 | `document/OBI-06.json` | Complete. A binding's `operation` requires an exact key match. An alias alone or a difference in case does not qualify; a prototype-like name is a name like any other. |
| OBI-07 | `document/OBI-07.json` | Complete. A binding's `source` matches only source keys, not a key that differs only in case, and nothing when the document has no `sources` map; a prototype-like name is a name like any other, several bindings may name one source, and a source no binding names is permitted. |
| OBI-08 | `document/OBI-08.json` | Complete. A dependency's `operation` requires an exact key match. An alias alone or a difference in case does not qualify; fixtures also cover repeated operation use across named dependencies, simultaneous binding and dependency relationships, and prototype-like key handling. |
| OBI-09 | `document/OBI-09.json` | Complete. Wrong `$schema` values at the top of a schema position, nested inside a schema that declares `$id`, and under the legacy `definitions` keyword are negatives; a `$schema` member in an example value or a source's data is data, and a 2020-12 `$schema` on a schema that declares no `$id` meets the rule. The near misses, the http scheme and a trailing slash, sit in nested schemas, where the derived schema does not express `$schema` and OBI-02 holds. |
| OBI-10 | `document/OBI-10.json` | Complete. Meta-schema validity for every operation input and output and every `schemas` entry (boolean or object form, recursively through subschemas, inside schemas that declare `$id` as well). Unknown keywords, unparseable patterns, unresolvable references, and in-place recursion are positives: what such a schema gives a value is for JSON Schema and §5.5 to say, not a rule. The pinned 2020-12 meta-schemas make the rule decidable offline, and cases where the 2019-09 meta-schema differs (the array form of `items`, an `$anchor` beginning with an underscore) tell them apart. Count keywords take integers by exact value, so `minLength: 1.0` is valid and `minLength: 1.5` is not. |
| OBI-11 | `document/OBI-11.json` | Complete. Relative `$ref`, `$dynamicRef`, and `$id` values at OBI positions (under `properties` and the legacy `definitions` keyword included) and strings that are not well-formed URI-references are negatives; same-document references, absolute URIs, everything inside a schema that declares `$id` (its own keywords other than `$id` included), and members named `$ref` or relative addresses inside source or binding data meet OBI-11. Document-resource dynamic anchors separately violate OBI-14. |
| OBI-12 | `document/OBI-12.json` | Same-document pointers and plain names must identify inventoried schemas. Pointers may enter identified and nested resources while preserving bases. References into any contained resource, including initial dynamic resolution, must identify a schema: missing pointers, maps, undeclared or repeated names fail. Absolute and relative resource references use exact OBI-13 identity; host-case and percent-encoding variants stay external. In the consumer's own schema environment, source data and binding data supply no schemas or anchors, and a pointer into either identifies no schema; an operation that a native reference selects there has an environment of its own (§7). Malformed references within identified resources stay undefined. Document dynamic-anchor declarations separately violate OBI-14. |
| OBI-13 | `document/OBI-13.json` | Duplicate plain names in the document resource and duplicate comparable IDs, including empty fragments, dot segments and nested relative IDs. Exact host case and percent-encoding stay distinct. Malformed or uncompared IDs do not collide. Duplicate anchors in an identified resource do not violate OBI-13 and, without a reference to that name, do not violate OBI-12. Objects at schema positions count even if meta-schema-invalid. |
| OBI-14 | `document/OBI-14.json` | Document-resource dynamic anchors violate the rule in unused schemas entries and operation schemas, including malformed member values. Identified resources are permitted. Data under const, enum and unknown keywords, in extensions, binding data and source data is outside the schema inventory. |
| OBI-15 | `document/OBI-15.json` | Closed native objects, extensions, malformed references, URI forms, UTF-8 and pointer syntax. |
| OBI-16 | `document/OBI-16.json` | Physical selections, defining documents, supplied and unavailable resources, array tokens, chains, sharing, cycles and schema recursion. |
| 12 | `document/section-12.json` | Extensions on OBI-defined objects leave the document conforming; an x- member named like an OBI-defined field remains an extension. A member beginning X- is not an extension. Scenarios also show that extensions change no meaning in the OpenBindings document model. |

Per-family protocol rules (`…-P-…`, e.g. `GRPC-P-04`, `CONN-P-06`) are each family's binding-specification obligations and live in the `binding-specs/` subcorpus rather than the OpenBindings rule format. Its portable processor scenarios cover every P-rule of the five standalone brownfield synthesis families without prescribing an SDK configuration API. The repository verifier checks their shape and rule coverage; they become cross-implementation execution evidence only when family adapters run them against independent processors. The invocation-only Operation Graph binding has [cases of its own](../binding-specs/operation-graph/README.md#cases) because the operations it binds are declared in the containing OBI rather than its source document. Mirrored reference-SDK behavioral suites remain additional implementation evidence, not a substitute for those portable scenarios.

## Subcorpora

One pre-kind candidate subcorpus lives alongside the current OpenBindings corpus, with its own fixture format. Its verifier checks consistency against unpublished family candidates, not conformance of embedded or generated OBIs to the current OpenBindings `kind` model. The OpenBindings tooling below scans `document/` and `scenarios/`; the subcorpus has a separate repository verifier:

| Subcorpus | Covers | Verifier |
|---|---|---|
| `binding-specs/` | Source rules (D-rules), portable processor scenarios covering every P-rule, and portable artifact-to-OBI synthesis accounting for the five standalone brownfield synthesis binding specifications: `openbindings.mcp@1`, `openbindings.grpc@1`, `openbindings.connect@1`, `openbindings.asyncapi@1`, `openbindings.graphql@1` | `node scripts/verify-binding-specs.mjs` (shape and coverage; family adapters execute behavior) |

## Layout

```
conformance/
  README.md                     (this file)
  manifest.json                 (generated index: files, counts, and per-action counts)
  fixture.schema.json           (validity fixture format)
  scenario.schema.json          (scenario format @4)
  document/                     (validity fixtures)
    OBI-01.json ... OBI-16.json (one file per rule of section 10)
    section-5.json              (author claims)
    section-10.json             (assessment with external representations)
    section-12.json             (extensions)
    section-5.2.json            (source data)
  scenarios/                    (scenarios, one file per section and topic)
    5.1-names.json
    5.1-examples.json
    5.3-preference.json
    5.5-values.json
    6-kinds.json
    7-native.json
    7.4-dynamic-scope.json
    10-conformance.json
  binding-specs/                (per-family D-rule fixtures and portable P-rule scenarios; own README + verifier)
  invocation-fidelity/          (per-family invocation-fidelity scenarios; checked by the binding-specs verifier)
  abstraction-fidelity/         (abstraction-alignment ledger, informative; checked by the binding-specs verifier)
  runners/js/                   (deliberately wrong readers that the cases must catch)
  EVIDENCE-POLICY.md            (what conformance content is published, and what qualification evidence stays local)
```

`manifest.json` is regenerated by `node scripts/generate-conformance-manifest.mjs`. Drift between the corpus and the spec is detected by `node scripts/verify-corpus.mjs`, which checks that every fixture and scenario validates against its published JSON Schema, that every rule and section a file cites exists in `openbindings.md`, that each rule file quotes its rule, that the [coverage table](#coverage) matches the files' citations, and the semantic checks the script lists. `node scripts/test-verify-corpus.mjs` runs the verifier's negative controls. Use Node 22 and the locked validators as in CI.

```sh
npm ci --prefix .github --ignore-scripts
export PATH="$PWD/.github/node_modules/.bin:$PATH"
node scripts/verify-corpus.mjs
node scripts/test-verify-corpus.mjs
```

The verifier also compares the manifest inventory to the case files and follows native selections offline. It checks evidence coverage, physical pointers, cycles, structural definitions, alias collisions and consumer relationships. It reads numbers as binary64, so a case that turns on a digit binary64 drops belongs in `documentText` without `nativeResources`. It leaves schema environments, schema evaluation and the remaining conformance judgments to the cases and runners. Passing these consistency checks supplies no implementation result.

## Fixture file format

Each fixture file cites either one rule of §10 or one section. A rule file is named after its rule (`document/OBI-01.json`), declares `rule` and `section` `"10"`, and quotes the rule's text as its description; a section file is named after its section (`document/section-12.json`) and declares `section` alone. Each test supplies exactly one consumer input carriage and either a boolean validity expectation or an assessment with the external representations it supplies.

```json
{
  "rule": "OBI-03",
  "section": "10",
  "description": "Has an openbindings field whose value is a valid Semantic Versioning 2.0.0 string.",
  "tests": [
    {
      "description": "specific scenario this test exercises",
      "document": { "openbindings": "0.2.0", "operations": {} },
      "valid": true
    },
    {
      "description": "specific violation",
      "document": { "openbindings": "0.2", "operations": {} },
      "valid": false,
      "violates": ["OBI-03"]
    }
  ]
}
```

Field semantics:
- `rule` (rule files only): the identifier of the rule of §10 the file covers.
- `section`: `"10"` for a rule file; otherwise the number of the `openbindings.md` heading whose text answers the file's tests.
- `description`: in a rule file, the rule's text as §10 states it, written as plain text: links keep their text, code and emphasis marks are dropped, and nested list items join the sentence that introduces them. In a section file, the section's text, quoted or paraphrased.
- `tests[*].description`: human-readable description of what this specific case tests.
- `tests[*].document`, `tests[*].documentText`, or `tests[*].documentBase64`: exactly one input carriage. `document` embeds a parsed JSON value for ordinary cases. `documentText` preserves exact Unicode text for malformed-JSON and duplicate-key cases. `documentBase64` preserves exact bytes for encoding and BOM cases. A runner decodes the selected carriage and passes that input to the software under test without normalizing it first.
- `tests[*].valid`: `true` if the text conforms (it meets every rule of §10); `false` if it does not.
- `tests[*].violates` (optional, only with `valid: false` or `assessment: "invalid"`): rules the text violates. By convention, OBI-02 is not listed when a more specific rule already names the violation, even though the derived schema would also express it. **Semantics: minimum set.** The text violates at least the listed rules and may violate others; a runner never requires a report to be exactly the listed set.
- `tests[*].notViolated` (optional, only with `valid: false` or `assessment: "invalid"`): rules the text does not violate although it violates another, the mirror of `violates`: the rule holds, holds vacuously, or does not apply. For example, on a text that violates OBI-01, OBI-02 to OBI-16 apply only to JSON values whose texts meet OBI-01 (§10). The two lists are disjoint.

Fixtures MAY include a file-level `notes` field (string) holding rationale about the file's coverage. It is informational, and no runner reads it.

A fixture test is identified by its file and position, `document/OBI-12.json#/tests/40`; a position, once published, keeps its test, and new tests are appended.

### Assessments with external representations

A native reference with an absolute URI selects from an external representation (§7.6). `nativeResources` supplies those representations, or says what is known of them.

```json
{
  "description": "The standalone source might supply a kind.",
  "document": {
    "openbindings": "0.2.0",
    "operations": {},
    "sources": { "api": { "$ref": "https://example.test/a" } }
  },
  "nativeResources": [
    { "uri": "https://example.test/a", "unavailable": true }
  ],
  "assessment": "undetermined"
}
```

Use `nativeResources` and `assessment` together in place of `valid`. Each test starts fresh. Match an external address by its exact absolute URI without a fragment, including any query. Supply exactly one entry per reached address, even when multiple selections share it. Each entry has `uri` and exactly one of `document`, `documentText`, `documentBase64` (same carriage semantics as the consumer), `unavailable: true` (unknown), or `absent: true` (established nonexistence). A supplied JSON null, a missing pointer in a supplied representation, and an unavailable representation are different inputs. Use `[]` for purely local cases. Never fetch additional evidence or resolve relative to fixture paths.

Judge `valid`, `invalid` and `undetermined` exactly as §10 defines them. The scenarios call the first two `conformant` and `non-conformant`, with the same meaning. The manifest counts the first two as positives and negatives, and counts undetermined cases separately. An unavailable entry alone cannot establish invalidity. A known violation still decides the assessment. If no completion can conform but the particular failing rule depends on the missing bytes, an invalid assessment omits `violates`. For example, an unavailable binding with no operation keys either lacks a required field, fails lookup, or fails to supply a binding at all. A version outside the governing model remains a separate `not-assessed` scenario.

## Scenario format

What a document means beyond whether it conforms is tested by portable scenarios in format `openbindings.document-scenarios@4`, described by `scenario.schema.json`. Each file in `scenarios/` declares the `section` that answers its cases and is named after it (`5.5-values.json`). A scenario names an action, the given input, and what the document means for it. The format standardizes no SDK method, exception type, diagnostic text, validation library, or report serialization: an adapter translates between the software under test and these inputs and outcomes. A runner is the program that administers the cases, and an adapter is the part of it that connects one implementation.

Each scenario carries `id` (its file's prefix and a number, such as `VALUES-07`, unique in the corpus and never reused), `description` (what the document means, citing the section or rule that says so), `action`, `given`, and `expected`.

| Action | Section | Given | Expected |
|---|---|---|---|
| `identify-operation` | §5.1 | `document`, `name` | `identified` with `operationKey` and `bindingKeys` (the string identifies that operation, whose bindings those are), or `not-found` |
| `check-examples` | §5.1 | `document`, `operation` | per example and side the example supplies, the claim's truth: `true`, `false`, `undefined`, `external`, or `no-claim` |
| `validate-operation-values` | §5.5 | `document`, `operation`, `side`, `values`; optional `resources` | one result per value; optional `dependsOn` |
| `check-dependency-kind` | §5.4, §6 | `document`, `dependency`, `binding` | `meets` or `does-not-meet` |
| `compare-bindings` | §5.3 | `document` or `documentText`, `bindings` (two keys) | `stronger` with `bindingKey` (the author states a stronger preference for that binding), or `no-order`; and `deprecatedKeys`, those of the two from which the author recommends migrating away |
| `validate-document` | §10 | exactly one of `document`, `documentText`, `documentBase64` | `conformant`; `non-conformant` with optional `violates` (a minimum set); or `not-assessed`, for a text declaring a version that no published text governs; optional `dependsOn` |

For value evaluation the eight published OBI-10 meta-schemas are available without an entry in `resources`. A contained schema takes precedence in the applicable environment, including for a reference from a default (§5.5). These cases provide no additional external representation for a default URI. A default supplies no entry in `nativeResources`.

**Value results.** A value result is one of:
- `satisfies` or `fails`: the value satisfies or fails the schema (§5.5);
- `undefined`: whether the value satisfies the schema is undefined, because its validity depends on an undefined result (§5.5, §7.4); where it also rests on a resource the case does not supply, only if it would be undefined whatever that resource holds;
- `external`: the result rests on a resource the document does not contain and the case does not supply, so the document alone does not settle it (§5.5);
- `no-schema`: `input` or `output` is absent, so no schema is stated, and the value neither satisfies nor fails one (§5.5);
- `{"result": ..., "orNoVerdict": true}`: that result, which software may also decline, because the schema holds an undefined or external part that this value's result does not depend on, and software that evaluates the whole schema may decline;
- `{"result": ..., "dependsOn": [...]}`: that result, with a per-value dependence that replaces the case's `dependsOn` (an empty array: this value depends on no feature).

**Example results.** `true` and `false` state the example's claim for a value (§5.1); `undefined` and `external` follow the value's result, as above; `no-claim` marks a value where no schema is stated.

**Supplied external representations.** The actions other than `validate-document` and `compare-bindings` also accept `given.nativeResources` with the same URI matching and a supplied `document` for each address. These scenarios require resolved declarations. Use the consumer's keys, adopted claims and the physical schema environment. For document assessment with external representations use the fixtures above. These representations are never automatically offered to a schema evaluator.

**Supplied external schemas.** `given.resources` supplies schema documents for external references, each at its absolute URI; the expected results are what JSON Schema gives with them (§5.5), including the dialect JSON Schema assigns an external schema, and 2020-12 for a schema document whose root declares no `$schema`. This scenario input is separate from the document's `sources`, whose data is always ordinary data.

### Judging

Software **declines** when it gives no verdict: it reports none of the answers that the question allows. In an assessment, `undetermined` is one of them. `orNoVerdict` marks a value for which it may.

The corpus states what the document means; a runner judges the software's answer against it. Why software could not answer is its own reporting and is not tested.

| Expected | Answer that passes | Otherwise |
|---|---|---|
| `satisfies` / `fails` | the same result; or a decline where the value carries `orNoVerdict`, or where a `dependsOn` feature of the case or value is one the software declares unsupported | a wrong result FAILs; a decline despite declared support is a SHORTFALL |
| `undefined` | any decline | a result FAILs |
| `external` | any decline (the corpus does not supply the resource) | a result FAILs |
| `no-schema` / `no-claim` | no result | a result FAILs |
| example claim `true` / `false` | the same claim truth | as `satisfies` / `fails` |
| `assessment` fixture | the stated assessment, with the same minimum and excluded rule checks as boolean fixtures | a different assessment or a decline FAILs |
| boolean fixture, `validate-document` | every rule in `violates` violated and none in `notViolated`; a conforming text concluded conformant, or (for `validate-document` only, since fixtures carry no `dependsOn`) declined under a `dependsOn` feature the software declares unsupported | a wrong conclusion FAILs; a decline on a non-conforming text FAILs; a decline on a conforming text despite declared support is a SHORTFALL |
| `not-assessed` | no conclusion: the software reports that this text does not assess the document | a `conformant` or `non-conformant` conclusion FAILs |
| `identified` / `not-found`, `meets` / `does-not-meet`, `stronger` / `no-order` | the same outcome, with the same keys | another outcome FAILs |

### Features

The software under test declares each feature the cases depend on as supported or unsupported, through its adapter. The list is the set of features this corpus's cases depend on, not every limitation software may have.

| Feature | Software that supports it |
|---|---|
| `recursive-references` | evaluates schemas whose references recurse |
| `supplied-resources` | accepts the schema documents a case offers in `resources` for external references |
| `ecma262-unicode-property-escapes` | matches `\p{...}` and `\P{...}` as the pinned ECMA-262 edition defines them |
| `repeated-member-detection` | detects repeated member names (OBI-01) |
| `draft-07-dialect` | evaluates a schema under the draft-07 dialect |
| `exact-numbers` | compares numbers at their exact decimal value |

### Run categories

A runner reports each case in exactly one category.

| Category | Meaning |
|---|---|
| pass | The answer is one the case allows, including a decline under a `dependsOn` feature the software declares unsupported. |
| FAIL | The answer is one the case forbids. |
| SHORTFALL | A decline where the software declares every feature the case depends on supported. The declaration is the software's own, so a runner that holds software to it fails a SHORTFALL. |
| OMITTED | Not administered, with the reason, such as an action the software does not implement. |

## Wrong readers

`runners/js/` shows that the cases tell a wrong reading from a right one. It holds a small document reader and a list of misreadings, each a change of one place in it, such as "accepts a repeated member name". The unchanged reader must answer every case of the manifest as expected. Each wrong reader must fail at the case named for it, and every rule of §10 and every section the corpus cites must have one.

```sh
npm ci --prefix conformance/runners/js --ignore-scripts
node conformance/runners/js/run.mjs
```

The reader is test tooling. It is no reference implementation, has no more authority than any other implementation, and is not part of a release. Where it disagrees with a case, the specification decides which of them is wrong. A new rule or cited section needs a new entry in `runners/js/wrong-readers.mjs`.

## Executors

No implementation is designated to execute the corpus's actions, and the corpus records no implementation's results. A runner for any implementation runs the complete manifest, administering every case or omitting it with its reason, and reports each case in one run category.

## Usage

A conformance test runner walks each validity fixture, passes the selected input carriage to the software under test, and compares its conclusion against `valid` or `assessment`. It separately walks the scenario files, invokes each case's action through an implementation adapter, and reports each case in one run category. For negative fixtures, where the software reports violated rules, a runner checks that the report includes every rule in `violates` (minimum-set semantics; other violations are never a defect) and none in `notViolated`. Every manifest case is executed or omitted with a stated reason.

## Versioning

The corpus tracks the spec version it was authored against: `openbindings.md` v0.2.0, a working draft until that version is released. Rule identifiers are cited under the 0.2 line (§10). Spec changes that affect meaning may require fixture and scenario updates, and the coverage table follows them.

## Coverage limits

This corpus does not replace the spec text. Where prose and corpus disagree, the prose governs. Known limits:

- **Rule-level reports are checked only where software gives them.** `violates` and `notViolated` bind software that reports violated rules; software that reports only a conclusion is judged by `valid` or `assessment` alone, and `notViolated` never forbids a rule the case does not list.
- **Author claims are tested against the document only.** The §5 fixtures cover plausibility heuristics over the document; whether a claim holds against a realization, the software the OBI describes, or a published set of operations is outside any document fixture.
- **Representative regular-expression divergences.** §5.5's ECMA-262 provision is tested through representative divergences between ECMA-262 with the `u` flag and other engines; others are not enumerated. The edition fixes the spellings tested by VALUES-58 and VALUES-59. A version-dependent match such as `\p{L}` on U+10940 has no single expected Boolean across Unicode versions. Use stable witnesses for fixed expectations and record the evaluator's Unicode version when comparing such boundary cases separately.
- **Representative fields.** The scenarios observe the fields an action reads; `description` and `tags` carry no meaning an action observes.

## Adding fixtures and scenarios

To add a validity case, append a test to the rule's or section's file in `document/`. To add a scenario, append it to the file for the section that answers it, with the next unused ID; add a file named after its section when no existing file fits, and extend `scenario.schema.json` only when no existing action can express the meaning, keeping actions semantic and implementation-neutral. Update the [coverage table](#coverage) when a file's citation or coverage changes. After any change, regenerate `manifest.json` (`node scripts/generate-conformance-manifest.mjs`) and run `node scripts/verify-corpus.mjs`.

### Corpus identity in runner results

`scripts/check-runner-results.mjs` requires `corpusDigest` in both the observed
results and the expected failures, as well as the SDK `pin`. Use
`corpusCases(corpusDirectory).digest` from that script: SHA-256 over the sorted
paths of the manifest, both format schemas and every manifest-listed case file,
with each UTF-8 path, a NUL byte, the exact file bytes and another NUL byte.
This detects rewritten expectations even when case IDs and counts are unchanged.
No expected failure set for the current corpus is asserted until a runner
actually runs it.
