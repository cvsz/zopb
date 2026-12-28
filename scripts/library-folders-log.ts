/** Read only newline-committed records from a concurrently appended fixture log. */
export function parseCompletedJsonLines<T>(text: string, decode: (line: string) => T): T[] {
  const end = text.lastIndexOf("\n");
  if (end < 0) return [];
  return text.slice(0, end).split("\n").filter(Boolean).map(decode);
}
