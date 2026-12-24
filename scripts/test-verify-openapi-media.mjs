#!/usr/bin/env node
// Controls for scripts/verify-openapi-media.mjs: each synthetic case must give
// exactly the stated number of problems. Exits 0 when all do.
//
// Usage: node scripts/test-verify-openapi-media.mjs

import assert from "node:assert/strict";
import { mediaProblems, parseMedia, requestKeyMatches, responseKeyMatches } from "./verify-openapi-media.mjs";

const types = (...keys) => ({ content: Object.fromEntries(keys.map((key) => [key, {}])) });
const vector = (operation, data, expected = { outcome: "success" }, extra = {}) => ({
  obi: {
    sources: { api: { data: { document: { paths: { "/items": { post: operation } }, ...extra.document } } } },
    bindings: { "call.api": { source: "api", data: { path: "/items", method: "post", ...data } } },
  },
  resources: extra.resources,
  expected,
});
const refused = { operationRequests: [], terminal: { outcome: "refused", refusal: "unusable" } };
const sent = (...headers) => ({ operationRequests: [{ headers }] });
const jsonl = { responseMedia: "application/jsonl" };
const body = (...keys) => ({ requestBody: types(...keys) });
const answers = (responses) => ({ responses });
const hex = (value) => Buffer.from(JSON.stringify(value)).toString("hex");

const swagger = (operation, data, root, expected) => vector(operation, data, expected, { document: { swagger: "2.0", ...root } });

const controls = [
  ["S154 as first written: another type is declared", 1, vector(answers({ 200: types("application/x-ndjson") }), jsonl)],
  ["S32-076 as first written: nothing is declared", 1, vector({}, jsonl)],
  ["the declared type matches", 0, vector(answers({ 200: types("application/jsonl") }), jsonl)],
  ["the refusal is what the case expects", 0, vector({}, jsonl, refused)],
  ["binding data that is not valid is refused before it is matched", 0, vector(answers({ 200: types("application/json") }),
    { responseMedia: "application/*" }, { terminal: { outcome: "refused", refusal: "notValid" } })],
  ["another refusal does not excuse the case", 1, vector({}, jsonl, { terminal: { outcome: "refused", refusal: "cannotBeSent" } })],
  ["an error response does not count", 1, vector(answers({ 200: {}, 404: types("application/jsonl") }), jsonl)],
  ["default covers an undeclared 2xx", 0, vector(answers({ 200: {}, default: types("application/jsonl") }), jsonl)],
  ["default covers no 2xx beside 2XX", 1, vector(answers({ "2XX": {}, default: types("application/jsonl") }), jsonl)],
  ["a reference within the document", 0, vector(answers({ 200: { $ref: "#/components/responses/ok" } }), jsonl, undefined,
    { document: { components: { responses: { ok: types("application/jsonl") } } } })],
  ["a reference to a supplied resource", 0, vector(answers({ 200: { $ref: "https://docs.example/r.json#/ok" } }), jsonl, undefined,
    { resources: { "https://docs.example/r.json": { status: 200, bodyHex: hex({ ok: types("application/jsonl") }) } } })],
  ["media matches no request type", 1, vector(body("application/json"), { media: "text/plain" }, sent(["Content-Type", "text/plain"]))],
  ["media matches a request range", 0, vector(body("text/*"), { media: "text/plain" }, sent(["Content-Type", "text/plain"]))],
  ["media supplies the type of a sole malformed key", 0, vector(body("json"), { media: "application/json" }, sent(["Content-Type", "application/json"]))],
  ["OpenAPI 2.0: the operation's consumes replaces the document's", 1, swagger({ consumes: ["application/xml"] }, { media: "application/json" },
    { consumes: ["application/json"] }, sent(["Content-Type", "application/json"]))],
  ["OpenAPI 2.0: the document's consumes applies to an operation without one", 0, swagger({}, { media: "application/json" },
    { consumes: ["application/*"] }, sent(["Content-Type", "application/json"]))],
  ["OpenAPI 2.0: media supplies the type when consumes is empty", 0, swagger({ consumes: [] }, { media: "text/plain" },
    { consumes: ["application/json"] }, sent(["Content-Type", "text/plain"]))],
  ["OpenAPI 2.0: responseMedia matches produces", 0, swagger({ produces: ["application/jsonl"] }, jsonl)],
  ["OpenAPI 2.0: an empty produces declares nothing for responseMedia", 1, swagger({ produces: [] }, jsonl, { produces: ["application/jsonl"] })],
  ["media is not used when no content is sent", 0, vector(body("application/json"), { media: "text/plain" }, sent(["Host", "api.example"]))],
];
for (const [name, count, input] of controls) {
  assert.equal(mediaProblems(input).length, count, `${name}: ${mediaProblems(input).join("; ")}`);
}

assert.equal(parseMedia("json"), undefined);
assert.equal(parseMedia("text/plain\r\n"), undefined);
assert.ok(requestKeyMatches("application/*+json", "application/problem+json"));
assert.ok(!requestKeyMatches("application/*+json", "application/json"));
assert.ok(requestKeyMatches('text/plain; charset="UTF-8"', "Text/Plain;charset=utf-8"));
// A request type carries the key's parameters. A response type may leave them out.
assert.ok(!requestKeyMatches("text/plain; charset=utf-8", "text/plain"));
assert.ok(responseKeyMatches("text/plain; charset=utf-8", "text/plain"));
assert.ok(!responseKeyMatches("text/plain; charset=utf-8", "text/plain; charset=us-ascii"));

console.log(`verify-openapi-media controls: ${controls.length} cases: OK`);
