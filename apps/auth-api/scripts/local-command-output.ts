import { spawn } from "node:child_process";

/** Keep stderr separate from machine-readable stdout, and collect both until close. */
export async function runLocalCommand(
  command: string,
  args: readonly string[],
  cwd: string,
  env: NodeJS.ProcessEnv = process.env,
): Promise<{ stdout: string; stderr: string }> {
  const child = spawn(command, args, { cwd, env, stdio: ["ignore", "pipe", "pipe"] });
  let stdout = "";
  let stderr = "";
  child.stdout.setEncoding("utf8").on("data", (chunk: string) => {
    stdout += chunk;
  });
  child.stderr.setEncoding("utf8").on("data", (chunk: string) => {
    stderr += chunk;
  });
  const result = await new Promise<{ code: number | null; signal: NodeJS.Signals | null }>((resolve, reject) => {
    child.once("error", reject);
    child.once("close", (code, signal) => resolve({ code, signal }));
  });
  if (result.code !== 0) {
    throw new Error(
      `${command} failed (exit ${result.code ?? "none"}, signal ${result.signal ?? "none"}):\nstdout:\n${stdout.slice(-2_000)}\nstderr:\n${stderr.slice(-2_000)}`,
    );
  }
  return { stdout, stderr };
}

/** Wrangler --json is an exact machine-readable stream, not mixed log output. */
export function decodeD1JsonStdout<T>(stdout: string, decode: (text: string) => T): T {
  try {
    return decode(stdout.trim());
  } catch (error) {
    throw new Error(`Wrangler D1 --json stdout failed schema decoding (${Buffer.byteLength(stdout, "utf8")} bytes).`, {
      cause: error,
    });
  }
}
