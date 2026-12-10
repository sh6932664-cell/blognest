
import { DatabaseSync } from "node:sqlite";
import { join } from "node:path";

declare global {
  var sqliteConnection: DatabaseSync | undefined;
}

export const db =
  globalThis.sqliteConnection ??
  new DatabaseSync(join(process.cwd(), "blognest.db"));

globalThis.sqliteConnection = db;

db.exec("PRAGMA foreign_keys = ON");
