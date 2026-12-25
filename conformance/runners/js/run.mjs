#!/usr/bin/env node
// Shows that the corpus tells a wrong reading of openbindings.md from a right
// one. It takes the document reader in reader/, checks that it answers every
// case of the manifest as expected, then changes one place at a time into a
// misreading (wrong-readers.mjs) and checks that a case catches it.
//
// Fails when the unchanged reader misses a case, when a wrong reader is not
// caught at the case named for it, cannot answer a case at all or rejects every
// document, and when a rule of section 10 or a section the corpus cites has no
// wrong reader.
//
// Usage: node run.mjs [--list]   (after npm ci --ignore-scripts; Node 22)
//
// --list also names every case that catches each wrong reader.

import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { wrongReaders } from "./wrong-readers.mjs";

const here = fileURLToPath(new URL(".", import.meta.url));
const root = fileURLToPath(new URL("../../../", import.meta.url));
// Numbers keep their exact text, on the way in and on the way out.
const readExact = (path) => JSON.parse(readFileSync(path, "utf8"), (_, value, context) => (typeof value === "number" ? JSON.rawJSON(context.source) : value));

// ---- the corpus

const carriage = (given) => {
  if ("documentBase64" in given) return given.documentBase64;
  return Buffer.from("documentText" in given ? given.documentText : JSON.stringify(given.document)).toString("base64");
};

// What the reader is told: the input alone, without expectations or descriptions.
function request({ id, action, given }) {
  const { name, operation, side, dependency, binding, bindings, values, resources = [], nativeResources = [] } = given;
  const native = nativeResources.map(({ uri, unavailable, absent, ...rest }) => (unavailable || absent ? { uri, unavailable, absent } : { uri, documentBase64: carriage(rest) }));
  return JSON.stringify({ id, action, given: { documentBase64: carriage(given), nativeResources: native, name, operation, side, dependency, binding, bindings, values, resources } });
}

function loadCases() {
  const manifest = JSON.parse(readFileSync(join(root, "conformance/manifest.json"), "utf8"));
  const cases = [];
  for (const { path } of manifest.files) {
    const file = readExact(join(root, "conformance", path));
    file.tests.forEach((given, i) => {
      const outcome = { valid: "conformant", invalid: "non-conformant", undetermined: "undetermined" }[given.assessment ?? (given.valid ? "valid" : "invalid")];
      const { violates = [], notViolated = [] } = given;
      cases.push({ id: `${path}#/tests/${i}`, cites: [file.rule ?? file.section, ...violates], action: "validate-document", given, expected: { outcome, violates, notViolated } });
    });
  }
  for (const { path } of manifest.scenarioFiles) {
    const file = readExact(join(root, "conformance", path));
    for (const scenario of file.scenarios) cases.push({ ...scenario, cites: [file.section, ...(scenario.expected.violates ?? [])] });
  }
  const { tests, scenarios, sectionsCited } = manifest.totals;
  if (cases.length !== tests + scenarios || new Set(cases.map((c) => c.id)).size !== cases.length) throw new Error("the cases differ from the manifest");
  return { cases, sections: sectionsCited };
}

// ---- judging an answer. The reader declares every feature supported and never declines.

const result = (item) => (typeof item === "string" ? item : item.result);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const sorted = (record) => Object.entries(record).sort(([a], [b]) => (a < b ? -1 : 1));

function documentPasses({ given, expected }, answer) {
  const { violates = [], notViolated = [], outcome } = expected;
  if (answer.status !== outcome) return false;
  if (!violates.every((r) => answer.rules.includes(r)) || notViolated.some((r) => answer.rules.includes(r))) return false;
  if (outcome !== "non-conformant" && answer.rules.length) return false;
  if (!("assessment" in given)) return true;
  if (answer.complete === given.nativeResources.some((r) => r.unavailable)) return false;
  if (outcome === "undetermined") return !answer.contradiction;
  // Combined impossibilities name no rule (section 10).
  return outcome !== "non-conformant" || violates.length > 0 || (answer.contradiction && answer.rules.length === 0);
}

function passes(testCase, answer) {
  const { action, expected } = testCase;
  if (action === "validate-document") return documentPasses(testCase, answer);
  if (action === "check-dependency-kind") return answer.status === expected.outcome;
  if (action === "compare-bindings") {
    return answer.status === expected.outcome && answer.bindingKey === expected.bindingKey && same(answer.deprecatedKeys, [...expected.deprecatedKeys].sort());
  }
  if (action === "validate-operation-values") return same(answer.results, expected.results.map(result));
  if (action === "identify-operation") {
    return answer.status === expected.outcome && answer.operationKey === expected.operationKey && same(answer.bindingKeys ?? [], [...(expected.bindingKeys ?? [])].sort());
  }
  if (action !== "check-examples" || !answer.examples) return false;
  const sides = ({ input, output }) => [input, output].map((side) => side && result(side));
  return same(sorted(answer.examples).map(([k, v]) => [k, sides(v)]), sorted(expected.examples).map(([k, v]) => [k, sides(v)]));
}

// ---- readers

// A copy of the reader in its own folder, with one place changed.
async function reader(temp, name, change) {
  const folder = join(temp, name, "conformance/runners/js");
  mkdirSync(folder, { recursive: true });
  cpSync(join(here, "reader"), join(folder, "reader"), { recursive: true });
  cpSync(join(here, "package.json"), join(folder, "package.json"));
  cpSync(join(root, "openbindings.schema.json"), join(temp, name, "openbindings.schema.json"));
  symlinkSync(join(here, "node_modules"), join(folder, "node_modules"), "junction");
  if (change) {
    const file = join(folder, "reader", change.file);
    const parts = readFileSync(file, "utf8").split(change.replace);
    if (parts.length !== 2) throw new Error(`${name}: found ${parts.length - 1} places to change in ${change.file}, expected 1`);
    writeFileSync(file, parts.join(change.by));
  }
  return (await import(pathToFileURL(join(folder, "reader/observe.js")).href)).observe;
}

// The cases a reader answers wrongly, by id.
function missed(observe, cases) {
  return new Map(cases.flatMap((testCase) => {
    const answer = observe(testCase.request);
    return passes(testCase, answer) ? [] : [[testCase.id, answer]];
  }));
}

const { cases, sections } = loadCases();
for (const testCase of cases) testCase.request = request(testCase);
const byId = new Map(cases.map((c) => [c.id, c]));
const conformant = cases.filter((c) => c.action === "validate-document" && c.expected.outcome === "conformant");
const problems = [];
const temp = mkdtempSync(join(tmpdir(), "openbindings-readers-"));
try {
  const wrong = missed(await reader(temp, "unchanged"), cases);
  for (const [id, answer] of wrong) problems.push(`the unchanged reader misses ${id}: ${JSON.stringify(answer).slice(0, 300)}`);
  console.log(`unchanged reader: ${cases.length - wrong.size} of ${cases.length} cases`);

  const covered = new Set();
  for (const [index, { cites, misreading, caughtBy, ...change }] of wrongReaders.entries()) {
    try {
      const wrongAnswers = missed(await reader(temp, String(index), change), cases);
      if (!byId.get(caughtBy)?.cites.includes(cites)) problems.push(`${cites}: ${caughtBy} does not cite it`);
      else if (!wrongAnswers.has(caughtBy)) problems.push(`${cites}: ${caughtBy} does not catch the reader that ${misreading}`);
      else if (conformant.every((c) => wrongAnswers.get(c.id)?.status === "non-conformant")) problems.push(`${cites}: the reader that ${misreading} rejects every document`);
      else covered.add(cites);
      console.log(`${cites.padEnd(6)} ${misreading}: ${wrongAnswers.size} wrong`);
      if (process.argv.includes("--list")) console.log(`       ${[...wrongAnswers.keys()].join(" ")}`);
    } catch (error) {
      problems.push(`${cites}: the reader that ${misreading} gives no answer: ${error.message}`);
    }
  }
  const text = readFileSync(join(root, "openbindings.md"), "utf8");
  const rules = [...text.matchAll(/^- \*\*(OBI-\d{2})\*\*:/gm)].map((m) => m[1]);
  if (!rules.length) problems.push("found no rules in openbindings.md");
  for (const cited of [...rules, ...sections]) if (!covered.has(cited)) problems.push(`${cited}: no wrong reader is caught`);
} finally {
  rmSync(temp, { recursive: true, force: true });
}
for (const problem of problems) console.error(problem);
console.log(problems.length ? `${problems.length} problem(s)` : `${wrongReaders.length} wrong readers, each caught`);
process.exitCode = problems.length ? 1 : 0;
