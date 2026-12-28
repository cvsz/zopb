import { type ChildProcess, execFile } from "node:child_process";
import { once } from "node:events";
import { rm } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

export async function stopLocalWorkerProcess(child: ChildProcess): Promise<void> {
  if (child.exitCode !== null || child.signalCode !== null) return;
  if (child.pid === undefined) throw new Error("The local worker did not start.");
  const closed = once(child, "close");
  // Attach rejection handling before awaiting taskkill to avoid an unhandled error event.
  void closed.catch(() => undefined);
  if (process.platform === "win32") {
    try {
      await execFileAsync(
        join(process.env.SystemRoot ?? "C:\\Windows", "System32", "taskkill.exe"),
        ["/PID", String(child.pid), "/T", "/F"],
        { windowsHide: true, timeout: 15_000 },
      );
    } catch (error) {
      if (child.exitCode === null && child.signalCode === null) throw error;
    }
  } else {
    child.kill("SIGTERM");
  }
  let timeout: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      closed,
      new Promise<never>((_, reject) => {
        timeout = setTimeout(() => reject(new Error("Timed out waiting for the local worker to close.")), 15_000);
      }),
    ]);
  } finally {
    clearTimeout(timeout);
  }
}

/** Only call on the test-owned fixture directory (or its cache subdirectory). */
export async function removeLocalWorkerFixture(path: string): Promise<void> {
  // Retry globally, not inside recursive rm (nested retries can multiply delays).
  const retryable = new Set(["EBUSY", "EPERM", "ENOTEMPTY", "EMFILE", "ENFILE"]);
  for (let attempt = 0; ; attempt++) {
    try {
      await rm(path, { recursive: true, force: true, maxRetries: 0 });
      return;
    } catch (error) {
      if (attempt === 8 || !(error instanceof Error) || !("code" in error) || !retryable.has(String(error.code))) {
        throw error;
      }
      await new Promise((done) => setTimeout(done, 250 * (attempt + 1)));
    }
  }
}

export function describeLocalWorkerError(error: unknown): string {
  return error instanceof Error ? `${error.name}: ${error.message}\n${error.stack ?? ""}` : `thrown: ${String(error)}`;
}

export async function stopLocalWorkerAfterFailure(child: ChildProcess, failure: unknown): Promise<never> {
  try {
    await stopLocalWorkerProcess(child);
  } catch (cleanupError) {
    throw new Error(
      `${describeLocalWorkerError(failure)}\nLocal worker startup cleanup also failed: ${describeLocalWorkerError(cleanupError)}`,
      { cause: failure },
    );
  }
  throw failure;
}
