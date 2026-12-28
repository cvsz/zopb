import { describe, expect, it } from "vitest";
import { runtimeBuildRecipeChanged } from "./runtime-workflow-recipe";

const base = `on:
  workflow_dispatch:
    inputs:
      verify_only: { type: boolean, default: false }
jobs:
  prepare:
    steps:
      - name: Require a recipe version bump for build process changes
        run: check-version
      - name: Set up builder
        run: bun install --frozen-lockfile
  build:
    steps:
      - run: build-runtime
  publish:
    if: github.event_name != 'pull_request'
    steps:
      - run: publish-runtime
`;

describe("native runtime recipe change gate", () => {
  it("permits publication-only manual controls without a new artifact identity", () => {
    const changed = base
      .replace("      verify_only:", "      publish: { type: boolean, default: false }\n      verify_only:")
      .replace(
        "if: github.event_name != 'pull_request'",
        "if: github.event_name == 'workflow_dispatch' && inputs.publish == true",
      )
      .replace("    if: github.event_name", "    environment: runtime-release\n    if: github.event_name");
    expect(runtimeBuildRecipeChanged(base, changed)).toBe(false);
  });

  it("requires a recipe bump for changes to actual builder steps or published artifact content", () => {
    expect(runtimeBuildRecipeChanged(base, base.replace("run: build-runtime", "run: other-builder"))).toBe(true);
    expect(runtimeBuildRecipeChanged(base, base.replace("run: check-version", "run: check-version-and-policy"))).toBe(
      true,
    );
    expect(runtimeBuildRecipeChanged(base, base.replace("run: publish-runtime", "run: different-artifact"))).toBe(true);
    expect(runtimeBuildRecipeChanged(base, base.replace("bun install --frozen-lockfile", "bun install"))).toBe(true);
  });

  it("fails closed for malformed input", () => {
    expect(() => runtimeBuildRecipeChanged(base, "jobs: [")).toThrow();
  });
});
