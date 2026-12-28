import { describe, expect, it } from "vitest";
import { parseCompletedJsonLines } from "./library-folders-log";

const parse = (text: string) => parseCompletedJsonLines<unknown>(text, JSON.parse);

describe("library folders fixture log", () => {
  it("ignores only the uncommitted tail while preserving earlier records and order", () => {
    const first = '{"turnId":"first"}\n';
    const second = '{"turnId":"second"}\n';
    expect(parse(`${first}{"turnId":"seco`)).toEqual([{ turnId: "first" }]);
    expect(parse(first + second)).toEqual([{ turnId: "first" }, { turnId: "second" }]);
    expect(parse('{"turnId":"second"}')).toEqual([]);
    expect(parse("")).toEqual([]);
  });

  it("rejects malformed completed records rather than skipping or retrying them", () => {
    expect(() => parse('{"broken":"unterminated\n')).toThrow();
    expect(() => parse('{"turnId":"first"}\ninvalid\n{"turnId":"later"}')).toThrow();
  });
});
