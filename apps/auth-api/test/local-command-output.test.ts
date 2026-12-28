import { Schema } from "effect";
import { describe, expect, it } from "vitest";
import { decodeD1JsonStdout, runLocalCommand } from "../scripts/local-command-output";

const decode = Schema.decodeUnknownSync(
  Schema.fromJsonString(
    Schema.Array(Schema.Struct({ results: Schema.Array(Schema.Record(Schema.String, Schema.Json)) })),
  ),
);

describe("local D1 command output", () => {
  it("collects complete UTF-8 stdout and does not mix stderr brackets into JSON", async () => {
    const payload = JSON.stringify([{ results: [{ result: "ไทย" }] }]);
    const script =
      "process.stderr.write('[warning] on stderr');process.stdout.write(process.argv[1]);setTimeout(()=>process.stdout.write(process.argv[2]),20)";
    const cut = payload.indexOf("ไทย");
    const result = await runLocalCommand(
      process.execPath,
      ["-e", script, payload.slice(0, cut), payload.slice(cut)],
      process.cwd(),
    );
    expect(result.stderr).toContain("[warning]");
    expect(decodeD1JsonStdout(result.stdout, decode)).toEqual([{ results: [{ result: "ไทย" }] }]);
  });

  it("does not salvage malformed output, trailing logs, two arrays or bad row shape", () => {
    for (const value of ["", "[", "[warning] []", "[] trailing", "[] []", "{}", "[{}]"]) {
      expect(() => decodeD1JsonStdout(value, decode)).toThrow("failed schema decoding");
    }
    expect(decodeD1JsonStdout("\ufeff \n [] \r\n", decode)).toEqual([]);
  });

  it("drains a complete buffered command result before decoding", async () => {
    const result = await runLocalCommand(
      process.execPath,
      ["-e", "process.stdout.write(JSON.stringify([{results:[{value:'x'.repeat(128000)}]}]))"],
      process.cwd(),
    );
    expect(decodeD1JsonStdout(result.stdout, decode)).toEqual([{ results: [{ value: "x".repeat(128000) }] }]);
  });

  it("rejects failed commands with separate stream diagnostics", async () => {
    await expect(
      runLocalCommand(
        process.execPath,
        ["-e", "console.log('out');console.error('err');process.exitCode=2"],
        process.cwd(),
      ),
    ).rejects.toThrow(/exit 2[\s\S]*stdout:[\s\S]*out[\s\S]*stderr:[\s\S]*err/);
  });
});
