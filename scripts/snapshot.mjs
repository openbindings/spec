#!/usr/bin/env node
// Writes the release snapshot of the OpenBindings specification for one
// revision into a new folder. It reads committed files only, never the
// working tree, and changes nothing in the repository: no versions/ entry,
// commit or tag. Every file is byte for byte the one of the revision, with
// fixed modes and times, so two runs for one revision are equal.
//
// Usage:
//   node scripts/snapshot.mjs VERSION --revision REVISION --out FOLDER
//        [--repository FOLDER] [--release] [--committed]
//
//   --out         a folder that does not exist yet
//   --repository  the checkout to read; by default the one holding this script
//   --release     refuse a text that is not ready to be released: draft
//                 wording, or a link to a file the snapshot does not hold.
//                 Without it these are listed on stderr.
//   --committed   refuse while a file of the snapshot has uncommitted changes
//                 in the checkout, which the snapshot would leave out
//
// Prints one line of JSON: version, revision, number of files, and the
// SHA-256 of the sorted "<sha256>  <path>" lines of all files.
// Exits 1 when the text is refused, 2 on a usage or IO error.

import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readdirSync, renameSync, rmSync, utimesSync, writeFileSync } from "node:fs";
import { dirname, join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

// Repository path -> snapshot path. RELEASING.md, "What gets snapshotted".
const FILES = {
  "openbindings.md": "openbindings.md",
  "openbindings.schema.json": "openbindings.schema.json",
  "EDITORS.md": "editors.md",
  "LICENSE": "LICENSE",
  "IPR.md": "IPR.md",
  "conformance/README.md": "conformance/README.md",
  "conformance/manifest.json": "conformance/manifest.json",
  "conformance/fixture.schema.json": "conformance/fixture.schema.json",
  "conformance/scenario.schema.json": "conformance/scenario.schema.json",
};
const FOLDERS = ["conformance/document", "conformance/scenarios"];
// Wording that only a draft carries. A guard, not a replacement for reading.
// Every "draft" counts except the known names and phrases below, so a new one
// in the text needs a decision here. A space stands for any gap between words.
const spaced = (source) => new RegExp(source.replaceAll(" ", "[\\s>*_-]+"), "gi");
const DRAFT = spaced("draft|unreleased|release candidate|not yet( been)? released|final \\d+\\.\\d+ release|before the \\d+\\.\\d+ release");
const KNOWN = [
  // Editions of JSON Schema
  "json-schema\\.org/draft/20\\d\\d-\\d\\d\\b",
  "\\(Draft 2020-12\\)",
  "\\bdraft-07\\b",
  "\\bdraft-bhutton-json-schema-(validation-)?01\\b",
  // What §8.1 and §14 of the specification say about drafts in general
  "Until a line's first release, its working draft",
  "potentially incompatible draft outside its line",
  "means what that draft's text says",
  "candidate kind definitions this project is drafting",
  // The corpus: a folder of the repository, and the manifest of a released text
  "`draft-checks/`",
  '"workingDraft": false',
].map(spaced);

function fail(message, code = 2) {
  console.error(`snapshot: ${message}`);
  process.exit(code);
}

const sha256 = (data) => createHash("sha256").update(data).digest("hex");

// Every committed file of the snapshot as {path, data}, sorted by path.
function read(git, commit) {
  const listing = git("ls-tree", "-r", "-z", commit, "--", ...Object.keys(FILES), ...FOLDERS).toString("utf8");
  const files = listing.split("\0").filter(Boolean).map((line) => {
    const [, mode, type, blob, source] = line.match(/^(\d+) (\w+) ([0-9a-f]+)\t(.*)$/s);
    if (type !== "blob" || !mode.startsWith("100")) fail(`${source} is not a regular file`);
    return { path: FILES[source] ?? source, data: git("cat-file", "blob", blob) };
  });
  const paths = new Set(files.map((f) => f.path));
  for (const path of Object.values(FILES)) if (!paths.has(path)) fail(`${commit} has no ${path}`);
  return files.sort((a, b) => (a.path < b.path ? -1 : 1));
}

// Errors in any snapshot: parts that name different versions or files.
function inconsistencies(version, files) {
  const text = (path) => files.find((f) => f.path === path).data.toString("utf8");
  const problems = [];
  const heading = text("openbindings.md").match(/^# OpenBindings Specification \(v([^)]+)\)/m)?.[1];
  if (heading !== version) problems.push(`openbindings.md is the text of ${heading}`);
  const id = JSON.parse(text("openbindings.schema.json")).$id;
  if (id !== `https://openbindings.com/schema/openbindings-${version}.json`) problems.push(`openbindings.schema.json has the $id ${id}`);
  const manifest = JSON.parse(text("conformance/manifest.json"));
  if (manifest.specVersion !== version) problems.push(`conformance/manifest.json is for ${manifest.specVersion}`);
  const listed = [...manifest.files, ...manifest.scenarioFiles].map((f) => `conformance/${f.path}`).sort().join("\n");
  const held = files.map((f) => f.path).filter((p) => FOLDERS.some((d) => p.startsWith(`${d}/`))).join("\n");
  if (listed !== held) problems.push("conformance/manifest.json does not list exactly the files of the corpus");
  return problems;
}

// Targets of the links in a Markdown text: [a](target "title"), [a](<target>),
// [a]: target, and href or src in HTML. Not read: a target that holds a blank
// or a parenthesis, an unquoted HTML attribute, and a path that is not a link.
// Whether a linked heading exists is not checked.
const LINKS = [/\]\(\s*<?([^)\s>]+)/g, /^[ >]*\[(?!\^)[^\]]+\]:\s*<?([^\s>]+)/gm, /\b(?:href|src)\s*=\s*["']\s*([^"'\s]+)/gi];

// What a draft may carry and a release may not, as "path:line: reason".
function unreleasable(files) {
  const paths = new Set(files.map((f) => f.path));
  const holds = (path) => paths.has(path) || [...paths].some((p) => p.startsWith(`${path.replace(/\/$/, "")}/`));
  const problems = [];
  for (const { path, data } of files) {
    const text = data.toString("utf8");
    const report = (index, reason) => problems.push([path, text.slice(0, index).split("\n").length, reason]);
    // Known names are blanked out in place, so that every position keeps its line.
    const rest = KNOWN.reduce((t, known) => t.replace(known, (name) => name.replace(/[^\n]/g, "\0")), text);
    for (const match of rest.matchAll(DRAFT)) report(match.index, `draft wording, "${text.slice(Math.max(0, match.index - 25), match.index + 25).replace(/\s+/g, " ").trim()}"`);
    if (!path.endsWith(".md")) continue;
    for (const match of LINKS.flatMap((form) => [...text.matchAll(form)])) {
      const [, target] = match;
      if (/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(target)) continue;
      const inside = !target.startsWith("/") && holds(posix.join(posix.dirname(path), target.split("#")[0]));
      if (!inside) report(match.index, `link to ${target}, which the snapshot does not hold`);
    }
  }
  const order = ([a, i], [b, j]) => (a === b ? i - j : a < b ? -1 : 1);
  return problems.sort(order).map(([path, line, reason]) => `${path}:${line}: ${reason}`);
}

// Files first, then folders from the inside out, since writing changes a folder's time.
function fixAttributes(path, folder, time) {
  if (folder) for (const entry of readdirSync(path, { withFileTypes: true })) fixAttributes(join(path, entry.name), entry.isDirectory(), time);
  chmodSync(path, folder ? 0o755 : 0o644);
  utimesSync(path, time, time);
}

function write(files, out, time) {
  mkdirSync(dirname(out), { recursive: true });
  const partial = mkdtempSync(join(dirname(out), ".snapshot-"));
  try {
    const root = join(partial, "content");
    for (const { path, data } of files) {
      mkdirSync(dirname(join(root, path)), { recursive: true });
      writeFileSync(join(root, path), data);
    }
    fixAttributes(root, true, time);
    renameSync(root, out);
  } finally {
    rmSync(partial, { recursive: true, force: true });
  }
}

function options() {
  try {
    const { values, positionals } = parseArgs({
      allowPositionals: true,
      options: { revision: { type: "string" }, out: { type: "string" }, repository: { type: "string" }, release: { type: "boolean" }, committed: { type: "boolean" } },
    });
    if (positionals.length !== 1 || !values.revision || !values.out) throw new Error("expected VERSION, --revision and --out");
    if (!/^\d+\.\d+\.\d+$/.test(positionals[0])) throw new Error(`VERSION must look like X.Y.Z, got ${positionals[0]}`);
    return { version: positionals[0], ...values };
  } catch (error) {
    return fail(error.message);
  }
}

const { version, revision, release, committed, ...given } = options();
const repository = resolve(given.repository ?? join(dirname(fileURLToPath(import.meta.url)), ".."));
const out = resolve(given.out);
if (existsSync(out)) fail(`${out} already exists`);
// A git hook sets variables such as GIT_DIR, which would win over the folder.
for (const name of execFileSync("git", ["rev-parse", "--local-env-vars"], { encoding: "utf8" }).split("\n")) delete process.env[name];
const git = (...args) => execFileSync("git", ["-C", repository, ...args], { maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "inherit"] });

try {
  const commit = git("rev-parse", "--verify", "--end-of-options", `${revision}^{commit}`).toString().trim();
  const changed = committed ? git("status", "--porcelain", "--untracked-files=all", "--", ...Object.keys(FILES), ...FOLDERS).toString().trimEnd() : "";
  if (changed) fail(`uncommitted changes would be left out:\n${changed}`, 1);
  const files = read(git, commit);
  const wrong = inconsistencies(version, files);
  if (wrong.length) fail(`not a snapshot of ${version}:\n  ${wrong.join("\n  ")}`, 1);
  const problems = unreleasable(files);
  if (problems.length && release) fail(`${commit} is not ready to be released:\n  ${problems.join("\n  ")}`, 1);
  if (problems.length) console.error(`snapshot: a draft, not a release:\n  ${problems.join("\n  ")}`);
  write(files, out, Number(git("show", "-s", "--format=%ct", commit).toString()));
  const digest = sha256(files.map((f) => `${sha256(f.data)}  ${f.path}\n`).join(""));
  console.log(JSON.stringify({ version, revision: commit, files: files.length, sha256: digest }));
} catch (error) {
  fail(error.message);
}
