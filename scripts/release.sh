#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

usage() {
  cat <<'EOF'
Usage:
  scripts/release.sh <version>

Example:
  scripts/release.sh 0.1.1

What it does:
  - Writes versions/<version>/ from the commit that is checked out, with
    scripts/snapshot.mjs. Commit the release wording first: it stops while
    a file of the snapshot has uncommitted changes.
  - Refuses a text that still carries draft wording or links to files the
    snapshot does not hold, and names each line.
  - Appends the version to versions/README.md (if not already present)
    and updates its "The latest release is ..." line

To see a snapshot without cutting one, run scripts/snapshot.mjs instead: it
writes to a folder of your choice and leaves the repository alone.

What it does NOT snapshot:
  - binding-specs/ — binding specifications revise on their own cadence,
    identified per family by integer revision (e.g. openbindings.usage@1),
    independent of the OpenBindings specification's semver. Their immutable publication bundles
    already live under binding-specs/releases/ and are verified separately.
  - conformance/binding-specs/, conformance/operation-graph/ — binding-specification
    corpora, keyed to binding-specification identifiers, not to the OpenBindings rule
    identifiers
  - scripts/ — repo-wide tooling, not part of any specific release

What it does NOT do:
  - It does not commit, tag, or push anything.
  - It does not regenerate conformance/manifest.json or run verify-corpus.mjs.
    Run both before invoking this script, and the generator once more after
    it, since the working manifest lists the released versions.
  - It does not publish a binding-specification revision. Use
    scripts/publish-binding-specifications.mjs for that independent lifecycle.
EOF
}

if [[ "${1:-}" == "" || "${1:-}" == "-h" || "${1:-}" == "--help" ]]; then
  usage
  exit 0
fi

version="$1"

if [[ ! "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "error: version must look like X.Y.Z (got: $version)" >&2
  exit 2
fi

dest_dir="$repo_root/versions/$version"
node "$repo_root/scripts/snapshot.mjs" "$version" --revision HEAD --out "$dest_dir" --release --committed

versions_readme="$repo_root/versions/README.md"
if [[ -f "$versions_readme" ]]; then
  if ! grep -q "\`$version/\`" "$versions_readme"; then
    {
      echo ""
      echo "- \`$version/\`"
      echo "  - Spec: \`$version/openbindings.md\`"
      echo "  - Schema: \`$version/openbindings.schema.json\`"
      echo "  - Editors: \`$version/editors.md\`"
      echo "  - License/IPR: \`$version/LICENSE\`, \`$version/IPR.md\`"
      echo "  - Conformance: \`$version/conformance/\`"
    } >>"$versions_readme"
  fi
  tmp="$(mktemp)"
  sed "s/The latest release is \*\*[0-9][0-9.]*\*\*/The latest release is **$version**/" "$versions_readme" >"$tmp"
  mv "$tmp" "$versions_readme"
fi

cat <<EOF
Created versions/$version/

Next steps:
  - Review the diff, including the versions/README.md prose: the
    working-draft sentence still names the version just released and
    must move to the next draft
  - Retitle the CHANGELOG section: "## $version (working draft)" ->
    "## $version — YYYY-MM-DD" (dated to the tag)
  - Commit, then tag (annotated) in the same sitting: git tag -a v$version
EOF
