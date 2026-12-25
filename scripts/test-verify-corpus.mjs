#!/usr/bin/env node
// Negative and positive controls for scripts/verify-corpus.mjs.
//
// Each control copies the spec text and the OpenBindings corpus into a temporary
// spec root, applies one mutation, runs the verifier on it, and checks the
// result: a negative control must fail with an error naming the defect; a
// positive control must pass. A verifier that stops catching a defect fails
// this script.
//
// Exits 0 when every control behaves as stated, 1 otherwise.
//
// Usage: node scripts/test-verify-corpus.mjs

import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SPEC_ROOT = resolve(__dirname, "..");
const VERIFIER = join(__dirname, "verify-corpus.mjs");
const COPIED = [
  "openbindings.md",
  "openbindings.schema.json",
  "conformance/manifest.json",
  "conformance/README.md",
  "conformance/fixture.schema.json",
  "conformance/scenario.schema.json",
  "conformance/document",
  "conformance/scenarios",
];

function freshRoot() {
  const root = mkdtempSync(join(tmpdir(), "verify-corpus-control-"));
  for (const p of COPIED) {
    mkdirSync(dirname(join(root, p)), { recursive: true });
    cpSync(join(SPEC_ROOT, p), join(root, p), { recursive: true });
  }
  return root;
}

// Numbers are kept at their source text, so a control changes only what it names.
const readJSON = (root, p) => JSON.parse(readFileSync(join(root, p), "utf8"), (k, v, ctx) => (typeof v === "number" ? JSON.rawJSON(ctx.source) : v));
const writeJSON = (root, p, v) => writeFileSync(join(root, p), JSON.stringify(v, null, 2) + "\n");
const editJSON = (p, f) => (root) => {
  const v = readJSON(root, p);
  f(v);
  writeJSON(root, p, v);
};
const editText = (p, f) => (root) => writeFileSync(join(root, p), f(readFileSync(join(root, p), "utf8")));
const scenario = (file, id) => file.scenarios.find((s) => s.id === id);
const NAMES = "conformance/scenarios/5.1-names.json";
const EXAMPLES = "conformance/scenarios/5.1-examples.json";
const PREFERENCE = "conformance/scenarios/5.3-preference.json";
const VALUES = "conformance/scenarios/5.5-values.json";
const KINDS = "conformance/scenarios/6-kinds.json";
const CONFORMANCE = "conformance/scenarios/10-conformance.json";
const OBI02 = "conformance/document/OBI-02.json";

const ASSESSMENTS = "conformance/document/section-10.json";
const CHAINS = "conformance/document/OBI-16.json";
const NATIVE = "conformance/scenarios/7-native.json";
const MANIFEST = "conformance/manifest.json";
const assess = (i, edit) => editJSON(ASSESSMENTS, f => edit(f.tests[i]));

const NEGATIVE = [
  // Spec text and citations
  ["a rule removed from section 10", "OBI-13",
    editText("openbindings.md", (t) => t.replace(/^- \*\*OBI-13\*\*.*\n/m, ""))],
  ["a heading renumbered away from a cited section", "is not a heading of openbindings.md",
    editText("openbindings.md", (t) => t.replace("## 12. Extensions", "## 12a. Extensions"))],
  ["a rule file citing a section other than 10", "a rule file cites section \"10\"",
    editJSON("conformance/document/OBI-05.json", (f) => { f.section = "10.2"; })],
  ["a rule file named after another rule", "is named OBI-06.json",
    editJSON("conformance/document/OBI-05.json", (f) => { f.rule = "OBI-06"; })],
  ["a rule file whose description paraphrases its rule", "description does not quote OBI-05",
    editJSON("conformance/document/OBI-05.json", (f) => { f.description = "No string repeats among operation keys and aliases."; })],
  ["a rule's nested list changed in section 10", "description does not quote OBI-13",
    editText("openbindings.md", (t) => t.replace("  2. stripped of any empty fragment;", "  2. stripped of its fragment;"))],
  ["a section file citing a section that is not a heading", "is not a heading of openbindings.md",
    editJSON("conformance/document/section-12.json", (f) => { f.section = "12.9"; })],
  ["a section file named after another section", "is named section-5.5.json",
    editJSON("conformance/document/section-5.json", (f) => { f.section = "5.5"; })],
  ["a scenario file named after another section", "is named 5.5-<topic>.json",
    editJSON(KINDS, (f) => { f.section = "5.5"; })],
  ["a description mentioning an older identifier", "mentions OBI-T-07",
    editJSON(VALUES, (f) => { scenario(f, "VALUES-37").description += " (OBI-T-07)"; })],
  ["a note mentioning a rule section 10 does not define", "mentions OBI-99",
    editJSON(OBI02, (f) => { f.notes += " See OBI-99."; })],
  // Fixtures
  ["a removed fixture field (clauses)", "does not match fixture.schema.json",
    editJSON(OBI02, (f) => { f.tests[0].clauses = ["OBI-T-02/c1"]; })],
  ["a removed fixture field (requiresSupports)", "does not match fixture.schema.json",
    editJSON(OBI02, (f) => { f.tests[0].requiresSupports = "0.2.0"; })],
  ["a validity fixture that names an older identifier as violated", "does not match fixture.schema.json",
    editJSON(OBI02, (f) => { f.tests[1].violates = ["OBI-D-02"]; })],
  ["violates naming a rule the spec does not define", "violates names OBI-99",
    editJSON(OBI02, (f) => { f.tests[1].violates = ["OBI-99"]; })],
  ["violates on a positive fixture", "violates is meaningful only when valid is false",
    editJSON(OBI02, (f) => { f.tests[0].violates = ["OBI-02"]; })],
  ["notViolated on a positive fixture", "notViolated is meaningful only when valid is false",
    editJSON(OBI02, (f) => { f.tests[0].notViolated = ["OBI-06"]; })],
  ["a rule both in violates and in notViolated", "listed both in violates and in notViolated",
    editJSON(OBI02, (f) => { f.tests[4].notViolated = ["OBI-02", "OBI-06"]; })],
  ["notViolated naming a rule the spec does not define", "notViolated names OBI-99",
    editJSON(OBI02, (f) => { f.tests[4].notViolated = ["OBI-99"]; })],
  ["an empty notViolated", "does not match fixture.schema.json",
    editJSON(OBI02, (f) => { f.tests[4].notViolated = []; })],
  ["two input carriages", "exactly one of document, documentText, or documentBase64",
    editJSON(OBI02, (f) => { f.tests[0].documentText = "{}"; })],
  // Native assessments. Check independent defects, not just manifest drift.
  ["mixed boolean and assessment", "does not match fixture.schema.json",
    assess(0, t => { t.valid = true; })],
  ["an assessment without an evidence list", "does not match fixture.schema.json",
    assess(0, t => { delete t.nativeResources; })],
  ["a native assessment without an outcome", "does not match fixture.schema.json",
    assess(0, t => { delete t.assessment; })],
  ["a foreign outcome for an assessment", "does not match fixture.schema.json",
    assess(2, t => { t.assessment = "not-assessed"; })],
  ["two native carriages", "does not match fixture.schema.json",
    assess(0, t => { t.nativeResources[0].documentText = "{}"; })],
  ["supplied and unavailable", "does not match fixture.schema.json",
    assess(0, t => { t.nativeResources[0].unavailable = true; })],
  ["absent and unavailable", "does not match fixture.schema.json",
    assess(2, t => { t.nativeResources[0].absent = true; })],
  ["resource with no carriage or status", "does not match fixture.schema.json",
    assess(0, t => { delete t.nativeResources[0].document; })],
  ["relative native URI", "native resource URI must be absolute",
    assess(0, t => { t.nativeResources[0].uri = "a"; })],
  ["fragment in a native URI", "fragment-free",
    assess(0, t => { t.nativeResources[0].uri += "#"; })],
  ["duplicate native URI", "duplicate native resource URI",
    assess(0, t => t.nativeResources.push(t.nativeResources[0]))],
  ["noncanonical external bytes", "noncanonical base64",
    assess(5, t => { t.nativeResources[0].documentBase64 = "Zh=="; })],
  ["supplied representation changed under identical consumer", "known violation OBI-02",
    assess(0, t => { delete t.nativeResources[0].document.kind; })],
  ["ambiguous representation repaired", "evidence does not establish OBI-01",
    assess(4, t => { t.nativeResources[0].documentText = '{"kind":"demo"}'; })],
  ["missing continuation evidence", "no explicit native evidence",
    editJSON(CHAINS, f => f.tests[18].nativeResources.pop())],
  ["schema resource accidentally supplied as native evidence", "unused native evidence",
    assess(39, t => t.nativeResources.push({ uri: "https://example.test/b", document: true }))],
  ["undetermined despite full evidence", "undetermined requires missing evidence",
    assess(0, t => { t.assessment = "undetermined"; })],
  ["valid despite unavailable source", "valid with missing evidence",
    assess(2, t => { t.assessment = "valid"; })],
  ["known conflict with another target unavailable", "known violation OBI-05",
    assess(9, t => { t.assessment = "undetermined"; delete t.violates; })],
  ["empty local map mistaken for uncertainty", "no possible completion",
    assess(15, t => { t.assessment = "undetermined"; })],
  ["invented lookup failure with an unknown binding", "evidence does not establish OBI-06",
    assess(15, t => { t.violates = ["OBI-06"]; })],
  ["incompatible roles mistaken for uncertainty", "no possible completion",
    assess(60, t => { t.assessment = "undetermined"; })],
  ["cycle repaired without changing outcome", "evidence does not establish OBI-16",
    editJSON(CHAINS, f => { f.tests[17].nativeResources[1].document = {}; })],
  ["undetermined with prohibited rule claims", "does not match fixture.schema.json",
    assess(2, t => { t.violates = ["OBI-16"]; })],
  ["adopted alias changed", "expected identified, but the document says not-found",
    editJSON(NATIVE, f => { f.scenarios[0].given.nativeResources[0].document.operations.published.aliases = []; })],
  ["adopted example gains an unaccounted side", "expectations cover",
    editJSON(NATIVE, f => { delete f.scenarios[2].expected.examples.sample.output; })],
  ["an adopted binding is unreachable", "semantic scenario needs resolved entries",
    editJSON(NATIVE, f => { delete f.scenarios[3].given.nativeResources[0].document.bindings; })],
  ["an impossible target cannot be reported as available", "evidence does not establish OBI-16",
    editJSON(CHAINS, f => { f.tests[22].nativeResources[0] = { uri: "https://example.test/a", unavailable: true }; })],
  ["a minimum violation list has the wrong type", "does not match fixture.schema.json",
    assess(1, t => { t.violates = {}; })],
  ["adopted source kind changed", "but the document says does-not-meet",
    editJSON(NATIVE, f => { f.scenarios[3].given.nativeResources[1].document.kind = "other"; })],
  ["semantic scenario with unavailable evidence", "does not match scenario.schema.json",
    editJSON(NATIVE, f => { f.scenarios[0].given.nativeResources[0].unavailable = true; })],
  ["stale assessment totals", "stale totals inventory",
    editJSON(MANIFEST, f => { f.totals.undetermined = 0; })],
  ["stale native fixture counts", "stale files inventory",
    editJSON(MANIFEST, f => { delete f.files.find(x => x.rule === "OBI-16").nativeAssessments; })],
  ["native scenario file dropped", "stale scenarioFiles inventory",
    editJSON(MANIFEST, f => { f.scenarioFiles = f.scenarioFiles.filter(x => x.path !== "scenarios/7-native.json"); })],
  // Scenarios: format and vocabulary
  ["an unknown scenario format", "unsupported format",
    editJSON(KINDS, (f) => { f.format = "openbindings.core-tool-scenarios@2"; })],
  ["a value result outside the vocabulary (the old valid)", "does not match scenario.schema.json",
    editJSON(VALUES, (f) => { scenario(f, "VALUES-37").expected.results[0] = "valid"; })],
  ["the old no-verdict token", "does not match scenario.schema.json",
    editJSON(VALUES, (f) => { scenario(f, "VALUES-19").expected.results[0] = "no-verdict"; })],
  ["the old verdict member in an orNoVerdict result", "does not match scenario.schema.json",
    editJSON(VALUES, (f) => { scenario(f, "VALUES-20").expected.results[0] = { verdict: "satisfies", orNoVerdict: true }; })],
  ["a retired action (conclude-conformance)", "does not match scenario.schema.json",
    editJSON(CONFORMANCE, (f) => { scenario(f, "CONFORMANCE-03").action = "conclude-conformance"; })],
  ["a retired outcome (conformance-undetermined)", "does not match scenario.schema.json",
    editJSON(CONFORMANCE, (f) => { scenario(f, "CONFORMANCE-03").expected.outcome = "conformance-undetermined"; })],
  ["a retired field (namesAppliedText)", "does not match scenario.schema.json",
    editJSON(CONFORMANCE, (f) => { scenario(f, "CONFORMANCE-03").expected.namesAppliedText = true; })],
  ["a retired field (forbidReasons)", "does not match scenario.schema.json",
    editJSON(VALUES, (f) => { scenario(f, "VALUES-04").expected.forbidReasons = ["undefined-result"]; })],
  ["a retired field (nonConformant)", "does not match scenario.schema.json",
    editJSON(NAMES, (f) => { scenario(f, "NAMES-02").given.nonConformant = ["OBI-02"]; })],
  ["a retired field (clauses)", "does not match scenario.schema.json",
    editJSON(KINDS, (f) => { scenario(f, "KINDS-01").clauses = ["OBI-T-01/c1"]; })],
  ["a feature outside the enum", "does not match scenario.schema.json",
    editJSON(VALUES, (f) => { scenario(f, "VALUES-04").expected.dependsOn = ["recursion"]; })],
  ["violates naming a rule the spec does not define", "violates names OBI-99",
    editJSON(CONFORMANCE, (f) => { scenario(f, "CONFORMANCE-05").expected.violates = ["OBI-99"]; })],
  // Scenarios: identity
  ["a duplicate case ID", "duplicate case ID",
    editJSON(VALUES, (f) => { scenario(f, "VALUES-41").id = "VALUES-40"; })],
  ["two prefixes in one file", "several prefixes",
    editJSON(KINDS, (f) => { scenario(f, "KINDS-02").id = "KIND-02"; })],
  ["a prefix another file uses", "is also used by",
    editJSON(EXAMPLES, (f) => { f.scenarios.forEach((s, i) => { s.id = `NAMES-${String(90 + i)}`; }); })],
  // Scenarios: what the document says
  ["the weaker binding called the stronger", "but the document says",
    editJSON(PREFERENCE, (f) => { scenario(f, "PREFERENCE-01").expected.bindingKey = "zeroPreference"; })],
  ["an order between equal values", "but the document says",
    editJSON(PREFERENCE, (f) => { Object.assign(scenario(f, "PREFERENCE-07").expected, { outcome: "stronger", bindingKey: "exp" }); })],
  ["a deprecation left out", "but the document says",
    editJSON(PREFERENCE, (f) => { scenario(f, "PREFERENCE-04").expected.deprecatedKeys = []; })],
  ["a compared binding that the document lacks", "a named binding is not in the document",
    editJSON(PREFERENCE, (f) => { scenario(f, "PREFERENCE-02").given.bindings[0] = "missing"; })],
  ["one result too few for the values", "results for",
    editJSON(VALUES, (f) => { scenario(f, "VALUES-37").expected.results.pop(); })],
  ["no-schema where a schema is stated", "but the operation states input schema",
    editJSON(VALUES, (f) => { scenario(f, "VALUES-37").expected.results[0] = "no-schema"; })],
  ["a result where no schema is stated", "but the operation states no input schema",
    editJSON(VALUES, (f) => { scenario(f, "VALUES-15").expected.results[0] = "satisfies"; })],
  ["a claim where no schema is stated", "but the operation states no input schema",
    editJSON(EXAMPLES, (f) => { scenario(f, "EXAMPLES-01").expected.examples.anyInput.input = "true"; })],
  ["example expectations that miss an example", "expectations cover",
    editJSON(EXAMPLES, (f) => { delete scenario(f, "EXAMPLES-04").expected.examples.good; })],
  ["a named operation the document lacks", "is not in the document",
    editJSON(VALUES, (f) => { scenario(f, "VALUES-37").given.operation = "missing"; })],
  ["a relative resource URI", "is not absolute",
    editJSON(VALUES, (f) => { scenario(f, "VALUES-43").given.resources[0].uri = "s.json"; })],
  ["an operation the string does not identify", "expected operation",
    editJSON(NAMES, (f) => { scenario(f, "NAMES-01").expected.operationKey = "op.alias"; })],
  ["bindings that are not the operation's", "expected bindings",
    editJSON(NAMES, (f) => { scenario(f, "NAMES-01").expected.bindingKeys = ["b1"]; })],
  ["not-found for a string that identifies an operation", "but the document says identified",
    editJSON(NAMES, (f) => { scenario(f, "NAMES-03").expected = { outcome: "not-found" }; })],
  ["a kinds outcome the document contradicts", "but the document says does-not-meet",
    editJSON(KINDS, (f) => { scenario(f, "KINDS-02").expected.outcome = "meets"; })],
  ["a named dependency the document lacks", "the named dependency or binding is not in the document",
    editJSON(KINDS, (f) => { scenario(f, "KINDS-01").given.dependency = "missing"; })],
  ["dependency kinds read the kind of the binding's source", "but the document says does-not-meet",
    editJSON(KINDS, (f) => { scenario(f, "KINDS-01").given.document.sources.s.kind = "different"; })],
  // README coverage table
  ["a coverage row listing a file that does not cite it", "README coverage table: 5.1 lists",
    editText("conformance/README.md", (t) => t.replace("| 5.1 | `scenarios/5.1-names.json`, `scenarios/5.1-examples.json` |", "| 5.1 | `scenarios/5.1-names.json` |"))],
  ["a rule with no coverage row", "no row for OBI-05",
    editText("conformance/README.md", (t) => t.replace(/^\| OBI-05 \|.*\n/m, ""))],
  ["a rule row without files that is not deferred", "is not marked **Deferred**",
    editText("conformance/README.md", (t) => t.replace("| OBI-05 | `document/OBI-05.json` |", "| OBI-05 | none |"))],
  ["a cited section with no coverage row", "no row for 12",
    editText("conformance/README.md", (t) => t.replace(/^\| 12 \|.*\n/m, ""))],
];

const POSITIVE = [
  ["the unmodified corpus passes", () => {}],
  ["evidence order is immaterial", assess(7, t => t.nativeResources.reverse())],
  ["an equivalent exact external carriage", assess(0, t => {
    const r = t.nativeResources[0];
    r.documentText = JSON.stringify(r.document);
    delete r.document;
  })],
];

function run(root) {
  const r = spawnSync(process.execPath, [VERIFIER, "--spec-root", root], { encoding: "utf8" });
  return { status: r.status, out: (r.stdout || "") + (r.stderr || "") };
}

let failures = 0;
const report = (ok, label, detail) => {
  if (!ok) failures++;
  console.log(`${ok ? "ok  " : "FAIL"} ${label}${detail ? `: ${detail}` : ""}`);
};

for (const [label, needle, mutate] of NEGATIVE) {
  const root = freshRoot();
  try {
    mutate(root);
    const { status, out } = run(root);
    report(status === 1 && out.includes(needle), `negative: ${label}`, status === 1 ? (out.includes(needle) ? "" : `failed without "${needle}"\n${out}`) : `exit ${status}`);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}
for (const [label, mutate] of POSITIVE) {
  const root = freshRoot();
  try {
    mutate(root);
    const { status, out } = run(root);
    report(status === 0, `positive: ${label}`, status === 0 ? "" : `exit ${status}\n${out}`);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}
console.log(`\n${NEGATIVE.length} negative and ${POSITIVE.length} positive controls; ${failures} misbehaved`);
process.exit(failures ? 1 : 0);
