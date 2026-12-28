import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";
import {
  removeLocalWorkerFixture,
  stopLocalWorkerAfterFailure,
  stopLocalWorkerProcess,
} from "../scripts/local-worker-process";

it("stops a test-owned worker process and closes inherited pipes", async () => {
  expect(typeof stopLocalWorkerProcess).toBe("function");
  const child = spawn(process.execPath, ["-e", "process.stdout.write('ready');setInterval(()=>{},1000)"], {
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
  });
  try {
    await once(child.stdout, "data");
    await stopLocalWorkerProcess(child);
    expect(child.exitCode !== null || child.signalCode !== null).toBe(true);
  } finally {
    if (child.exitCode === null && child.signalCode === null) child.kill("SIGTERM");
  }
});

it.runIf(process.platform === "win32")("terminates the owned Windows process tree", async () => {
  const script =
    "const c=require('node:child_process').spawn(process.execPath,['-e','setInterval(()=>{},1000)'],{stdio:'ignore'});console.log(c.pid);setInterval(()=>{},1000)";
  const parent = spawn(process.execPath, ["-e", script], { stdio: ["ignore", "pipe", "pipe"], windowsHide: true });
  try {
    const [data] = await once(parent.stdout, "data");
    const pid = Number(String(data).trim());
    expect(Number.isInteger(pid) && pid > 0).toBe(true);
    await stopLocalWorkerProcess(parent);
    expect(() => process.kill(pid, 0)).toThrow();
  } finally {
    if (parent.exitCode === null && parent.signalCode === null) parent.kill("SIGTERM");
  }
});

it("cleans a test-owned fixture and is idempotent without touching a sibling", async () => {
  const parent = await mkdtemp(join(tmpdir(), "zopb-fixture-cleanup-"));
  const fixture = join(parent, "fixture");
  const sibling = join(parent, "sentinel");
  try {
    await mkdir(fixture);
    await writeFile(join(fixture, "state"), "synthetic");
    await writeFile(sibling, "keep");
    await removeLocalWorkerFixture(fixture);
    await removeLocalWorkerFixture(fixture);
    await expect(readFile(sibling, "utf8")).resolves.toBe("keep");
  } finally {
    await removeLocalWorkerFixture(parent);
  }
});

it("stops a failed-start owned worker and preserves the original diagnostic", async () => {
  const child = spawn(process.execPath, ["-e", "process.stdout.write('ready');setInterval(()=>{},1000)"], {
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
  });
  const failure = new Error("synthetic startup failure");
  try {
    await once(child.stdout, "data");
    await expect(stopLocalWorkerAfterFailure(child, failure)).rejects.toBe(failure);
    expect(child.exitCode !== null || child.signalCode !== null).toBe(true);
  } finally {
    if (child.exitCode === null && child.signalCode === null) await stopLocalWorkerProcess(child);
  }
});
