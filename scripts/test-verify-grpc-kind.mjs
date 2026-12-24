#!/usr/bin/env node
// Controls for scripts/verify-grpc-kind.mjs: each fault put into a sound text or
// row must be found, and the sound ones must pass. Exits 0 when all do.
//
// Usage: node scripts/test-verify-grpc-kind.mjs

import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { contextDefect, coverageProblems, formDefect, incorporationProblems, readRules, rowProblems, ruleTable, ruleText } from "./verify-grpc-kind.mjs";

const text = (body, closing) => `## 3. One\n\n${body}\n\n## 13. Rules\n\n- §3 One: ${closing}.\n`;
const sound = text("**GRPC-D-04 [convention]** A.\n\n**GRPC-P-03 [pin]** B (GRPC-D-04).", "GRPC-D-04 convention, GRPC-P-03 pin");
const { rules, problems } = readRules(sound);
assert.deepEqual(problems, []);
assert.deepEqual([...rules.keys()], ["GRPC-D-04", "GRPC-P-03"]);

for (const [name, markdown] of [
  ["a rule defined twice", text("**GRPC-D-04 [pin]** A.\n\n**GRPC-D-04 [pin]** B.", "GRPC-D-04 pin")],
  ["an unknown label", text("**GRPC-D-04 [advice]** A.", "GRPC-D-04 advice")],
  ["a rule missing from the closing list", text("**GRPC-D-04 [pin]** A.\n\n**GRPC-P-03 [pin]** B.", "GRPC-D-04 pin")],
  ["another label in the closing list", text("**GRPC-D-04 [pin]** A.", "GRPC-D-04 limit")],
  ["a citation of no rule", text("**GRPC-D-04 [pin]** A (GRPC-P-77).", "GRPC-D-04 pin")],
]) assert.equal(readRules(markdown).problems.length, 1, name);

const location = "grpcs://api.example.com:443";
const selector = "t.v1.S/U";
for (const [name, source, binding, defect] of [
  ["location only", { location }, { selector }, undefined],
  ["x- members", { location, "x-a": 1 }, { selector, "x-a": 1 }, undefined],
  ["an IPv6 address", { location: "[::1]:50051", content: {} }, { selector: "S/U" }, undefined],
  ["no source data", undefined, { selector }, "source data"],
  ["an unknown member", { location, tls: true }, { selector }, "source data"],
  ["null content", { location, content: null }, { selector }, "content"],
  ["no location", { content: "" }, { selector }, "location"],
  ["no port", { location: "grpcs://api.example.com" }, { selector }, "location"],
  ["port 65536", { location: "api.example.com:65536" }, { selector }, "location"],
  ["a path", { location: `${location}/a` }, { selector }, "location"],
  ["no binding data", { location }, undefined, "binding data"],
  ["a shape in binding data", { location }, { selector, streaming: true }, "binding data"],
  ["a path as selector", { location }, { selector: `/${selector}` }, "selector"],
  ["a member map and an expression", { location }, { selector, input: { s: "id", n: { const: null }, m: "*" }, output: "n" }, undefined],
  ["an expression for input", { location }, { selector, input: "id" }, undefined],
  ["a slot that is a number", { location }, { selector, input: { s: 1 } }, "input"],
  ["a constant slot with another member", { location }, { selector, input: { s: { const: 1, x: 1 } } }, "input"],
  ["two rest slots", { location }, { selector, input: { s: "*", n: "*" } }, "input"],
  ["null input", { location }, { selector, input: null }, "input"],
  ["output as a map", { location }, { selector, output: { a: "b" } }, "output"],
]) assert.equal(formDefect(source, binding), defect, name);

const full = { server: { baseUrl: location }, transport: { tls: true, serverName: "a", clientCertificate: true },
  credentials: { [location]: { a: "b" } }, metadata: { a: "b", c: ["d", "e"] }, timeout: "1.5s" };
for (const [name, context, defect] of [
  ["no context", undefined, undefined],
  ["every member", full, undefined],
  ["a member without meaning", { ...full, security: 1 }, undefined],
  ["an address without a scheme", { server: { baseUrl: "a:1" } }, "server"],
  ["an empty transport", { transport: {} }, "transport"],
  ["tls that is no boolean", { transport: { tls: "no" } }, "transport"],
  ["a certificate in transport", { transport: { clientCertificate: "PEM" } }, "transport"],
  ["credentials under a key that is not read", { credentials: { authorization: 5 } }, undefined],
  ["credentials that are a list", { credentials: [] }, "credentials"],
  ["an empty metadata array", { metadata: { a: [] } }, "metadata"],
  ["a timeout of zero", { timeout: "0.0s" }, "timeout"],
]) assert.equal(contextDefect(context), defect, name);

const row = (change = () => {}) => {
  const value = {
    id: "G-001", case: "A", rules: ["GRPC-D-04"],
    obi: {
      sources: { api: { kind: "openbindings.grpc@1", data: { location } } },
      bindings: { "call.api": { source: "api", data: { selector } } },
    },
    steps: [{ input: "{}" }, { close: true }, { server: { message: "0a0141" } }, { server: { status: 0 } }],
    expected: { outcome: "success", rpc: { messages: [{ hex: "", text: "" }] }, valuesJson: ["{}"] },
  };
  change(value);
  return value;
};
const refused = { outcome: "refused", rpc: null, valuesJson: [] };
assert.deepEqual(rowProblems(row(), rules), []);
for (const [name, change] of [
  ["a rule that does not exist", (r) => r.rules.push("GRPC-P-77")],
  ["an unknown member", (r) => { r.note = ""; }],
  ["an unknown step", (r) => r.steps.push({ wait: 1 })],
  ["input that is not JSON", (r) => { r.steps[0].input = "{"; }],
  ["odd octets", (r) => { r.steps[2].server.message = "0a014"; }],
  ["an unknown outcome", (r) => { r.expected.outcome = "ok"; }],
  ["a code with success", (r) => { r.expected.code = "openbindings.grpc.status"; }],
  ["no code with unsuccessful", (r) => { r.expected.outcome = "unsuccessful"; }],
  ["a class with success", (r) => { r.expected.class = "unusable"; }],
  ["a refusal after sending", (r) => { r.expected.outcome = "refused"; }],
  ["success without a bound RPC", (r) => { r.expected.rpc = null; }],
  ["another kind", (r) => { r.obi.sources.api.kind = "example.grpc"; }],
  ["data that is not valid, and a success", (r) => { r.obi.sources.api.data.tls = true; }],
  ["context that cannot be sent, and a success", (r) => { r.context = { timeout: "0s" }; }],
  ["valid data expected not to be", (r) => { r.expected = { ...refused, class: "notValid" }; }],
]) assert.equal(rowProblems(row(change), rules).length, 1, name);

assert.deepEqual(coverageProblems(rules, [row()], new Set(["GRPC-P-03"])), []);
assert.equal(coverageProblems(rules, [row()], new Set()).length, 1, "a rule with neither");
assert.equal(coverageProblems(rules, [row()], new Set(["GRPC-D-04", "GRPC-P-03"])).length, 1, "a rule with both");
const rows = [1, 2, 3, 5].map((n) => row((r) => { r.id = `G-00${n}`; }));
assert.match(ruleTable(rules, rows), /\| GRPC-D-04 \| §3 \| convention \| G-001 to G-003, G-005 \|\n\| GRPC-P-03 \| §3 \| pin \| None \|$/);

const cited = ["047", "049", "050", "051", "052"];
const openapi = (change = (text) => text) => change(`## 8\n\n**OA31-046 [pin]** Before.\n\n${cited.map((n) => `**OA31-${n} [pin]** Rule ${n}.\n\nMore of ${n}.\n\n`).join("")}## 9\n\nAfter.\n`);
const digest = createHash("sha256").update(cited.map((n) => `**OA31-${n} [pin]** Rule ${n}.\n\nMore of ${n}.`).join("\n\n")).digest("hex");
const cites = "OA31-047 and OA31-049 to OA31-052";
assert.equal(ruleText(openapi(), "OA31-052"), "**OA31-052 [pin]** Rule 052.\n\nMore of 052.");
assert.deepEqual(incorporationProblems(cites, openapi(), digest), []);
assert.deepEqual(incorporationProblems(cites, openapi((text) => text.replace("Before", "Earlier").replace("After", "Later")), digest), [], "an edit elsewhere");
assert.equal(incorporationProblems(cites, openapi((text) => text.replace("More of 050", "Less of 050")), digest).length, 1, "an edit in a cited rule");
assert.equal(incorporationProblems(`${cites}, OA31-099`, openapi(), digest).length, 1, "a rule that does not exist");
console.log("gRPC kind verifier controls: OK");
