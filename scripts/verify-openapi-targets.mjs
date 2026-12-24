#!/usr/bin/env node
// Verifies the request addresses in the OpenAPI 3.0, 3.1 and 3.2 kind corpora
// (binding-specs/openapi-3.*/conformance/).
//
// A case is checked when its embedded description declares exactly one server,
// that server's URL is absolute and has no variable, context names no server,
// and the case supplies no other document, which could declare a server of its
// own. Its first expected operation request then goes to that server:
//   1. targetUri has the server's scheme, host and port, and its path starts
//      with the server's path.
//   2. The Host header names the same host.
// Later requests are not checked, since a redirect may lead anywhere.
//
// Exits 0 on success, 1 on any mismatch, 2 on usage/IO error.
//
// Usage: node scripts/verify-openapi-targets.mjs [corpus directory ...]

import { readFileSync, readdirSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "binding-specs");

function servers(node) {
  if (!node || typeof node !== "object") return [];
  const own = !Array.isArray(node) && Array.isArray(node.servers) ? node.servers.map((server) => server?.url) : [];
  return own.concat(...Object.values(node).map(servers));
}

// Undefined when the case is not one this script checks, otherwise its problems.
export function targetProblems(vector) {
  const request = vector.expected?.operationRequests?.[0];
  const sources = Object.values(vector.obi.sources);
  const document = sources[0]?.data?.document;
  if (!request || sources.length !== 1 || typeof document !== "object") return undefined;
  if (vector.context?.server || Object.keys(vector.resources ?? {}).length) return undefined;
  const [url, ...others] = servers(document);
  if (others.length || typeof url !== "string" || url.includes("{") || !URL.canParse(url)) return undefined;
  const server = new URL(url);
  const target = new URL(request.targetUri);
  const problems = [];
  const path = server.pathname.replace(/\/$/, "");
  if (target.origin !== server.origin || !target.pathname.startsWith(`${path}/`)) {
    problems.push(`expects ${request.targetUri}, but declares the server ${url}`);
  }
  const host = request.headers.find(([name]) => name.toLowerCase() === "host")?.[1];
  if (host !== server.host) problems.push(`expects Host ${host}, but declares the server ${url}`);
  return problems;
}

function main(directories) {
  const errors = [];
  let checked = 0;
  for (const directory of directories) {
    for (const file of ["requests.json", "responses.json"]) {
      for (const vector of JSON.parse(readFileSync(join(directory, file), "utf8"))) {
        const problems = targetProblems(vector);
        checked += problems !== undefined;
        for (const problem of problems ?? []) errors.push(`${basename(dirname(directory))} ${vector.id}: ${problem}`);
      }
    }
  }
  if (errors.length) {
    console.error(`${errors.length} address(es) do not match the declared server:`);
    for (const error of errors) console.error(`  - ${error}`);
    return 1;
  }
  console.log(`OpenAPI corpus targets: ${checked} cases match their declared server: OK`);
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const directories = process.argv.length > 2
      ? process.argv.slice(2).map((path) => resolve(path))
      : readdirSync(ROOT).filter((name) => /^openapi-3\.\d+$/.test(name)).sort().map((name) => join(ROOT, name, "conformance"));
    if (!directories.length) throw new Error(`no corpus at ${ROOT}`);
    process.exitCode = main(directories);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
