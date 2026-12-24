#!/usr/bin/env node
// Verifies the gRPC kind candidate and its corpus against each other
// (binding-specs/grpc/).
//
// Checks performed:
//   1. Each rule of the document is defined once, carries one of the labels
//      GRPC-P-10 names, and appears in the document's closing list, in order and
//      with its label. Every rule cited exists.
//   2. Each row of the corpus has an id, numbered without gaps over all files, cites rules that exist, has the
//      members format.json describes, and is consistent in itself: a refusal opens
//      no bound RPC, a code goes with its outcome, JSON texts and octets parse.
//   3. Each rule has a row, or a reason in conformance/README.md for having
//      none, and not both. The README's tables and format.json's counts are the
//      ones derived from the rows.
//   4. The rows refused as `notValid` include every one whose source or binding data
//      breaks GRPC-D-01 to GRPC-D-05 in form, and no other row does. A row whose
//      context has not the form of GRPC-P-56 expects a refusal. Whether a string is
//      a JSONata expression is not judged.
//   5. Every row's `text` encodes to its `hex` (only with --protoc PATH).
//   6. The document's example is the first row's.
//   7. The rules and sections the Connect candidate cites exist, and so do the rules
//      incorporated from the OpenAPI 3.1 kind, which say what they said at the commit
//      the document names.
//
// It does not judge whether what a row expects follows from the document.
//
// Exits 0 on success, 1 on any problem, 2 on usage or IO error.
//
// Usage: node scripts/verify-grpc-kind.mjs [--write] [--protoc PATH]
//   --write  rewrites the README's generated tables and format.json's counts

import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const KIND = "openbindings.grpc@1";
const LABELS = new Set(["incorporated", "pin", "convention", "configuration point", "exclusion", "limit"]);
export const FILES = ["data", "input", "output", "exchange", "adaptation", "context"];
const OUTCOMES = new Set(["success", "refused", "contextRequired", "unsuccessful", "exchangeFailure", "cancelled", null]);
const CLASSES = new Set(["notValid", "unusable", "excluded", "cannotBeSent", "notSupported"]);
const CODES = new Set(["openbindings.grpc.status", "openbindings.grpc.response"]);
const STEPS = new Set(["input", "close", "breakOff", "abandon", "elapseMs", "server", "observe", "mayEnd", "hold"]);
const MEMBERS = new Set(["id", "case", "rules", "binding", "obi", "context", "reflection", "host", "steps", "expected"]);
const EXPECTED = new Set(["outcome", "code", "class", "orElse", "requiresOneOf", "rpc", "reflection", "valuesJson", "valuesMayStop"]);
const RULE = /GRPC-[DP]-\d{2}/g;
const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const isHex = (value) => typeof value === "string" && /^([0-9a-f]{2})*$/.test(value);

// Rules of the document by id, with label and section, and the problems found.
export function readRules(markdown) {
  const rules = new Map();
  const problems = [];
  let section;
  for (const line of markdown.split("\n")) {
    section = /^#{2,3} (\d+(?:\.\d+)?)/.exec(line)?.[1] ?? section;
    const found = /^\*\*(GRPC-[DP]-\d{2}) \[([^\]]*)\]\*\*/.exec(line);
    if (!found) continue;
    if (rules.has(found[1])) problems.push(`${found[1]} is defined twice`);
    if (!LABELS.has(found[2])) problems.push(`${found[1]} has the unknown label '${found[2]}'`);
    rules.set(found[1], { label: found[2], section });
  }
  const closing = markdown.slice(markdown.search(/^## 13\. Rules$/m)).replace(/\s+/g, " ");
  const listed = [...closing.matchAll(/(GRPC-[DP]-\d{2}) ([a-z ]+?)(?=[,.])/g)].map((m) => `${m[1]} ${m[2]}`);
  const expected = [...rules].map(([id, { label }]) => `${id} ${label}`);
  if (listed.join() !== expected.join()) problems.push("the closing list differs from the rules in the text");
  for (const id of new Set(markdown.match(RULE))) if (!rules.has(id)) problems.push(`the text cites ${id}, which is not defined`);
  return { rules, problems };
}

// Why this source and binding data are not valid in form (GRPC-D-01 to GRPC-D-05), or undefined.
// Whether `content` is Protobuf source or a descriptor set is not judged.
export function formDefect(source, binding) {
  const closed = (data, names) => Object.keys(data).every((name) => names.includes(name) || name.startsWith("x-"));
  if (!isObject(source) || !closed(source, ["location", "content"])) return "source data";
  if ("content" in source && typeof source.content !== "string" && !isObject(source.content)) return "content";
  const address = typeof source.location === "string"
    && /^(?:grpcs?:\/\/)?(\[[0-9a-f:.]+\]|[0-9a-z._-]+):(\d{1,5})$/i.exec(source.location);
  if (!address || +address[2] < 1 || +address[2] > 65535) return "location";
  if (!isObject(binding) || !closed(binding, ["selector", "input", "output"])) return "binding data";
  if (typeof binding.selector !== "string" || !/^[A-Za-z_]\w*(\.[A-Za-z_]\w*)*\/[A-Za-z_]\w*$/.test(binding.selector)) return "selector";
  if ("output" in binding && typeof binding.output !== "string") return "output";
  if ("input" in binding && typeof binding.input !== "string") {
    if (!isObject(binding.input)) return "input";
    const slots = Object.values(binding.input);
    const constant = (slot) => isObject(slot) && Object.keys(slot).join() === "const";
    if (!slots.every((slot) => typeof slot === "string" || constant(slot)) || slots.filter((slot) => slot === "*").length > 1) return "input";
  }
  return undefined;
}

// The member of a context that has not the form the document gives it, or undefined. Metadata names
// and what stands under `credentials` are not judged.
export function contextDefect(context = {}) {
  const only = (value, names) => isObject(value) && Object.keys(value).every((name) => names.includes(name));
  const address = (value) => typeof value === "string" && /^grpcs?:\/\/(\[[0-9a-f:.]+\]|[0-9a-z._-]+):\d{1,5}$/i.test(value);
  const held = (value) => typeof value === "string" || (Array.isArray(value) && value.length > 0 && value.every((item) => typeof item === "string"));
  const { server, transport, credentials, metadata, timeout } = context;
  if (server !== undefined && !(only(server, ["baseUrl"]) && address(server.baseUrl))) return "server";
  if (transport !== undefined) {
    if (!only(transport, ["tls", "serverName", "clientCertificate"]) || Object.keys(transport).length === 0) return "transport";
    if ("tls" in transport && typeof transport.tls !== "boolean") return "transport";
    if ("serverName" in transport && typeof transport.serverName !== "string") return "transport";
    if ("clientCertificate" in transport && transport.clientCertificate !== true) return "transport";
  }
  if (credentials !== undefined && !isObject(credentials)) return "credentials";
  if (metadata !== undefined && !(isObject(metadata) && Object.values(metadata).every(held))) return "metadata";
  if (timeout !== undefined && !(typeof timeout === "string" && /^\d+(\.\d{1,9})?s$/.test(timeout) && parseFloat(timeout) > 0)) return "timeout";
  return undefined;
}

export function rowProblems(row, rules) {
  const problems = [];
  const bad = (text) => problems.push(`${row.id}: ${text}`);
  for (const name of Object.keys(row)) if (!MEMBERS.has(name)) bad(`unknown member '${name}'`);
  if (!row.case || !row.rules?.length) return [...problems, `${row.id}: needs a case and rules`];
  for (const id of row.rules) if (!rules.has(id)) bad(`cites ${id}, which is not defined`);
  const json = (text) => { try { JSON.parse(text); } catch { bad(`'${text}' is not JSON`); } };
  const message = (value) => { if (!isObject(value) || !isHex(value.hex) || typeof value.text !== "string") bad("a request message needs hex and text"); };
  for (const step of row.steps) {
    const names = Object.keys(step);
    if (names.length !== 1 || !STEPS.has(names[0])) { bad(`unknown step ${JSON.stringify(step)}`); continue; }
    if ("input" in step) json(step.input);
    if (step.server?.message !== undefined && step.server.status === undefined && !isHex(step.server.message)) bad("a server message is not hexadecimal");
    step.observe?.messages?.forEach(message);
    step.observe?.valuesJson?.forEach(json);
  }
  const expected = row.expected;
  for (const name of Object.keys(expected)) if (!EXPECTED.has(name)) bad(`unknown member expected.${name}`);
  if (!OUTCOMES.has(expected.outcome)) bad(`unknown outcome '${expected.outcome}'`);
  if ((expected.outcome === "unsuccessful") !== CODES.has(expected.code)) bad("a code goes with the outcome unsuccessful, and with no other");
  if ("class" in expected && (expected.outcome !== "refused" || !CLASSES.has(expected.class))) bad("a known class goes with a refusal only");
  if (["refused", "contextRequired", null].includes(expected.outcome) && (expected.rpc !== null || expected.valuesJson.length)) bad("nothing is sent or given before the bound RPC is opened");
  if (["success", "unsuccessful", "exchangeFailure"].includes(expected.outcome) && !expected.rpc) bad(`the outcome ${expected.outcome} follows a bound RPC`);
  expected.rpc?.messages.forEach(message);
  expected.valuesJson.forEach(json);
  const binding = row.obi.bindings[row.binding ?? "call.api"];
  const source = row.obi.sources[binding.source];
  if (source.kind !== KIND) bad(`the source's kind is not ${KIND}`);
  const defect = formDefect(source.data, binding.data);
  if (defect && expected.class !== "notValid") bad(`its ${defect} is not valid, and the row expects something else`);
  if (!defect && expected.class === "notValid" && !row.rules.some((id) => ["GRPC-D-08", "GRPC-D-09"].includes(id))
    && ![binding.data?.input, binding.data?.output].some((value) => typeof value === "string")) bad("it expects data that is not valid, and the data is valid in form");
  const wrong = contextDefect(row.context);
  if (wrong && expected.class !== "cannotBeSent") bad(`its context's ${wrong} cannot be sent, and the row expects something else`);
  return problems;
}

const ranges = (ids) => {
  const parts = [];
  for (let i = 0; i < ids.length; ) {
    let j = i;
    while (j + 1 < ids.length && +ids[j + 1].slice(2) === +ids[j].slice(2) + 1) j++;
    parts.push(j - i > 1 ? `${ids[i]} to ${ids[j]}` : ids.slice(i, j + 1).join(", "));
    i = j + 1;
  }
  return parts.join(", ");
};

export function ruleTable(rules, rows) {
  const lines = ["| Rule | Section | Label | Rows |", "| --- | --- | --- | --- |"];
  for (const [id, { label, section }] of rules) {
    lines.push(`| ${id} | §${section} | ${label} | ${ranges(rows.filter((row) => row.rules.includes(id)).map((row) => row.id)) || "None"} |`);
  }
  return lines.join("\n");
}

// Each rule has a row or a reason, and not both.
export function coverageProblems(rules, rows, reasons) {
  const covered = new Set(rows.flatMap((row) => row.rules));
  return [...rules.keys()].flatMap((id) =>
    covered.has(id) === reasons.has(id) ? [`${id} ${covered.has(id) ? "has both rows and a reason for none" : "has neither a row nor a reason"}`] : []);
}

// The rules GRPC-P-72 incorporates from the OpenAPI 3.1 kind, and what they say at the commit it names.
const INCORPORATED = ["OA31-047", "OA31-049", "OA31-050", "OA31-051", "OA31-052"];
const INCORPORATED_SHA256 = "a239ebc6b5fd87965c192032b5530c469d7fc8e31bcf59bb7639814af6e167f0";

// The text of one rule: from its label to the next rule or heading.
export function ruleText(markdown, id) {
  const start = markdown.indexOf(`**${id} [`);
  if (start < 0) return undefined;
  const rest = markdown.slice(start);
  const end = rest.slice(1).search(/\n\n(?=\*\*[A-Z0-9]+-[A-Z0-9-]*\d+ \[|#)/);
  return end < 0 ? rest : rest.slice(0, end + 1);
}

// Each OpenAPI 3.1 rule cited exists, and the incorporated ones still say what they said. The rest of that document is free to change.
export function incorporationProblems(markdown, openapi, expected = INCORPORATED_SHA256) {
  const problems = [...new Set(markdown.match(/OA31-\d{3}/g))].filter((id) => ruleText(openapi, id) === undefined)
    .map((id) => `the text cites ${id}, which the OpenAPI 3.1 kind does not define`);
  const digest = createHash("sha256").update(INCORPORATED.map((id) => ruleText(openapi, id)).join("\n\n")).digest("hex");
  if (digest !== expected) problems.push(`the rules GRPC-P-72 incorporates from the OpenAPI 3.1 kind have changed (${digest})`);
  return problems;
}

const run = (command, args, input) => {
  const result = spawnSync(command, args, { input, maxBuffer: 1 << 26 });
  if (result.error) throw result.error;
  return result;
};

// Compiles a row's schema text and encodes every `text`. Descriptor sets go through protoc's text format.
function encodingProblems(row, protoc, include) {
  const messages = [...(row.expected.rpc?.messages ?? []), ...row.steps.flatMap((step) => step.observe?.messages ?? [])];
  if (!messages.length) return [];
  const directory = mkdtempSync(join(tmpdir(), "grpc-kind-"));
  try {
    const { content } = row.obi.sources[row.obi.bindings[row.binding ?? "call.api"].source].data;
    if (isObject(content)) return [];
    const files = typeof content === "string" ? { "source.proto": content } : (row.reflection.v1.files ?? row.reflection.v1alpha.files);
    if (Object.values(files).some(isObject)) return [];
    for (const [name, text] of Object.entries(files)) {
      mkdirSync(dirname(join(directory, name)), { recursive: true });
      writeFileSync(join(directory, name), text);
    }
    const set = join(directory, "set.bin");
    const compiled = run(protoc, ["-I", directory, ...(include ? ["-I", include] : []), "--include_imports", "--retain_options", "-o", set, ...Object.keys(files)]);
    if (compiled.status !== 0) return [`${row.id}: protoc: ${compiled.stderr}`];
    const type = requestType(files, row);
    return messages.flatMap(({ hex, text }) => {
      const encoded = run(protoc, [`--descriptor_set_in=${set}`, "--deterministic_output", `--encode=${type}`, ...Object.keys(files)], text);
      return encoded.status === 0 && encoded.stdout.toString("hex") === hex ? [] : [`${row.id}: '${text}' does not encode to ${hex} ${encoded.stderr}`];
    });
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

// The full name of the request type, read from the row's own short schema text.
function requestType(files, row) {
  const [service, method] = row.expected.rpc.path.slice(1).split("/");
  for (const text of Object.values(files)) {
    const packageName = /\bpackage ([\w.]+);/.exec(text)?.[1];
    const local = packageName ? service.slice(packageName.length + 1) : service;
    if (packageName && !service.startsWith(`${packageName}.`)) continue;
    const body = new RegExp(`service ${local} \\{([^}]*)\\}`).exec(text)?.[1];
    const type = body && new RegExp(`rpc ${method}\\s*\\((?:stream )?([\\w.]+)\\)`).exec(body)?.[1];
    if (type) return type.includes(".") || !packageName ? type : `${packageName}.${type}`;
  }
  throw new Error(`${row.id}: no request type found`);
}

function main(args) {
  const write = args.includes("--write");
  const protoc = args.includes("--protoc") ? args[args.indexOf("--protoc") + 1] : undefined;
  const folder = join(ROOT, "binding-specs", "grpc");
  const corpus = join(folder, "conformance");
  const markdown = readFileSync(join(folder, "openbindings.grpc.md"), "utf8");
  const { rules, problems } = readRules(markdown);
  const byFile = Object.fromEntries(FILES.map((name) => [name, JSON.parse(readFileSync(join(corpus, `${name}.json`), "utf8"))]));
  const rows = Object.values(byFile).flat();

  // Rows are numbered as they were added, over all files, and keep their numbers.
  for (const list of Object.values(byFile)) list.forEach((row, index) => { if (index && row.id <= list[index - 1].id) problems.push(`${row.id} is out of order`); });
  rows.map((row) => row.id).sort().forEach((id, index) => { if (id !== `G-${String(index + 1).padStart(3, "0")}`) problems.push(`${id} is given twice or follows a gap`); });
  for (const row of rows) problems.push(...rowProblems(row, rules));

  const example = JSON.parse(/```json\n([\s\S]*?)```/.exec(markdown)[1]);
  if (JSON.stringify(example) !== JSON.stringify(rows[0].obi)) problems.push("the document's example is not the first row's");

  const connect = readFileSync(join(ROOT, "binding-specs", "connect", "openbindings.connect.md"), "utf8");
  for (const id of new Set(connect.match(RULE))) if (!rules.has(id)) problems.push(`Connect cites ${id}, which is not defined`);
  const anchors = new Set([...markdown.matchAll(/^#{2,3} (.*)$/gm)].map((m) => m[1].toLowerCase().replace(/[^\w\- ]/g, "").replace(/ /g, "-")));
  for (const [, anchor] of connect.matchAll(/openbindings\.grpc\.md#([\w-]+)/g)) if (!anchors.has(anchor)) problems.push(`Connect links to the missing section #${anchor}`);

  problems.push(...incorporationProblems(markdown, readFileSync(join(ROOT, "binding-specs", "openapi-3.1", "openbindings.openapi-3.1.md"), "utf8")));

  const readmePath = join(corpus, "README.md");
  let readme = readFileSync(readmePath, "utf8");
  const reasonRows = (/## Rules no row covers\n([\s\S]*?)\n## /.exec(readme)?.[1] ?? "").split("\n").filter((line) => line.startsWith("| GRPC"));
  const reasons = new Set(reasonRows.flatMap((line) => line.split("|")[1].match(RULE)));
  problems.push(...coverageProblems(rules, rows, reasons));

  const generated = readme.replace(/(<!-- generated: rules -->\n)[\s\S]*?(\n<!-- end -->)/, (_, start, end) => start + ruleTable(rules, rows) + end)
    .replace(/(<!-- generated: files -->\n)[\s\S]*?(\n<!-- end -->)/, (_, start, end) => `${start}${rows.length} rows cover ${rules.size - reasons.size} of the document's ${rules.size} rules: ${FILES.map((name) => `${byFile[name].length} in [\`${name}.json\`](${name}.json)`).join(", ")}.${end}`);
  const formatPath = join(corpus, "format.json");
  const format = readFileSync(formatPath, "utf8");
  const counted = format.replace(/"files": \{[^}]*\}/, `"files": {${FILES.map((name) => `"${name}.json": ${byFile[name].length}`).join(", ")}}`);
  if (write) {
    writeFileSync(readmePath, generated);
    writeFileSync(formatPath, counted);
  } else {
    if (generated !== readme) problems.push("conformance/README.md is out of date (run with --write)");
    if (counted !== format) problems.push("conformance/format.json has other counts (run with --write)");
  }

  if (protoc) for (const row of rows) problems.push(...encodingProblems(row, protoc));

  for (const problem of problems) console.error(problem);
  if (problems.length) return 1;
  console.log(`gRPC kind: ${rules.size} rules, ${rows.length} rows, ${reasons.size} rules with a reason for no row${protoc ? ", request octets checked" : ""}`);
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
