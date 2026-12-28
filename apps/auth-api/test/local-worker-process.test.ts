import { spawn } from "node:child_process";
import { once } from "node:events";
import { expect, it } from "vitest";
import { stopLocalWorkerProcess } from "../scripts/local-worker-process";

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
