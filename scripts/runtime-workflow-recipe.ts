import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { isMap, isSeq, parseDocument } from "yaml";

const legacyWorkflowBlob = "6b054673f582fabe7da4479e15c9e42488b1773f";
const guardName = "Require a recipe version bump for build process changes";
const replacementGuardRun =
  'set -euo pipefail\nchanged="$(git diff --name-only "$BASE_SHA" "$GITHUB_SHA")"\nrecipe_changed=false\nif printf \'%s\\n\' "$changed" | grep -Eq \'^(scripts/build-remote-desktop-runtime\\.ts|scripts/create-remote-desktop-release-manifest\\.ts|scripts/mac-runtime-dylibs\\.ts|scripts/native-runtime-lock\\.ts|scripts/package-remote-desktop-runtime\\.ts|scripts/remote-desktop-runtime-release\\.ts)$\'; then\n  recipe_changed=true\nfi\nif printf \'%s\\n\' "$changed" | grep -Fxq \'scripts/runtime-workflow-recipe.ts\' && git cat-file -e "$BASE_SHA:scripts/runtime-workflow-recipe.ts" 2>/dev/null; then\n  recipe_changed=true\nfi\nif printf \'%s\\n\' "$changed" | grep -Fxq \'.github/workflows/remote-desktop-runtime.yml\'; then\n  git show "$BASE_SHA:.github/workflows/remote-desktop-runtime.yml" > "$RUNNER_TEMP/base-runtime-workflow.yml"\n  workflow_changed="$(bun scripts/runtime-workflow-recipe.ts "$RUNNER_TEMP/base-runtime-workflow.yml" .github/workflows/remote-desktop-runtime.yml)"\n  case "$workflow_changed" in\n    true) recipe_changed=true ;;\n    false) ;;\n    *) exit 1 ;;\n  esac\nfi\nif [[ "$recipe_changed" == "true" ]]; then\n  current="$(jq -r \'.remoteDesktop.recipeVersion\' native-runtime.lock.json)"\n  base="$(git show "$BASE_SHA:native-runtime.lock.json" 2>/dev/null | jq -r \'.remoteDesktop.recipeVersion // 0\' || echo 0)"\n  if (( current <= base )); then\n    echo "Increase remoteDesktop.recipeVersion for a runtime build process change." >&2\n    exit 1\n  fi\nfi\n';

function parseWorkflow(source: string) {
  const doc = parseDocument(source, { uniqueKeys: true });
  if (doc.errors.length > 0 || !isMap(doc.contents)) throw new Error("Invalid runtime workflow.");
  return doc;
}

function blobHash(source: string): string {
  return createHash("sha1")
    .update(`blob ${Buffer.byteLength(source)}\0`)
    .update(source)
    .digest("hex");
}

function policyFields(doc: ReturnType<typeof parseWorkflow>): void {
  doc.deleteIn(["on", "workflow_dispatch", "inputs", "publish"]);
  doc.deleteIn(["on", "workflow_dispatch", "inputs", "expected_sha"]);
  doc.deleteIn(["jobs", "publish", "if"]);
  doc.deleteIn(["jobs", "publish", "environment"]);
}

export function runtimeBuildRecipeChanged(before: string, after: string): boolean {
  const previous = parseWorkflow(before);
  const current = parseWorkflow(after);
  if (blobHash(before) === legacyWorkflowBlob) {
    const oldSteps = previous.getIn(["jobs", "prepare", "steps"], true);
    const newSteps = current.getIn(["jobs", "prepare", "steps"], true);
    if (!isSeq(oldSteps) || !isSeq(newSteps)) return true;
    const oldIndex = oldSteps.items.findIndex((step) => isMap(step) && step.get("name") === guardName);
    const newIndex = newSteps.items.findIndex((step) => isMap(step) && step.get("name") === guardName);
    if (oldIndex < 0 || oldIndex !== newIndex) return true;
    const replacement = {
      name: guardName,
      if: "github.event_name == 'pull_request'",
      shell: "bash",
      env: { BASE_SHA: "$" + "{{ github.event.pull_request.base.sha }}" },
      run: replacementGuardRun,
    };
    const newGuard = newSteps.items[newIndex];
    if (!isMap(newGuard) || !isDeepStrictEqual(newGuard.toJSON(), replacement)) return true;
    oldSteps.items[oldIndex] = previous.createNode(replacement);
  }
  policyFields(previous);
  policyFields(current);
  return !isDeepStrictEqual(previous.toJS({ maxAliasCount: 0 }), current.toJS({ maxAliasCount: 0 }));
}

if (import.meta.main) {
  const [before, after] = process.argv.slice(2);
  if (!before || !after) throw new Error("Pass the old and new runtime workflow paths.");
  process.stdout.write(`${runtimeBuildRecipeChanged(readFileSync(before, "utf8"), readFileSync(after, "utf8"))}\n`);
}
