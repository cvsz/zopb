import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { z } from "zod";

const ROOT = resolve(import.meta.dirname, "..");
const WORK = join(ROOT, ".zopb-build", "released-schema-fixtures");
const OUTPUT = join(ROOT, "src", "backend", "released-schemas", "releases.json");
const SCHEMA_MODULE = "src/backend/zopb-database-schema.ts";
// The fork inherited these recorded schemas without the upstream tag objects.
// Keep every historical snapshot and SQL mapping immutable; replay only actual fork tags.
const LAST_LEGACY_RELEASE = "v0.81.3";
const LEGACY_RELEASE_COUNT = 49;
const LEGACY_HISTORY_SHA256 = "a8fab50a922e54b62d979b5c33a1c88528b57eab4a525187d86d826996258d1f";
const FIRST_FORK_TAG = "v0.85.1";
const FIRST_FORK_TAG_OBJECT = "6881b7dc8b907519e05f4c6f26d7d627fdfea45c";
const FIRST_FORK_COMMIT = "0a7947015dc9b5750fab9cf95ad728a1ed5c4915";
const APPLIED_AT = "2026-01-01T00:00:00.000Z";

const dumpSchema = z.object({
  migrations: z.array(z.number().int()),
  objects: z.array(z.object({ type: z.string(), name: z.string(), sql: z.string() })),
});
type Dump = z.infer<typeof dumpSchema>;

function argumentValue(name: string): string | undefined {
  return process.argv.find((argument) => argument.startsWith(`--${name}=`))?.slice(name.length + 3);
}

const childModule = argumentValue("dump");
const childDatabase = argumentValue("db");
if (childModule && childDatabase) {
  const source = await readFile(childModule, "utf8");
  const schema: { migrateZopbDatabase: (db: DatabaseSync, options: unknown) => void } = await import(childModule);
  const db = new DatabaseSync(childDatabase);
  schema.migrateZopbDatabase(db, source.includes("ZopbMigrationOptions") ? { appliedAt: APPLIED_AT } : APPLIED_AT);
  const shadowTables = new Set(
    db
      .prepare("SELECT name FROM pragma_table_list WHERE type = 'shadow'")
      .all()
      .map((row) => String(row.name)),
  );
  const dump: Dump = {
    migrations: db
      .prepare("SELECT version FROM schema_migrations ORDER BY version")
      .all()
      .map((row) => Number(row.version)),
    objects: db
      .prepare(
        `SELECT type, name, sql FROM sqlite_master
         WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite_%' ORDER BY rowid`,
      )
      .all()
      .filter((row) => !shadowTables.has(String(row.name)))
      .map((row) => ({
        type: String(row.type),
        name: String(row.name),
        sql: String(row.sql),
      })),
  };
  db.close();
  process.stdout.write(JSON.stringify(dump));
  process.exit(0);
}

function git(...args: string[]): string {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
}

function compareVersions(left: string, right: string): number {
  const a = left.slice(1).split(".").map(Number);
  const b = right.slice(1).split(".").map(Number);
  for (let index = 0; index < 3; index += 1) {
    const difference = (a[index] ?? 0) - (b[index] ?? 0);
    if (difference !== 0) return difference;
  }
  return 0;
}

function releaseTags(): string[] {
  return git("tag", "--list", "v*")
    .split("\n")
    .filter((tag) => /^v\d+\.\d+\.\d+$/u.test(tag))
    .filter((tag) => compareVersions(tag, LAST_LEGACY_RELEASE) > 0)
    .sort(compareVersions);
}

async function exportTag(tag: string): Promise<string> {
  const directory = join(WORK, tag);
  await rm(directory, { recursive: true, force: true });
  await mkdir(directory, { recursive: true });
  const archive = execFileSync("git", ["archive", "--format=tar", tag, "src/backend", "packages"], {
    cwd: ROOT,
    maxBuffer: 512 * 1024 * 1024,
  });
  execFileSync("tar", ["-x", "-C", directory], { input: archive });
  await mkdir(join(directory, "node_modules", "@zopb"), { recursive: true });
  for (const name of git("ls-tree", "--name-only", `${tag}:packages`).split("\n").filter(Boolean)) {
    await symlink(join(directory, "packages", name), join(directory, "node_modules", "@zopb", name), "dir");
  }
  return join(directory, SCHEMA_MODULE);
}

function dumpDatabase(schemaModule: string, database: string): Dump {
  const output = execFileSync(process.execPath, [import.meta.filename, `--dump=${schemaModule}`, `--db=${database}`], {
    cwd: join(schemaModule, "..", "..", ".."),
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["ignore", "pipe", "inherit"],
  });
  return dumpSchema.parse(JSON.parse(output));
}

function hashOf(sql: string): string {
  return createHash("sha256").update(sql).digest("hex").slice(0, 16);
}

interface ReleasedSchema {
  migrations: number[];
  objects: string[];
}

type Item = number | string;

function encode<T extends Item>(base: readonly T[], list: readonly T[]): (T | [number, number])[] {
  const encoded: (T | [number, number])[] = [];
  for (let index = 0; index < list.length; ) {
    let longest = { start: 0, length: 0 };
    base.forEach((_, start) => {
      let length = 0;
      while (start + length < base.length && base[start + length] === list[index + length]) length += 1;
      if (length > longest.length) longest = { start, length };
    });
    if (longest.length >= 2) {
      encoded.push([longest.start, longest.start + longest.length]);
      index += longest.length;
    } else {
      encoded.push(...list.slice(index, index + 1));
      index += 1;
    }
  }
  return encoded;
}

const range = z.tuple([z.number().int().nonnegative(), z.number().int().nonnegative()]);
const delta = z.strictObject({
  migrations: z.array(z.union([z.number().int().nonnegative(), range])),
  objects: z.array(z.union([z.string(), range])),
});
const releaseFile = z.strictObject({
  releases: z.array(z.strictObject({ tag: z.string(), newInstall: delta, upgraded: delta.optional() })),
  statements: z.record(z.string(), z.string()),
});
type ReleaseFile = z.infer<typeof releaseFile>;
type ReleaseEntry = ReleaseFile["releases"][number];

function decode<T extends Item>(base: readonly T[], changes: readonly (T | [number, number])[]): T[] {
  return changes.flatMap((change) => {
    if (typeof change !== "object") return [change];
    const [start, end] = change;
    if (start >= end || end > base.length) throw new Error("Invalid historical schema delta range.");
    return base.slice(start, end);
  });
}

function sortedSql(sql: Record<string, string>): Record<string, string> {
  return Object.fromEntries(Object.entries(sql).sort(([a], [b]) => a.localeCompare(b)));
}

function loadLegacyHistory(file: ReleaseFile) {
  const releases = file.releases.slice(0, LEGACY_RELEASE_COUNT);
  if (releases.length !== LEGACY_RELEASE_COUNT || releases.at(-1)?.tag !== LAST_LEGACY_RELEASE) {
    throw new Error("Missing immutable legacy released schemas.");
  }
  const empty: ReleasedSchema = { migrations: [], objects: [] };
  let previous = { newInstall: empty, upgraded: empty };
  const statements: Record<string, string> = {};
  for (const release of releases) {
    const read = (base: ReleasedSchema, changes: ReleaseEntry["newInstall"]): ReleasedSchema => ({
      migrations: decode(base.migrations, changes.migrations),
      objects: decode(base.objects, changes.objects),
    });
    const newInstall = read(previous.newInstall, release.newInstall);
    const upgraded = release.upgraded ? read(previous.upgraded, release.upgraded) : newInstall;
    for (const hash of [...newInstall.objects, ...upgraded.objects]) {
      const sql = file.statements[hash];
      if (sql === undefined || hashOf(sql) !== hash) throw new Error(`Invalid historical SQL statement ${hash}.`);
      statements[hash] = sql;
    }
    previous = { newInstall, upgraded };
  }
  const digest = createHash("sha256")
    .update(JSON.stringify({ releases, statements: sortedSql(statements) }))
    .digest("hex");
  if (digest !== LEGACY_HISTORY_SHA256) throw new Error("Immutable legacy released schema history changed.");
  return { releases, statements, previous };
}

// The historical test harness recreates released databases from their ordered
// sqlite_master statements and applied migration markers. Reuse that format to
// continue the upgrade chain from the final immutable legacy snapshot.
function restoreLegacyDatabase(path: string, schema: ReleasedSchema, statements: Record<string, string>): void {
  const db = new DatabaseSync(path);
  try {
    for (const hash of schema.objects) {
      const sql = statements[hash];
      if (sql === undefined) throw new Error(`Missing legacy SQL statement ${hash}.`);
      db.exec(sql);
    }
    const insert = db.prepare("INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?)");
    for (const version of schema.migrations) insert.run(version, APPLIED_AT);
    const restored = db
      .prepare("SELECT version FROM schema_migrations ORDER BY version")
      .all()
      .map((row) => Number(row.version));
    if (JSON.stringify(restored) !== JSON.stringify(schema.migrations)) throw new Error("Legacy markers changed.");
    const shadowTables = new Set(
      db
        .prepare("SELECT name FROM pragma_table_list WHERE type = 'shadow'")
        .all()
        .map((row) => String(row.name)),
    );
    const restoredObjects = db
      .prepare("SELECT name, sql FROM sqlite_master WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite_%' ORDER BY rowid")
      .all()
      .filter((row) => !shadowTables.has(String(row.name)))
      .map((row) => hashOf(String(row.sql)));
    if (JSON.stringify(restoredObjects) !== JSON.stringify(schema.objects)) {
      throw new Error("Restored legacy schema objects changed.");
    }
    const integrity = db.prepare("PRAGMA quick_check(20)").all();
    if (integrity.length !== 1 || integrity[0]?.quick_check !== "ok")
      throw new Error("Legacy schema failed quick_check.");
    if (db.prepare("PRAGMA foreign_key_check").all().length !== 0)
      throw new Error("Legacy schema has foreign-key violations.");
  } finally {
    db.close();
  }
}

const existing = releaseFile.parse(JSON.parse(await readFile(OUTPUT, "utf8")));
const { releases, statements, previous: legacyPrevious } = loadLegacyHistory(existing);
const tags = releaseTags();
if (
  !tags.includes(FIRST_FORK_TAG) ||
  git("rev-parse", `refs/tags/${FIRST_FORK_TAG}`).trim() !== FIRST_FORK_TAG_OBJECT ||
  git("rev-parse", `refs/tags/${FIRST_FORK_TAG}^{}`).trim() !== FIRST_FORK_COMMIT
) {
  throw new Error("The pinned first fork release tag is missing or changed.");
}
for (const release of existing.releases.slice(LEGACY_RELEASE_COUNT)) {
  if (!tags.includes(release.tag)) throw new Error(`Missing recorded fork release tag ${release.tag}.`);
}
function releasedSchema(dump: Dump): ReleasedSchema {
  const objects = dump.objects.map((object) => {
    const hash = hashOf(object.sql);
    statements[hash] = object.sql;
    return hash;
  });
  return { migrations: dump.migrations, objects };
}

let previous = legacyPrevious;
const upgradedDatabase = join(WORK, "upgraded.db");
await rm(WORK, { recursive: true, force: true });
await mkdir(WORK, { recursive: true });
restoreLegacyDatabase(upgradedDatabase, previous.upgraded, statements);
for (const tag of tags) {
  const schemaModule = await exportTag(tag);
  const newDatabase = join(WORK, `${tag}.db`);
  const newInstall = releasedSchema(dumpDatabase(schemaModule, newDatabase));
  const upgraded = releasedSchema(dumpDatabase(schemaModule, upgradedDatabase));
  await rm(join(WORK, tag), { recursive: true, force: true });
  const current = { newInstall, upgraded };
  if (JSON.stringify(current) === JSON.stringify(previous)) continue;
  const change = (kind: keyof typeof current) => ({
    migrations: encode(previous[kind].migrations, current[kind].migrations),
    objects: encode(previous[kind].objects, current[kind].objects),
  });
  const sameAsNew = JSON.stringify(upgraded) === JSON.stringify(newInstall);
  releases.push({ tag, newInstall: change("newInstall"), ...(sameAsNew ? {} : { upgraded: change("upgraded") }) });
  previous = current;
  process.stderr.write(
    `${tag}: schema ${newInstall.migrations.at(-1)}, ${newInstall.objects.length} objects` +
      `${sameAsNew ? "" : `; upgraded: ${upgraded.objects.length} objects`}\n`,
  );
}
await rm(WORK, { recursive: true, force: true });

// --write is append-only: neither previously recorded snapshots nor SQL mappings
// may be lost or rewritten, even if a later tag was deleted or moved.
if (
  JSON.stringify(releases.slice(0, existing.releases.length)) !== JSON.stringify(existing.releases) ||
  Object.entries(existing.statements).some(([hash, sql]) => statements[hash] !== sql)
) {
  throw new Error("Refusing to rewrite or discard previously recorded release history.");
}
const sortedStatements = sortedSql(statements);
const text = execFileSync(join(ROOT, "node_modules", ".bin", "biome"), ["format", `--stdin-file-path=${OUTPUT}`], {
  cwd: ROOT,
  encoding: "utf8",
  input: JSON.stringify({ releases, statements: sortedStatements }),
});
if (process.argv.includes("--check")) {
  const current = await readFile(OUTPUT, "utf8").catch(() => "");
  if (current !== text) {
    process.stderr.write(`${OUTPUT} is not up to date. Run: bun scripts/released-schema-fixtures.ts\n`);
    process.exit(1);
  }
} else {
  await writeFile(OUTPUT, text);
  process.stderr.write(`Wrote ${releases.length} release schemas, ${Object.keys(statements).length} statements.\n`);
}
