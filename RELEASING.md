# Releasing the OpenBindings specification

This repo uses **immutable snapshots** for released spec versions, and regular pull requests for improvements.

## Principles

- Released versions are **immutable**: once published under `versions/X.Y.Z/`, they should not change.
- Changes happen via PRs and are released as a **new version**.
- **A snapshot exists only for a tagged release.** The snapshot and the tag
  are cut together (workflow steps 2–3, one sitting); a `versions/X.Y.Z/`
  directory with no `vX.Y.Z` tag is a lie about what has shipped. The root
  documents are the working draft of the NEXT version, and `versions/`
  contains only what was actually released.
- **One version string, one text.** The moment the working draft would
  diverge breakingly from the latest released snapshot, the draft's
  self-declared version (the `openbindings.md` heading, the CHANGELOG
  section) must already be the next version. Two normative texts under one
  identifier would leave the declared version naming no single text, which
  is what it exists to name (§8.1).
- **Releases are dated by their tags.** Release tags are annotated
  (`git tag -a vX.Y.Z -m ...`; from 0.2.0 on — the v0.1.0 tag predates
  this convention and is lightweight). The CHANGELOG's in-progress
  section is headed `## X.Y.Z (working draft)`; at release it is
  retitled `## X.Y.Z — YYYY-MM-DD`, the date being the day the tag is
  created.

## What gets snapshotted

A release snapshot captures the normative OpenBindings specification at the time of release:

- `openbindings.md` — the OpenBindings specification
- `openbindings.schema.json` — the normative JSON Schema
- `EDITORS.md` — editors list
- `LICENSE` and `IPR.md` — the exact copyright and patent posture represented
  by the release
- `conformance/` — the **OpenBindings** test corpus only: `document/`,
  `scenarios/`, the fixture and scenario meta-schemas, the manifest, and the
  README. Snapshotted because the corpus is keyed to the
  `OBI-##` rule identifiers and the sections of the snapshotted spec; a rule
  identifier means what the snapshotted spec says it means
  ([§10](openbindings.md#10-conformance)), so the corpus and spec must be
  reachable together at the snapshot version. (The 0.1.0 snapshot predates
  this corpus layout; its `conformance/` holds that era's three flat fixture
  files, and stays as released.)

**Not snapshotted:**

- The project's shared interfaces are **no longer in this repository** — they live in [openbindings/interfaces](https://github.com/openbindings/interfaces), independently versioned with location-based identity. They were never snapshotted with the OpenBindings specification: copying a contract into a spec snapshot would create a second URL for the same contract, fragmenting identity.
- `binding-specs/` — binding specifications release on their own cadence and are cited by identifier, never by OpenBindings release version. No project binding specification has been published yet: every current family document is a mutable first-`@1` candidate and `binding-specs/publications.json` is empty. A first publication will create an immutable, digest-recorded bundle under `binding-specs/releases/`, add it to that manifest, and serve it from its permanent revision URL. OpenBindings snapshots do not duplicate that independent archive. After publication, an incompatible change requires a new project kind identifier under [PB-03](binding-specs/PROJECT-POLICY.md#pb-03-published-meaning-and-revisions), which is project policy rather than an OpenBindings conformance rule.
- The **binding-specification** conformance corpora: `conformance/binding-specs/` and `conformance/operation-graph/`. These are keyed to binding-specification identifiers, not to the OpenBindings rule identifiers, so they follow what they test rather than the OpenBindings release. Copy only the directories listed in step 2; taking `conformance/` wholesale would freeze corpora that are versioned with their binding specifications.
- `scripts/` — repo-wide tooling (canonical-order checker, manifest generator, corpus verifier). These operate on the current working tree and aren't part of any specific release.

## Workflow

1. Merge changes to the working copy

   - Ensure `openbindings.md` reflects what you intend to release.
   - Resolve the pre-release intellectual-property decision recorded in
     `IPR.md`, record only commitments that have actually been executed, and
     ensure every claimed assent has a durable record. Do not cut 0.2 while
     `IPR.md` still labels that decision outstanding.
   - Ensure any binding specifications under `binding-specs/` that ship with this change set are ready. They are not snapshotted, but an OpenBindings release that cites a specification still being drafted publishes a dangling citation.
   - Run `node scripts/verify-binding-spec-publications.mjs`. Every binding-specification identifier cited as published must already be present in `binding-specs/publications.json`, with its immutable bundle and permanent URLs.
   - Regenerate `conformance/manifest.json` (`node scripts/generate-conformance-manifest.mjs`) and run `node scripts/verify-corpus.mjs` to confirm the corpus is in sync with the spec.
   - Confirm [release readiness](#release-readiness): every row is met, or
     the editors waive it with a reason. Record each row's final state, and
     any waiver, in the release's CHANGELOG entry.

2. Cut a release snapshot

   - Before copying, remove the draft wording from the files listed below:
     the Status and license sections of `openbindings.md`, the opening of
     `IPR.md`, and the Status and versioning text of `conformance/README.md`.
     Remove or replace their links to files the snapshot does not contain
     (`SOURCE-MODEL-DRAFT.md`, and the `draft-checks/`, `binding-specs/`,
     and `operation-graph/` directories under `conformance/`).
     `scripts/release.sh` copies the files as they stand and changes neither.
   - Create a new directory: `versions/<next>/`
   - Copy the normative artifacts into it:
     - `openbindings.md` → `versions/<next>/openbindings.md`
     - `openbindings.schema.json` → `versions/<next>/openbindings.schema.json`
     - `EDITORS.md` → `versions/<next>/editors.md`
     - `LICENSE` → `versions/<next>/LICENSE`
     - `IPR.md` → `versions/<next>/IPR.md`
     - OpenBindings conformance artifacts → `versions/<next>/conformance/`:
       - `conformance/README.md`
       - `conformance/manifest.json`
       - `conformance/fixture.schema.json`
       - `conformance/scenario.schema.json`
       - `conformance/document/`
       - `conformance/scenarios/`
   - Set the `$id` of `openbindings.schema.json` to
     `https://openbindings.com/schema/openbindings-<next>.json` before copying;
     each release's schema carries its own `$id`, and
     `https://openbindings.com/schema/openbindings-<major.minor>.json` serves
     the latest release of the line (OBI-02).
   - Update `versions/README.md` to include the new version.
   - Check the relative links inside `versions/<next>/` by hand. The link
     check in CI skips `versions/`.
   - (Optional) Use the helper script: `scripts/release.sh <next>`

3. Tag the release
   - Retitle the CHANGELOG's `## <next> (working draft)` section to
     `## <next> — YYYY-MM-DD`, dated to the tag.
   - Tag the repo with an annotated tag: `git tag -a v<next> -m ...`
     (e.g., `v0.1.1`), in the same sitting as step 2 — the snapshot must
     never exist untagged.

4. Open the next draft
   - Start a new top section in the CHANGELOG for the next version, headed
     `(working draft)`.
   - When the first breaking change lands, bump the draft's self-declared
     version in `openbindings.md` and the examples' `openbindings` fields.

## Release readiness

A release is judged by these rows, each met or not on evidence, rather than
by a grade. Every row is met before a release is tagged, unless the editors
waive it with a reason recorded in the release's CHANGELOG entry.

| Row | Met when |
|---|---|
| Scope | Every rule governs the OBI document, and the text specifies the document model only. OpenBindings defines no tool behavior, invocation, synthesis, discovery, or protocol interpretation; those belong to companion specifications and to the software that uses documents. |
| Tested rules | Every rule, and every section whose meaning the corpus can exercise, has fixtures or scenarios that tell a correct answer from a wrong one, shown by deliberately wrong implementations that CI runs against them. |
| Two implementations | Two implementations with separate code bases pass the whole OpenBindings corpus at the release's revision. |
| Implementable from the text | Someone who has not worked on the specification builds a document validator from the text alone, and every disagreement between it and the corpus is resolved. |
| No open defects | No known contradiction, ambiguity, or error in the text is unresolved. |
| One vocabulary | The OpenBindings specification, conformance corpus, and project reference SDKs use the same terms consistently. |

Peer rankings are recorded beside the rows, not as one of them: reviewers
rank the OpenBindings specification among successful interface-description
specifications (OpenAPI, AsyncAPI, Smithy, TypeSpec, GraphQL, Protocol
Buffers with gRPC, WSDL 2.0) on named criteria, and the release's CHANGELOG
entry states the result.

### Readiness of the 0.2.0 working draft (2026-12-23)

Assessed against `openbindings.md` as last changed in 36615a5, and the
OpenBindings corpus as last changed in 7f9d9b6 (650 cases). A later change to
either reopens the rows it touches.

| Row | State |
|---|---|
| Scope | Met. Every rule of §10 governs the document, and §1.1 leaves invocation, binding selection and supplying realizations for dependencies outside the text. The definitions of invocation and binding context added in 36615a5 prescribe no behavior and define no document field. |
| Tested rules | Not met; one gap is known. CI in openbindings/sdk runs deliberately wrong implementations on every change to its `main`, and each of the sixteen rules has at least one that a fixture catches. OBI-01 to OBI-14 are exercised on an earlier corpus of 513 cases whose inputs the current corpus keeps, and OBI-15 and OBI-16 on the current corpus. The gap is the meaning of `preference` and `deprecated` (§5.3): twelve cases for it run in that repository and are not in this corpus. The row is met when the corpus gains such cases, or when the editors waive them with a reason. |
| Two implementations | Met at this revision. The Rust reference SDK passes all 650 cases in its own CI (openbindings/sdk at 31ed9fe, which applies this text and corpus at fb14d9f). A JavaScript implementation with a separate code base passes all 650, run by hand on 2026-12-23; its source is not published and no CI runs it. The SDK's TypeScript API uses the Rust engine and is not counted. Both runs are repeated at the release's revision. |
| Implementable from the text | Awaits the editors' judgment. On 2026-12-15 a language model, given only `openbindings.md` and `openbindings.schema.json`, wrote a document validator that agreed with all 499 document assessments of the corpus at that time. It checked OBI-10 with a standard JSON Schema validator. Comparing reports found that it followed a malformed native reference further than the reference SDK did. §7.6 now settles that case, and the corrected validator passes all 500 current assessments. The repeat was not blind. The editors accept this evidence, or have another validator built from the final text. |
| No open defects | Not met. Three errors are known: §8.1 and §10 use "carrier" without defining it, the last sentence of OBI-02 is ungrammatical ("the latest release of the line's"), and the table of contents omits §13.1 and §13.2. The row is met when these are corrected and a reading of the resulting text finds nothing further. Which rule a non-conformant document reports can still differ between implementations. That is not a defect: the corpus lists a minimum set of violated rules, and the verdict is the same. |
| One vocabulary | Not met. No full audit has compared the corpus and the reference SDK's public names with the text's defined terms. The SDK change it waited for (openbindings/sdk#123) has landed. The audit is made after the corrections in the row above, since they add a defined term. |

Peer ranking (2026-10-08, core text at 1ee84b2, three independent
reviewers): 2nd of 8 in all three, behind GraphQL and ahead of Smithy 2.0
(3rd in all three), Protocol Buffers with gRPC (4th in all three), OpenAPI
3.2, WSDL 2.0, AsyncAPI 3.1, and TypeSpec. First on scope discipline,
precision, and the conformance model; second on implementability; third on
evolution; fourth on economy; sixth on readability. On 2026-10-07 (text at
349e67b) it was also 2nd, fifth on economy and seventh on readability; on
2026-10-06 (one reviewer, text at 581382f) it was 3rd.

A later comparison (2026-12-17, text at 73a8f83 with the OpenAPI 3.1
candidate) used nine language-model reviewers, each ranking OpenBindings
against two peers with names removed: Smithy 2.0 and WSDL 2.0, OpenAPI 3.1
and AsyncAPI 3.1, or Protocol Buffers with gRPC and TypeSpec. All nine
ranked it first overall, and eight ranked it last on readability. GraphQL
was not included, so this does not replace the ranking above.

## Errata

Errors discovered in released snapshots are tracked via GitHub issues labeled `errata:<version>` and corrected in the next patch release. Released snapshots are never modified in place.
