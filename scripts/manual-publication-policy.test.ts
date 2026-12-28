import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { parseDocument } from "yaml";

function workflow(name: string) {
  return parseDocument(readFileSync(resolve(import.meta.dirname, "../.github/workflows", name), "utf8"));
}

describe("manual publication policy", () => {
  it("does not allow a main push to deploy production", () => {
    const ci = workflow("ci.yml");
    expect(ci.getIn(["on", "workflow_dispatch", "inputs", "deploy_production", "default"])).toBe(false);
    expect(ci.getIn(["jobs", "deploy-production", "if"])).toBe(
      "github.event_name == 'workflow_dispatch' && inputs.deploy_production == true && github.ref == 'refs/heads/main'",
    );
  });

  it("uses hosted runners for non-main refs and pull requests", () => {
    const runner = workflow("ci.yml").getIn(["jobs", "detect", "env", "CI_RUNNER"]);
    expect(runner).toContain("github.ref == 'refs/heads/main'");
    expect(runner).toContain("github.event_name != 'pull_request'");
  });

  it("requires explicit dispatch for deployment and desktop release", () => {
    for (const name of [
      "cloudflare-preview.yml",
      "mobile-updates-deploy.yml",
      "publish-android-apk.yml",
      "release.yml",
    ]) {
      const doc = workflow(name);
      expect(doc.hasIn(["on", "workflow_dispatch"])).toBe(true);
      expect(doc.hasIn(["on", "push"])).toBe(false);
      expect(doc.hasIn(["on", "workflow_run"])).toBe(false);
    }
    const desktop = workflow("release.yml");
    expect(desktop.getIn(["on", "workflow_dispatch", "inputs", "mode", "default"])).toBe("dry-run");
    for (const job of ["publish", "docker-publish", "hosted-release", "discord-announce"]) {
      const condition = desktop.getIn(["jobs", job, "if"]);
      expect(condition).toContain("github.event_name == 'workflow_dispatch'");
      expect(condition).toContain("inputs.mode == 'publish'");
      expect(condition).toContain("github.ref_type == 'tag'");
    }
  });

  it("does not publish extension or runtime artifacts from a push", () => {
    const extension = workflow("release-extension.yml");
    expect(extension.getIn(["jobs", "publish", "if"])).toBe(
      "github.ref_type == 'tag' && github.event_name == 'workflow_dispatch' && inputs.publish == true",
    );
    const runtime = workflow("remote-desktop-runtime.yml");
    expect(runtime.getIn(["on", "workflow_dispatch", "inputs", "publish", "default"])).toBe(false);
    expect(runtime.getIn(["jobs", "publish", "if"])).toContain(
      "github.event_name == 'workflow_dispatch' && inputs.publish == true",
    );
  });

  it("only runs a read-only human-review preflight on a hosted runner", () => {
    const review = workflow("norbiai-review.yml");
    expect(review.hasIn(["on", "pull_request"])).toBe(false);
    expect(review.hasIn(["on", "issue_comment"])).toBe(false);
    expect(review.hasIn(["on", "workflow_dispatch"])).toBe(true);
    expect(review.getIn(["jobs", "preflight", "runs-on"])).toBe("ubuntu-latest");
    expect(review.getIn(["permissions", "contents"])).toBe("read");
    expect(review.getIn(["permissions", "pull-requests"])).toBe("read");
    expect(review.hasIn(["permissions", "statuses"])).toBe(false);
  });

  it("keeps the Zopb desktop identity and uses the verified Zopb release repository", () => {
    const builder = parseDocument(readFileSync(resolve(import.meta.dirname, "../electron-builder.yml"), "utf8"));
    expect(builder.get("appId")).toBe("app.zopb.desktop");
    expect(builder.get("productName")).toBe("Zopb");
    expect(builder.getIn(["publish", "owner"])).toBe("cvsz");
    expect(builder.getIn(["publish", "repo"])).toBe("zopb");
  });
});
