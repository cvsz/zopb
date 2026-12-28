// @vitest-environment node

import { DatabaseSync } from "node:sqlite";
import { describe, expect, it } from "vitest";
import { MIGRATIONS } from "./migrations/registry";
import { createZopbMigrationRunner, migrateZopbDatabase, NewerDatabaseError } from "./zopb-database-schema";

describe("versioned migration runner", () => {
  it("uses the supplied released registry and refuses a later database without changing it", () => {
    const db = new DatabaseSync(":memory:");
    try {
      const old = createZopbMigrationRunner(MIGRATIONS.filter((migration) => migration.version <= 8));
      expect(old.latestSchemaVersion).toBe(8);
      old.migrate(db);
      expect(db.prepare("SELECT MAX(version) AS version FROM schema_migrations").get()).toEqual({ version: 8 });
      migrateZopbDatabase(db);
      const before = db.prepare("SELECT version FROM schema_migrations ORDER BY version").all();
      expect(() => old.migrate(db)).toThrow(NewerDatabaseError);
      expect(db.prepare("SELECT version FROM schema_migrations ORDER BY version").all()).toEqual(before);
      expect(db.prepare("PRAGMA integrity_check").get()).toEqual({ integrity_check: "ok" });
    } finally {
      db.close();
    }
  });
});
