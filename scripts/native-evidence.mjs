// Consistency checks for hand-authored native cases. Follow only physical
// selections and the five entry positions. Never fetch, evaluate a schema,
// or treat this projection of local relationships as a relocated document.
import { createRequire } from "node:module";
import { fragmentPointer, select } from "./draft-checks.mjs";

const require = createRequire(new URL("../.github/package.json", import.meta.url));
const uri = require("ajv-formats").get("uri");
const absolute = s => typeof s === "string" && !s.includes("#") && uri(s);
const object = v => v !== null && typeof v === "object" && !Array.isArray(v);
const own = (o, k) => object(o) && Object.hasOwn(o, k);
const entries = o => object(o) ? Object.entries(o) : [];

// For exact text/byte cases, JSON.parse alone would silently lose duplicate
// names. Count all member tokens in the parsed syntax and all surviving keys.
function representation(input, report) {
  if (own(input, "document")) return input.document;
  let text = input.documentText;
  if (typeof input.documentBase64 === "string") {
    const bytes = Buffer.from(input.documentBase64, "base64");
    if (bytes.toString("base64") !== input.documentBase64) report("noncanonical base64");
    text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
  }
  let keys = 0;
  const value = JSON.parse(text, (k, v) => {
    if (!k.isWellFormed() || typeof v === "string" && !v.isWellFormed()) throw Error("unpaired surrogate");
    if (object(v)) keys += Object.keys(v).length;
    return v;
  });
  const members = [...text.matchAll(/"(?:[^"\\]|\\.)*"\s*(:)?/g)].filter(m => m[1]);
  if (members.length !== keys) throw Error("repeated member");
  return value;
}

// Use the checked-in structural definitions for each role. Keep the five
// by-value checks separate from the consumer's own structural validation.
export function nativeChecks(schema) {
  const Ajv2020 = require("ajv/dist/2020.js");
  const ajv = new Ajv2020({ strict: false });
  const checks = { consumer: ajv.compile(schema) };
  checks.reference = ajv.getSchema(`${schema.$id}#/$defs/NativeReference`);
  for (const [map, name] of Object.entries({
    operations: "Operation", examples: "OperationExample", sources: "SourceEntry",
    bindings: "BindingEntry", dependencies: "DependencyEntry",
  })) checks[map] = ajv.getSchema(`${schema.$id}#/$defs/${name}`);
  return (input, report) => checkEvidence(input, report, checks);
}

function checkEvidence(input, report, checks) {
  const evidence = new Map(), used = new Set(), violations = new Set();
  const unknown = new Map();
  let impossible = false;
  for (const r of Array.isArray(input.nativeResources) ? input.nativeResources : []) {
    if (!object(r)) continue;
    if (!absolute(r.uri)) report("native resource URI must be absolute and fragment-free");
    if (evidence.has(r.uri)) report("duplicate native resource URI");
    evidence.set(r.uri, r);
  }
  const decoded = new Map();
  function read(resource) {
    if (decoded.has(resource)) return decoded.get(resource);
    try {
      const value = representation(resource, report);
      decoded.set(resource, value);
      return value;
    } catch { violations.add("OBI-01"); }
  }
  const consumer = read(input);
  if (consumer !== undefined && !checks.consumer(consumer)) violations.add("OBI-02");
  function resolve(value, root, map) {
    const seen = new Set();
    while (own(value, "$ref")) {
      if (seen.has(value)) return void violations.add("OBI-16");
      seen.add(value);
      if (!checks.reference?.(value)) violations.add("OBI-02");
      const ref = value.$ref;
      if (typeof ref !== "string" || !ref || Object.keys(value).some(k => k !== "$ref" && !k.startsWith("x-"))) {
        return void violations.add("OBI-15");
      }
      const hash = ref.indexOf("#");
      const address = hash < 0 ? ref : ref.slice(0, hash);
      const fragment = hash < 0 ? "#" : ref.slice(hash);
      const tokens = fragment === "#" ? [] : fragmentPointer(fragment);
      if (!tokens || address && !absolute(address)) return void violations.add("OBI-15");
      if (address) {
        const resource = evidence.get(address);
        if (!resource) return void report(`no explicit native evidence for ${address}`);
        used.add(address);
        if (resource.absent) return void violations.add("OBI-16");
        if (resource.unavailable) {
          // Among distinct entry types, only operations and examples
          // have a common possible terminal (for instance {}).
          const key = JSON.stringify([address, ...tokens]);
          const role = map === "examples" ? "operations" : map;
          if (unknown.has(key) && unknown.get(key) !== role) impossible = true;
          unknown.set(key, role);
          return;
        }
        root = read(resource);
        if (root === undefined) return;
      }
      const target = select(root, tokens);
      if (!target.found) return void violations.add("OBI-16");
      value = target.value;
    }
    if (!checks[map](value)) violations.add("OBI-02");
    if (!object(value)) return;
    if (map === "operations" && own(value, "examples")) {
      return { ...value, examples: project(value.examples, root, "examples") };
    }
    return value;
  }
  function project(values, root, map) {
    return Object.fromEntries(entries(values).map(([key, value]) => [key, resolve(value, root, map)]));
  }
  const effective = {};
  for (const map of ["operations", "sources", "bindings", "dependencies"]) {
    effective[map] = project(consumer?.[map], consumer, map);
  }
  for (const u of evidence.keys()) if (!used.has(u)) report(`unused native evidence for ${u}`);

  // Check decisive relationships even if another entry is unavailable.
  const { operations, sources, bindings, dependencies } = effective;
  const identifiers = new Map(Object.keys(operations).map(key => [key, key]));
  for (const [owner, op] of Object.entries(operations)) {
    for (const name of Array.isArray(op?.aliases) ? op.aliases : []) {
      if (typeof name !== "string") continue;
      if (identifiers.has(name) && identifiers.get(name) !== owner) violations.add("OBI-05");
      identifiers.set(name, owner);
    }
  }
  function links(records, field, targets, rule) {
    for (const record of Object.values(records)) {
      if (own(record, field) && !(typeof record[field] === "string" && own(targets, record[field]))) violations.add(rule);
      // Without the entry we cannot identify the particular failing rule.
      if (!record && !Object.keys(targets).length) impossible = true;
    }
  }
  links(bindings, "operation", operations, "OBI-06");
  links(bindings, "source", sources, "OBI-07");
  links(dependencies, "operation", operations, "OBI-08");
  return { effective, unavailable: unknown.size > 0, violations, impossible };
}
