#!/usr/bin/env node
// Controls for scripts/verify-openapi-targets.mjs: each synthetic case must give
// exactly the stated number of problems, or be left unchecked. Exits 0 when all do.
//
// Usage: node scripts/test-verify-openapi-targets.mjs

import assert from "node:assert/strict";
import { targetProblems } from "./verify-openapi-targets.mjs";

const vector = (url, targetUri, host, extra = {}) => ({
  obi: { sources: { api: { data: { document: { servers: [{ url }], paths: { "/items": { get: {} } }, ...extra.document } } } } },
  context: extra.context ?? {},
  resources: extra.resources,
  expected: { operationRequests: [{ targetUri, headers: [["Host", host]] }] },
});
const v1 = "https://api.example.com/v1";
const other = ["https://api.example/items?q=a", "api.example"];

const controls = [
  ["Q30-090 as first written: another host", 2, vector(v1, ...other)],
  ["the declared server", 0, vector(v1, "https://api.example.com/v1/items?q=a", "api.example.com")],
  ["the server's path is missing", 1, vector(v1, "https://api.example.com/items", "api.example.com")],
  ["a path that only begins with the same letters", 1, vector(v1, "https://api.example.com/v10/items", "api.example.com")],
  ["only Host is wrong", 1, vector(v1, "https://api.example.com/v1/items", "api.example")],
  ["host case and the default port do not matter", 0, vector("https://API.example.com:443/", "https://api.example.com/items", "api.example.com")],
  ["another port does", 2, vector("https://api.example.com:8443", "https://api.example.com/items", "api.example.com")],
  ["context names a server", undefined, vector(v1, ...other, { context: { server: { baseUrl: "https://api.example" } } })],
  ["a server variable", undefined, vector("https://{host}/v1", ...other)],
  ["a relative server", undefined, vector("/v1", ...other)],
  ["two servers", undefined, vector(v1, ...other, { document: { paths: { "/items": { servers: [{ url: "https://api.example" }] } } } })],
  ["Q100: another document can declare a server", undefined, vector(v1, ...other, { resources: { "https://docs.example/part.json": { status: 200 } } })],
];
for (const [name, count, input] of controls) {
  const problems = targetProblems(input);
  assert.equal(problems?.length, count, `${name}: ${problems?.join("; ") ?? "not checked"}`);
}

console.log(`verify-openapi-targets controls: ${controls.length} cases: OK`);
