#!/usr/bin/env node
// Verifies the media choices in the OpenAPI 2.0, 3.0, 3.1 and 3.2 kind corpora
// (binding-specs/openapi-*/conformance/).
//
// A binding that names a media type its description does not declare is
// refused before anything is sent, so a case that expects more than that
// refusal cannot show what it is for.
//
// Checks performed, for every request and response case:
//   1. `responseMedia` matches a declared content key of a Response Object
//      for a status from 200 to 299 (OA31-105). Under OpenAPI 2.0 it matches an
//      effective produces entry (OA20-041).
//   2. `media` matches a declared request content key, or the sole key is
//      malformed (OA31-033). A case whose every expected request goes without
//      a Content-Type sends no content, so it needs no match. Under OpenAPI
//      2.0 it matches an effective consumes entry, if there is one (OA20-027).
//   A case that expects the refusal `unusable` needs neither. Nor does one that
//   expects `notValid`, since binding data is checked before it is matched.
//
// The verifier reads references within the document and to the resources the
// case supplies. It does not judge anything else the case expects.
//
// Exits 0 on success, 1 on any mismatch, 2 on usage/IO error.
//
// Usage: node scripts/verify-openapi-media.mjs [corpus directory ...]

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SPEC_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const TOKEN = "[!#$%&'*+.^_`|~0-9A-Za-z-]+";
const MEDIA = new RegExp(`^\\s*(${TOKEN})/(${TOKEN})((?:\\s*;\\s*(?:${TOKEN}=(?:${TOKEN}|"(?:[^"\\\\\\r\\n]|\\\\[^\\r\\n])*"))?)*)\\s*$`);
const PARAMETER = new RegExp(`(${TOKEN})=(${TOKEN}|"(?:[^"\\\\]|\\\\.)*")`, "g");

// A media type or range, or undefined when it is malformed (OA31-034, OA31-035).
export function parseMedia(text) {
  const match = typeof text === "string" && !/[\r\n]/.test(text) && MEDIA.exec(text);
  if (!match) return undefined;
  const [type, subtype] = [match[1].toLowerCase(), match[2].toLowerCase()];
  if (type === "*" && subtype !== "*") return undefined;
  const parameters = new Map();
  for (const [, name, raw] of match[3].matchAll(PARAMETER)) {
    const value = raw.startsWith('"') ? raw.slice(1, -1).replace(/\\(.)/g, "$1") : raw;
    const key = name.toLowerCase();
    if (parameters.has(key)) return undefined;
    parameters.set(key, key === "charset" ? value.toLowerCase() : value);
  }
  return { type, subtype, parameters };
}

function covers(key, media) {
  if (key.type !== "*" && key.type !== media.type) return false;
  if (key.subtype === "*" || key.subtype === media.subtype) return true;
  return key.subtype.startsWith("*+") && media.subtype.endsWith(key.subtype.slice(1));
}

// OA31-033: `media` carries each of the key's parameters.
export function requestKeyMatches(keyText, mediaText) {
  const [key, media] = [parseMedia(keyText), parseMedia(mediaText)];
  return Boolean(key && media && covers(key, media)
    && [...key.parameters].every(([name, value]) => media.parameters.get(name) === value));
}

// OA31-105: each parameter that both name is equal.
export function responseKeyMatches(keyText, mediaText) {
  const [key, media] = [parseMedia(keyText), parseMedia(mediaText)];
  return Boolean(key && media && covers(key, media)
    && [...key.parameters].every(([name, value]) => !media.parameters.has(name) || media.parameters.get(name) === value));
}

function reader(vector, source) {
  const parsed = new Map();
  const load = (uri) => {
    if (!parsed.has(uri)) {
      const resource = vector.resources?.[uri];
      const text = resource?.status === 200 ? Buffer.from(resource.bodyHex, "hex").toString("utf8") : undefined;
      try { parsed.set(uri, text === undefined ? undefined : JSON.parse(text)); } catch { parsed.set(uri, undefined); }
    }
    return parsed.get(uri);
  };
  const entry = source.document ?? load(source.location);
  const self = typeof entry?.$self === "string" ? entry.$self : undefined;
  let base = source.location;
  if (self) base = URL.canParse(self, base) ? new URL(self, base).href : base;
  // Follows a chain of references. The result carries the document it lies in.
  const follow = (node, document = entry, at = base) => {
    for (let steps = 0; typeof node?.$ref === "string"; steps++) {
      if (steps > 20) return undefined;
      const [target, fragment = ""] = node.$ref.split("#");
      if (target !== "") {
        if (!URL.canParse(target, at)) return undefined;
        at = new URL(target, at).href;
        document = load(at);
      }
      node = document;
      for (const part of decodeURIComponent(fragment).split("/").slice(1)) {
        node = node?.[part.replace(/~1/g, "/").replace(/~0/g, "~")];
      }
    }
    return node && typeof node === "object" ? { node, document, at } : undefined;
  };
  return { entry, follow };
}

function target(vector, binding) {
  const { entry, follow } = reader(vector, vector.obi.sources[binding.source].data);
  const { path, method, additionalMethod } = binding.data;
  let item = { node: entry?.paths?.[path], document: entry };
  for (let steps = 0; item?.node && steps < 20; steps++) {
    const own = additionalMethod === undefined ? item.node[method] : item.node.additionalOperations?.[additionalMethod];
    if (own) return { entry, operation: own, within: (node) => follow(node, item.document, item.at) };
    if (typeof item.node.$ref !== "string") return undefined;
    item = follow({ $ref: item.node.$ref }, item.document, item.at);
  }
  return undefined;
}

// OpenAPI 2.0 lists media types on the operation or, where it has no list, on the
// entry document. An empty list replaces the document's.
const isSwagger = ({ entry }) => entry.swagger !== undefined;
const effective = ({ entry, operation }, field) => operation[field] ?? entry[field] ?? [];

function responseKeys(found) {
  if (isSwagger(found)) return effective(found, "produces");
  const { operation, within } = found;
  const responses = operation.responses ?? {};
  const codes = Object.keys(responses);
  const successful = codes.filter((code) => /^2(?:[0-9]{2}|XX)$/.test(code));
  // `default` covers a 2xx status only where neither an exact code nor `2XX` does.
  if (codes.includes("default") && !successful.includes("2XX")) successful.push("default");
  return successful.flatMap((code) => Object.keys(within(responses[code])?.node.content ?? {}));
}

function requestKeys(found) {
  if (isSwagger(found)) return effective(found, "consumes");
  return Object.keys(found.within(found.operation.requestBody)?.node.content ?? {});
}

// Every reason why the case's media choices stop it short of what it expects.
export function mediaProblems(vector) {
  const terminal = vector.expected?.terminal ?? vector.expected;
  if (terminal?.refusal === "unusable" || terminal?.refusal === "notValid") return [];
  const problems = [];
  for (const [name, binding] of Object.entries(vector.obi.bindings)) {
    const data = binding.data;
    if (!data || typeof data !== "object" || (data.media === undefined && data.responseMedia === undefined)) continue;
    const found = target(vector, binding);
    if (!found) {
      problems.push(`${name}: its target cannot be read`);
      continue;
    }
    if (data.responseMedia !== undefined) {
      const keys = responseKeys(found);
      if (!keys.some((key) => responseKeyMatches(key, data.responseMedia))) {
        problems.push(`${name}: responseMedia ${JSON.stringify(data.responseMedia)} matches no declared 2xx type (${keys.join(", ") || "none declared"})`);
      }
    }
    if (data.media !== undefined) {
      const requests = vector.expected?.operationRequests ?? [];
      const bare = requests.length > 0
        && requests.every(({ headers }) => !headers.some(([field]) => field.toLowerCase() === "content-type"));
      const keys = requestKeys(found);
      const supplies = parseMedia(data.media) && (isSwagger(found) ? keys.length === 0 : keys.length === 1 && !parseMedia(keys[0]));
      if (!bare && !supplies && !keys.some((key) => requestKeyMatches(key, data.media))) {
        problems.push(`${name}: media ${JSON.stringify(data.media)} matches no declared request type (${keys.join(", ") || "none declared"})`);
      }
    }
  }
  return problems;
}

function main(directories) {
  const errors = [];
  let cases = 0;
  let choices = 0;
  for (const directory of directories) {
    for (const file of ["requests.json", "responses.json"]) {
      for (const vector of JSON.parse(readFileSync(join(directory, file), "utf8"))) {
        cases++;
        for (const { data } of Object.values(vector.obi.bindings)) {
          choices += (data?.media !== undefined) + (data?.responseMedia !== undefined);
        }
        for (const problem of mediaProblems(vector)) errors.push(`${directory.startsWith(SPEC_ROOT) ? relative(SPEC_ROOT, directory) : directory} ${vector.id}: ${problem}`);
      }
    }
  }
  if (errors.length) {
    console.error(`${errors.length} case(s) stop before what they expect:`);
    for (const error of errors) console.error(`  - ${error}`);
    return 1;
  }
  console.log(`OpenAPI corpus media: ${choices} choice(s) in ${cases} cases match their descriptions: OK`);
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const root = join(SPEC_ROOT, "binding-specs");
    const directories = process.argv.length > 2
      ? process.argv.slice(2).map((path) => resolve(path))
      : readdirSync(root).filter((name) => /^openapi-\d+\.\d+$/.test(name)).sort().map((name) => join(root, name, "conformance"));
    const missing = directories.filter((path) => !existsSync(join(path, "requests.json")));
    if (!directories.length || missing.length) throw new Error(`no corpus at ${missing.join(", ") || root}`);
    process.exitCode = main(directories);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
