// Checks the graphs in the operation graph cases against the schema that OG-014 states.
// It reads the schema out of the text, so the two cannot drift apart. It also checks that every
// rule a case names is still a rule, and that `tests` has a known value. It runs no case.
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(new URL("../.github/package.json", import.meta.url));
const Ajv = require("ajv/dist/2020").default;

const folder = new URL("../binding-specs/operation-graph/", import.meta.url);
const text = readFileSync(new URL("openbindings.operation-graph.md", folder), "utf8");
const kind = "openbindings.operation-graph@1";
// The case shows what becomes of a graph within that is not valid.
const notValid = new Set(["within-is-not-valid"]);

const [, schema] = text.match(/\*\*OG-014 [^]*?```json\n([^]*?)```/);
const fits = new Ajv().compile(JSON.parse(schema));

const rules = new Set([...text.matchAll(/^\*\*(OG-\d{3}) \[/gm)].map(([, rule]) => rule));

const problems = [];
let graphs = 0;
function check(where, data) {
  graphs += 1;
  if (!fits(data)) problems.push(`${where}: ${JSON.stringify(fits.errors)}`);
}

for (const set of ["cases", "cases-2"]) {
  const at = new URL(`${set}/`, folder);
  for (const name of readdirSync(at).filter((file) => file.endsWith(".json"))) {
    const file = JSON.parse(readFileSync(new URL(name, at), "utf8"));
    // data.json lists graphs. One that is not valid can still have the form, so it is not checked.
    for (const item of file.data ?? []) {
      if (item.valid) check(`${set}/${name} ${item.id}`, item.data);
    }
    for (const item of file.cases ?? []) {
      for (const rule of item.rules) {
        if (!rules.has(rule)) problems.push(`${set}/${name} ${item.id}: ${rule} is no rule`);
      }
      for (const { tests } of [item, ...item.runs]) {
        if (tests !== undefined && tests !== "pattern") problems.push(`${set}/${name} ${item.id}: tests is ${tests}`);
      }
      const found = Object.values(item.documents).flatMap((document) =>
        Object.entries(document.bindings ?? {}).filter(([, { source }]) => document.sources[source]?.kind === kind));
      if (notValid.has(item.id)) {
        const wrong = found.filter(([, { data }]) => !fits(data));
        graphs += found.length;
        if (wrong.length !== 1) problems.push(`${set}/${name} ${item.id}: ${wrong.length} graphs do not fit, not 1`);
        continue;
      }
      for (const [key, { data }] of found) check(`${set}/${name} ${item.id} ${key}`, data);
    }
  }
}
if (graphs === 0) problems.push("no graph was found");
for (const problem of problems) console.error(problem);
console.log(`operation graph cases: ${graphs} graphs, ${problems.length} problem(s)`);
process.exit(problems.length ? 1 : 0);
