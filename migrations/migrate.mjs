import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import pg from "pg";

const { Pool } = pg;
const connectionString = process.env.DATABASE_URL;
const rollback = process.argv.includes("rollback");

if (!connectionString) {
  throw new Error("DATABASE_URL is required");
}

const pool = new Pool({ connectionString });
const migrationPath = fileURLToPath(new URL("./001_initial.sql", import.meta.url));

try {
  await pool.query("CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY, applied_at TIMESTAMPTZ NOT NULL DEFAULT now())");
  const applied = await pool.query("SELECT name FROM schema_migrations WHERE name = '001_initial'");

  if (rollback) {
    if (applied.rowCount) {
      await pool.query("DROP TABLE IF EXISTS reference_records");
      await pool.query("DROP TABLE IF EXISTS templates");
      await pool.query("DROP TABLE IF EXISTS customers");
      await pool.query("DELETE FROM schema_migrations WHERE name = '001_initial'");
      console.log("Rolled back 001_initial");
    } else {
      console.log("001_initial is not applied");
    }
  } else if (applied.rowCount) {
    console.log("001_initial is already applied");
  } else {
    const sql = await readFile(migrationPath, "utf8");
    await pool.query("BEGIN");
    try {
      await pool.query(sql);
      await pool.query("INSERT INTO schema_migrations (name) VALUES ('001_initial')");
      await pool.query("COMMIT");
      console.log("Applied 001_initial");
    } catch (error) {
      await pool.query("ROLLBACK");
      throw error;
    }
  }
} finally {
  await pool.end();
}
