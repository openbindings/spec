#!/usr/bin/env node
// Checks scripts/snapshot.mjs and scripts/release.sh on the commit that is
// checked out. The release itself is rehearsed in a temporary clone.

import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
// Within a git hook these would win over the folders named here.
for (const name of execFileSync("git", ["rev-parse", "--local-env-vars"], { encoding: "utf8" }).split("\n")) delete process.env[name];
const temp = realpathSync(mkdtempSync(join(tmpdir(), "openbindings-release-")));
const git = (dir, ...args) => execFileSync("git", ["-C", dir, ...args], { encoding: "utf8" });
const run = (command, ...args) => spawnSync(command, args, { encoding: "utf8" });
const script = join(root, "scripts/snapshot.mjs");
const version = readFileSync(join(root, "openbindings.md"), "utf8").match(/^# OpenBindings Specification \(v(\d+\.\d+\.\d+)\)/m)[1];

// Every file under a folder with its content, mode and time.
function contents(folder) {
  return readdirSync(folder, { recursive: true }).sort().map((path) => {
    const stat = statSync(join(folder, path));
    return [path, stat.mode, stat.mtimeMs, stat.isFile() ? readFileSync(join(folder, path), "base64") : null];
  });
}

try {
  // Two runs are equal, hold what RELEASING.md names, and leave the repository alone.
  const before = git(root, "status", "--porcelain", "--untracked-files=all");
  const [first, second] = ["first", "second"].map((name) => {
    const result = run("node", script, version, "--revision", "HEAD", "--out", join(temp, name));
    assert.equal(result.status, 0, result.stderr);
    return result.stdout;
  });
  assert.equal(first, second);
  const files = contents(join(temp, "first"));
  assert.deepEqual(contents(join(temp, "second")), files);
  assert.equal(git(root, "status", "--porcelain", "--untracked-files=all"), before, "the repository changed");
  assert.deepEqual(readdirSync(join(temp, "first")).sort(), ["IPR.md", "LICENSE", "conformance", "editors.md", "openbindings.md", "openbindings.schema.json"]);
  assert.deepEqual(readdirSync(join(temp, "first/conformance")).sort(), ["README.md", "document", "fixture.schema.json", "manifest.json", "scenario.schema.json", "scenarios"]);
  for (const folder of ["conformance/document", "conformance/scenarios"]) {
    assert.deepEqual(readdirSync(join(temp, "first", folder)).sort(), git(root, "ls-tree", "--name-only", "HEAD", `${folder}/`).trim().split("\n").map((p) => p.slice(folder.length + 1)).sort());
  }

  // Refusals leave nothing behind.
  for (const [name, args] of Object.entries({
    "another version": ["9.9.9", "--revision", "HEAD", "--out", join(temp, "none")],
    "an unknown revision": [version, "--revision", "no-such-revision", "--out", join(temp, "none")],
    "an existing folder": [version, "--revision", "HEAD", "--out", join(temp, "first")],
  })) assert.notEqual(run("node", script, ...args).status, 0, `accepted ${name}`);
  assert(!existsSync(join(temp, "none")));
  assert.deepEqual(contents(join(temp, "first")), files);

  const clone = join(temp, "clone");
  git(temp, "clone", "--quiet", "--shared", root, clone);
  const commit = () => git(clone, "-c", "user.name=check", "-c", "user.email=check@example.com", "commit", "--quiet", "--allow-empty", "-am", "check");
  const append = (path, text) => writeFileSync(join(clone, path), readFileSync(join(clone, path), "utf8") + text);
  const readable = ["IPR.md", "LICENSE", "EDITORS.md", "conformance/README.md", "openbindings.md"];

  // Every file is the one git has for the revision named, for the newest commit
  // and an older one, whatever the working tree holds and a git hook sets.
  for (const path of readable) append(path, "\nA later commit.\n");
  commit();
  for (const path of readable) append(path, "\nNot committed.\n");
  for (const revision of ["HEAD", "HEAD~1"]) {
    const out = join(temp, revision);
    const result = spawnSync("node", [script, version, "--repository", clone, "--revision", revision, "--out", out], { encoding: "utf8", env: { ...process.env, GIT_DIR: join(temp, "no-repository"), GIT_WORK_TREE: root } });
    assert.equal(result.status, 0, result.stderr);
    assert.equal(JSON.parse(result.stdout).revision, git(clone, "rev-parse", revision).trim());
    const paths = contents(out).filter(([, , , data]) => data !== null).map(([path]) => path);
    assert.equal(paths.length, JSON.parse(result.stdout).files);
    for (const path of paths) {
      const committed = execFileSync("git", ["-C", clone, "show", `${revision}:${path === "editors.md" ? "EDITORS.md" : path}`]);
      assert(committed.equals(readFileSync(join(out, path))), `${path} differs from ${revision}`);
    }
  }
  git(clone, "reset", "--quiet", "--hard", "HEAD~1");

  // The release script: refused while the text is a draft, then cut.
  const release = join(clone, "scripts/release.sh");
  const snapshot = join(clone, "versions", version);
  rmSync(snapshot, { recursive: true, force: true });
  const manifest = () => assert.equal(run("node", join(clone, "scripts/generate-conformance-manifest.mjs")).status, 0);
  // Stops with status 1 and leaves no folder.
  const refuse = (...expected) => {
    const result = run("bash", release, version);
    assert.equal(result.status, 1, `released in spite of ${expected}`);
    for (const pattern of expected) assert.match(result.stderr, pattern);
    assert(!existsSync(snapshot), "a refused release left a folder");
    return result.stderr;
  };
  append("IPR.md", "\nThis is an unreleased text.\n[outside](CHANGELOG.md)\n");
  commit();
  const refused = refuse(/IPR\.md:\d+: draft wording/, /IPR\.md:\d+: link to CHANGELOG\.md/);
  // Stands in for the editor's release wording: drop each line the refusal names.
  const named = new Map();
  for (const [, path, line] of refused.matchAll(/^ {2}(\S+\.md):(\d+): /gm)) named.set(path, (named.get(path) ?? new Set()).add(Number(line)));
  for (const [path, lines] of named) {
    const text = readFileSync(join(clone, path), "utf8").split("\n");
    writeFileSync(join(clone, path), text.filter((_, i) => !lines.has(i + 1)).join("\n"));
  }
  manifest();
  commit();
  const ready = git(clone, "rev-parse", "HEAD").trim();

  // From here on the text could be released. Each of these alone stops it.
  const wordings = ["This is a working\ndraft of 0.2.0.", "This document is a draft.", "This is release\ncandidate 1.", "This is a working-draft.", "This text is its working draft.", "This text is not yet\nreleased."];
  const links = ['[a](CHANGELOG.md "t")', "[a](<CHANGELOG.md>)", "[a]( CHANGELOG.md )", "[a][b]\n\n[b]: CHANGELOG.md", '<a href="CHANGELOG.md">a</a>', "[a](/README.md)", "[a](EDITORS.md)"];
  for (const [path, text, reason] of [
    ...wordings.map((text) => ["IPR.md", text, "draft wording"]),
    ...links.map((text) => ["conformance/README.md", text, "link to"]),
    ["LICENSE", wordings[0], "draft wording"],
    ["EDITORS.md", wordings[1], "draft wording"],
  ]) {
    append(path, `\n${text}\n`);
    commit();
    refuse(new RegExp(`${path === "EDITORS.md" ? "editors.md" : path}:\\d+: ${reason}`));
    git(clone, "reset", "--quiet", "--hard", ready);
  }
  const schema = join(clone, "openbindings.schema.json");
  writeFileSync(schema, readFileSync(schema, "utf8").replace("{", '{ "$comment": "working draft",'));
  commit();
  refuse(/openbindings\.schema\.json:1: draft wording/);
  git(clone, "reset", "--quiet", "--hard", ready);
  append("EDITORS.md", "\nA correction.\n");
  refuse(/uncommitted changes/, /EDITORS\.md/);
  git(clone, "reset", "--quiet", "--hard", ready);
  writeFileSync(join(clone, "conformance/document/new.json"), "{}\n");
  refuse(/uncommitted changes/, /new\.json/);
  rmSync(join(clone, "conformance/document/new.json"));

  const cut = run("bash", release, version);
  assert.equal(cut.status, 0, cut.stderr);
  assert(existsSync(join(snapshot, "conformance/manifest.json")));
  const index = readFileSync(join(clone, "versions/README.md"), "utf8");
  assert(index.includes(`\`${version}/\``) && index.includes(`The latest release is **${version}**`));
  assert.notEqual(run("bash", release, version).status, 0, "cut a release twice");
  console.log(`release snapshot of ${version}: OK (${JSON.parse(first).files} files, two equal runs, equal to git for two commits, release refused as a draft and cut in a clone)`);
} finally {
  rmSync(temp, { recursive: true, force: true });
}
