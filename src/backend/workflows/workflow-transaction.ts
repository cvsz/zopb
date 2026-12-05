import { withTransaction } from "../database/sqlite-transaction";
import type { ZopbDatabase } from "../zopb-database";

export function workflowTransaction<T>(database: ZopbDatabase, work: () => T): T {
  return withTransaction(database.connection, work);
}
